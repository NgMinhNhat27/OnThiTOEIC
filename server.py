"""
TOEIC Ascend 4K — Local Web Server + Gemini Interactions API Proxy
Pure Python 3 standard library (no pip packages required).
"""
import json
import os
import sys
import urllib.error
import urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = int(os.environ.get("PORT", "8780"))
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROGRESS_FILE = os.path.join(BASE_DIR, "progress.json")
GEMINI_INTERACTIONS_URL = "https://generativelanguage.googleapis.com/v1/interactions"
ALLOWED_MODELS = {"gemini-4-hydrogen", "gemini-3.5-flash-lite", "gemini-4-neon", "gemini-4-argon"}


def load_dotenv_key():
    """Read GEMINI_API_KEY from environment or local .env file if present."""
    env_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
    if env_key:
        return env_key.strip()
    env_path = os.path.join(BASE_DIR, ".env")
    if os.path.isfile(env_path):
        try:
            with open(env_path, "r", encoding="utf-8") as f:
                for line in f:
                    line = line.strip()
                    if not line or line.startswith("#") or "=" not in line:
                        continue
                    k, v = line.split("=", 1)
                    if k.strip() in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
                        return v.strip().strip('"').strip("'")
        except OSError:
            pass
    return ""


def extract_interaction_text(data):
    """Extract final model text from Gemini Interactions API response (steps schema)."""
    if isinstance(data.get("output_text"), str) and data["output_text"].strip():
        return data["output_text"].strip()
    steps = data.get("steps") or []
    parts = []
    for step in steps:
        if step.get("type") == "model_output":
            for item in step.get("content") or []:
                if item.get("type") == "text" and item.get("text"):
                    parts.append(item["text"])
    if parts:
        return "\n".join(parts).strip()
    # Fallback for any legacy outputs array
    for out in data.get("outputs") or []:
        if out.get("type") == "text" and out.get("text"):
            parts.append(out["text"])
    return "\n".join(parts).strip()


class ToeicHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, status_code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/api/ai/status":
            has_server_key = bool(load_dotenv_key())
            self._send_json(200, {
                "ok": True,
                "proxy": True,
                "hasServerKey": has_server_key,
                "defaultModel": "gemini-4-hydrogen",
                "models": sorted(ALLOWED_MODELS)
            })
            return
        if self.path == "/api/progress":
            if os.path.isfile(PROGRESS_FILE):
                try:
                    with open(PROGRESS_FILE, "r", encoding="utf-8") as f:
                        data = json.load(f)
                    self._send_json(200, {"exists": True, "data": data})
                except Exception as exc:
                    self._send_json(500, {"error": f"Failed to read progress: {exc}"})
            else:
                self._send_json(200, {"exists": False, "data": None})
            return
        super().do_GET()

    def do_POST(self):
        if self.path == "/api/progress":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                raw = self.rfile.read(length) if length > 0 else b"{}"
                payload = json.loads(raw.decode("utf-8"))
                tmp_path = PROGRESS_FILE + ".tmp"
                with open(tmp_path, "w", encoding="utf-8") as f:
                    json.dump(payload, f, ensure_ascii=False, indent=2)
                os.replace(tmp_path, PROGRESS_FILE)
                self._send_json(200, {"ok": True})
            except Exception as exc:
                self._send_json(500, {"error": f"Failed to save progress: {exc}"})
            return

        if self.path != "/api/ai/chat":
            self._send_json(404, {"error": "Endpoint not found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length) if length > 0 else b"{}"
            req_data = json.loads(raw.decode("utf-8"))
        except Exception as exc:
            self._send_json(400, {"error": f"Invalid JSON body: {exc}"})
            return

        provider = req_data.get("provider", "gemini")
        user_input = (req_data.get("input") or "").strip()
        system_instruction = (req_data.get("system_instruction") or "").strip()
        if not user_input:
            self._send_json(400, {"error": "Missing user prompt"})
            return

        # Optional local Ollama / OpenAI-compatible endpoint
        if provider == "custom":
            custom_url = (req_data.get("customUrl") or "").strip()
            custom_model = (req_data.get("model") or "llama3.2").strip()
            custom_key = (req_data.get("apiKey") or "").strip()
            if not custom_url:
                self._send_json(400, {"error": "Chưa cấu hình URL endpoint AI tùy chỉnh."})
                return
            payload = {
                "model": custom_model,
                "messages": [
                    {"role": "system", "content": system_instruction},
                    {"role": "user", "content": user_input},
                ],
            }
            headers = {"Content-Type": "application/json"}
            if custom_key:
                headers["Authorization"] = f"Bearer {custom_key}"
            try:
                req = urllib.request.Request(
                    custom_url,
                    data=json.dumps(payload).encode("utf-8"),
                    headers=headers,
                    method="POST",
                )
                with urllib.request.urlopen(req, timeout=60) as resp:
                    body = json.loads(resp.read().decode("utf-8"))
                reply = (
                    body.get("choices", [{}])[0]
                    .get("message", {})
                    .get("content", "")
                    .strip()
                )
                self._send_json(200, {"text": reply or "(Không có nội dung phản hồi)", "interactionId": None})
            except Exception as exc:
                self._send_json(502, {"error": f"Lỗi kết nối AI tùy chỉnh: {exc}"})
            return

        # Default: Official Gemini Interactions API (v1)
        api_key = (req_data.get("apiKey") or "").strip() or load_dotenv_key()
        if not api_key:
            self._send_json(401, {
                "error": "Chưa có Gemini API Key. Vui lòng nhập API Key miễn phí trong Cài đặt Gia sư AI."
            })
            return

        model = req_data.get("model") or "gemini-4-hydrogen"
        if model not in ALLOWED_MODELS:
            model = "gemini-4-hydrogen"

        payload = {
            "model": model,
            "input": user_input,
            "generation_config": {"max_output_tokens": 1400},
        }
        if system_instruction:
            payload["system_instruction"] = system_instruction
        if req_data.get("previous_interaction_id"):
            payload["previous_interaction_id"] = req_data["previous_interaction_id"]

        headers = {
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
        }

        try:
            req = urllib.request.Request(
                GEMINI_INTERACTIONS_URL,
                data=json.dumps(payload).encode("utf-8"),
                headers=headers,
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=60) as resp:
                resp_json = json.loads(resp.read().decode("utf-8"))
            text = extract_interaction_text(resp_json)
            self._send_json(200, {
                "text": text or "(Gemini không trả về nội dung văn bản.)",
                "interactionId": resp_json.get("id"),
                "model": model,
            })
        except urllib.error.HTTPError as err:
            err_body = ""
            try:
                err_body = err.read().decode("utf-8")
                parsed_err = json.loads(err_body)
                msg = parsed_err.get("error", {}).get("message") or err_body
            except Exception:
                msg = err_body or str(err)
            self._send_json(err.code, {"error": f"Gemini API ({err.code}): {msg}"})
        except Exception as exc:
            self._send_json(502, {"error": f"Không thể kết nối Gemini API: {exc}"})


def main():
    handler = partial(ToeicHandler, directory=BASE_DIR)
    server = ThreadingHTTPServer(("0.0.0.0", PORT), handler)
    print(f"TOEIC Ascend 4K Server (with Gemini AI proxy) running at http://0.0.0.0:{PORT}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.", flush=True)
        server.server_close()
        sys.exit(0)


if __name__ == "__main__":
    main()
