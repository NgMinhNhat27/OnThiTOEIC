@echo off
title TOEIC Ascend 4K + Gia su AI - Web Hoc TOEIC 4 Ky Nang
echo ============================================================
echo   TOEIC ASCEND 4K + GEMINI AI TUTOR (750 -^> 800+)
echo ============================================================
echo  - Mo tren May tinh:               http://localhost:8780
for /f "usebackq delims=" %%I in (`powershell -NoProfile -Command "(Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' -and $_.InterfaceAlias -notlike '*vEthernet*' -and $_.InterfaceAlias -notlike '*WSL*' } | Select-Object -First 1 -ExpandProperty IPAddress)"`) do (
  echo  - Mo tren Dien thoai (cung Wi-Fi): http://%%I:8780
)
echo ============================================================
echo  Nhan Ctrl+C de tat may chu khi hoc xong.
start "" "http://localhost:8780"
python "%~dp0server.py"
