(function () {
  'use strict';

  const AI_STORAGE_KEY = 'toeic_ascend_ai_v1';
  const GEMINI_DIRECT_URL = 'https://generativelanguage.googleapis.com/v1/interactions';

  const defaultAiConfig = () => ({
    provider: 'gemini', // 'gemini' | 'custom'
    apiKey: '',
    model: 'gemini-4-hydrogen',
    customUrl: 'http://localhost:11434/v1/chat/completions',
    customModel: 'llama3.2'
  });

  function loadAiConfig() {
    try {
      const raw = localStorage.getItem(AI_STORAGE_KEY);
      if (!raw) return defaultAiConfig();
      const parsed = JSON.parse(raw);
      return { ...defaultAiConfig(), ...parsed };
    } catch {
      return defaultAiConfig();
    }
  }

  let aiConfig = loadAiConfig();
  let serverProxyAvailable = false;
  let serverHasKey = false;
  let isOpen = false;
  let isSending = false;
  let activeContext = null; // { title, summary, raw }
  let previousInteractionId = null;
  let messages = [
    {
      role: 'ai',
      mode: 'system',
      text: 'Xin chào! Tôi là **Gia sư AI TOEIC 4 Kỹ năng** của bạn.\n\nBạn có thể bấm nút **✨ Hỏi AI câu này** ngay trên bất kỳ câu hỏi Ngữ pháp, Nghe, Đọc, Speaking hoặc Writing nào — hoặc gõ thẳng thắc mắc của bạn bên dưới (ví dụ: *"Phân biệt Although và Despite"*, *"Giải thích bẫy Part 2"*, *"Chữa đoạn email này giúp tôi"*).'
    }
  ];

  function saveAiConfig() {
    try {
      localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(aiConfig));
    } catch {}
    updateAiStatusUI();
  }

  async function detectServerProxy() {
    if (location.protocol === 'file:') return;
    try {
      const res = await fetch('/api/ai/status', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        serverProxyAvailable = !!data.proxy;
        serverHasKey = !!data.hasServerKey;
      }
    } catch {
      serverProxyAvailable = false;
    }
    updateAiStatusUI();
  }

  function hasLiveAI() {
    if (aiConfig.provider === 'custom') return !!aiConfig.customUrl;
    return !!(aiConfig.apiKey.trim() || serverHasKey);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatMarkdownLite(text) {
    let html = escapeHtml(text);
    // Code spans
    html = html.replace(/`([^`]+)`/g, '<code class="ai-code">$1</code>');
    // Bold
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Italic
    html = html.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    // Bullet lines
    const lines = html.split('\n');
    let out = [];
    let inList = false;
    for (const line of lines) {
      const trimmed = line.trim();
      if (/^[-•]\s+/.test(trimmed)) {
        if (!inList) { out.push('<ul class="ai-list">'); inList = true; }
        out.push(`<li>${trimmed.replace(/^[-•]\s+/, '')}</li>`);
      } else {
        if (inList) { out.push('</ul>'); inList = false; }
        if (trimmed === '') out.push('<div style="height:6px;"></div>');
        else out.push(`<div>${line}</div>`);
      }
    }
    if (inList) out.push('</ul>');
    return out.join('');
  }

  function buildSystemInstruction() {
    const appState = window.TOEIC_APP_STATE ? window.TOEIC_APP_STATE() : null;
    const score = appState?.currentScore || { total: 220, listening: 120, reading: 100, speaking: 40, writing: 40 };
    const is800 = !!appState?.unlocked800;
    const goalDesc = is800
      ? 'đã đạt 750 và đang nâng giới hạn lên 800–850 L&R + 330+ S&W (Level 7–8)'
      : 'xuất phát từ IELTS 2.0–3.0 (mất gốc/sơ cấp), mục tiêu 750 L&R + 280 S&W, sau đó mở khóa 800+';

    return [
      'Bạn là Gia sư TOEIC 4 Kỹ năng (Listening, Reading, Speaking, Writing) chuyên dạy học viên Việt Nam.',
      `Hồ sơ học viên hiện tại: ${goalDesc}. Điểm ước tính hiện tại: L ${score.listening}, R ${score.reading} (Tổng L&R ${score.total}/990), Speaking ${score.speaking || 40}/200, Writing ${score.writing || 40}/200.`,
      'Nguyên tắc trả lời:',
      '- Giải thích bằng tiếng Việt rõ ràng, thân thiện, dễ hiểu với người mất gốc, dùng ví dụ thực tế ngắn gọn.',
      '- Khi giải câu hỏi trắc nghiệm: (1) Chốt đáp án đúng ngay, (2) Giải thích dấu hiệu nhận biết trong 3–5 giây, (3) Chỉ rõ bẫy TOEIC ở các đáp án nhiễu, (4) Nêu từ vựng/Paraphrase cần nhớ.',
      '- Khi chấm/chữa Speaking hoặc Writing: chỉ rõ lỗi sai ngữ pháp/từ vựng, viết lại bản nâng cấp chuẩn mức 750 và mức 800+, kèm ước tính điểm ETS (/200).',
      '- Trình bày súc tích bằng gạch đầu dòng và in đậm từ khóa; không lan man.'
    ].join('\n');
  }

  function extractGeminiText(data) {
    if (typeof data.output_text === 'string' && data.output_text.trim()) return data.output_text.trim();
    const parts = [];
    if (Array.isArray(data.steps)) {
      for (const step of data.steps) {
        if (step.type === 'model_output' && Array.isArray(step.content)) {
          for (const item of step.content) {
            if (item.type === 'text' && item.text) parts.push(item.text);
          }
        }
      }
    }
    if (!parts.length && Array.isArray(data.outputs)) {
      for (const out of data.outputs) {
        if (out.type === 'text' && out.text) parts.push(out.text);
      }
    }
    return parts.join('\n').trim();
  }

  // ==================== OFFLINE SMART TUTOR FALLBACK ====================
  function buildOfflineAnswer(userPrompt, ctx) {
    const DATA = window.TOEIC_DATA || {};
    const q = (userPrompt || '').toLowerCase();

    // 1. If there is attached question context with built-in explanation
    if (ctx && ctx.raw) {
      const r = ctx.raw;
      let reply = `**📌 Phân tích nhanh (Chế độ Trợ lý Nội bộ)**\n\n`;
      if (r.correct) reply += `- **Đáp án chuẩn:** \`${r.correct}\`\n`;
      if (r.explain) reply += `- **Giải thích cốt lõi:** ${r.explain}\n`;
      if (r.tip) reply += `- **Mẹo tránh bẫy:** ${r.tip}\n`;
      if (r.sample750) reply += `\n**🎯 Gợi ý chuẩn 750:**\n${r.sample750}\n`;
      if (r.sample800) reply += `\n**🏆 Nâng cấp chuẩn 800+:**\n${r.sample800}\n`;
      reply += `\n*💡 Để AI giải thích sâu hơn, sửa chi tiết từng câu viết/nói của bạn hoặc trả lời mọi câu hỏi ngoài bài học, bấm **⚙️ Cấu hình Gemini AI** ở góc trên khung chat và dán API Key miễn phí!*`;
      return reply;
    }

    // 2. Search built-in vocab database
    const vocabMatch = (DATA.vocab || []).find(v => q.includes(v.word.toLowerCase()));
    if (vocabMatch) {
      return `**🃏 Từ vựng TOEIC: \`${vocabMatch.word}\`** (${vocabMatch.pos}) \`${vocabMatch.ipa}\`\n\n` +
        `- **Nghĩa tiếng Việt:** ${vocabMatch.meaning}\n` +
        `- **Ví dụ:** *${vocabMatch.example}*\n` +
        `- **Dịch:** ${vocabMatch.exampleVi}\n` +
        `- **💡 Mẹo thi TOEIC:** ${vocabMatch.tip}\n\n` +
        `*Cài Gemini API Key ở nút ⚙️ phía trên để hỏi thêm ví dụ và so sánh từ đồng nghĩa tự do!*`;
    }

    // 3. Search built-in grammar database
    const grammarMap = [
      { keys: ['although', 'despite', 'because', 'liên từ', 'giới từ', 'during', 'while'], id: 'g_conj_prep' },
      { keys: ['từ loại', 'danh từ', 'tính từ', 'trạng từ', 'part of speech', 'đuôi'], id: 'g_pos' },
      { keys: ['thì', 'tense', 'since', 'for', 'hoàn thành', 'quá khứ', 'tương lai'], id: 'g_tenses' },
      { keys: ['bị động', 'passive', 'hòa hợp', 'chủ ngữ', 'every', 'number of'], id: 'g_sva_passive' },
      { keys: ['quan hệ', 'who', 'which', 'whose', 'rút gọn', 'v-ing', 'v3'], id: 'g_relative' },
      { keys: ['điều kiện', 'if', 'so sánh', 'much', 'more'], id: 'g_conditional' },
      { keys: ['đảo ngữ', 'giả định', 'subjunctive', 'should you', 'had', 'stipulate', '800'], id: 'g_mastery_800' }
    ];
    for (const gm of grammarMap) {
      if (gm.keys.some(k => q.includes(k))) {
        const topic = (DATA.grammar || []).find(g => g.id === gm.id);
        if (topic) {
          const rulesTxt = topic.rules.map(r => `- **${r.heading}:** \`${r.formula}\`\n  *Ví dụ:* ${r.example}`).join('\n');
          return `**📐 Chuyên đề: ${topic.title}**\n\n${rulesTxt}\n\n- **⚠️ Bẫy TOEIC:** ${topic.trap}\n\n*Để hỏi thêm các trường hợp ngoại lệ khác, hãy kết nối **Gemini AI** ở nút ⚙️ phía trên nhé!*`;
        }
      }
    }

    // 4. General helpful response
    return `Tôi đang chạy ở **Chế độ Trợ lý Nội bộ (chưa nhập Gemini API Key)** nên chỉ tra cứu được kho kiến thức tích hợp sẵn trong app.\n\n` +
      `- Bạn có thể bấm **✨ Hỏi AI câu này** ngay trên bất kỳ câu Ngữ pháp / Nghe / Đọc / Speaking / Writing nào để xem phân tích nhanh.\n` +
      `- Hoặc nhập **Gemini API Key miễn phí** (lấy trong 30 giây tại **aistudio.google.com/apikey**) ở nút **⚙️ Cài đặt AI** phía trên để mở khóa **Gemini 4 Hydrogen** giải đáp 100% mọi câu hỏi khó, dịch đoạn văn và chấm chữa Writing/Speaking chi tiết như giáo viên 1 kèm 1!`;
  }

  // ==================== SEND MESSAGE TO AI ====================
  async function sendMessage(userText) {
    const clean = (userText || '').trim();
    if (!clean || isSending) return;

    messages.push({ role: 'user', text: clean, contextTitle: activeContext ? activeContext.title : null });
    isSending = true;
    renderDrawerMessages();

    const fullPrompt = activeContext
      ? `[NGỮ CẢNH BÀI HỌC HIỆN TẠI: ${activeContext.title}]\n${activeContext.summary}\n\n[CÂU HỎI CỦA HỌC VIÊN]\n${clean}`
      : clean;

    if (!hasLiveAI()) {
      setTimeout(() => {
        const reply = buildOfflineAnswer(clean, activeContext);
        messages.push({ role: 'ai', mode: 'offline', text: reply });
        isSending = false;
        renderDrawerMessages();
      }, 280);
      return;
    }

    try {
      const sys = buildSystemInstruction();
      let replyText = '';

      if (serverProxyAvailable) {
        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            provider: aiConfig.provider,
            apiKey: aiConfig.apiKey.trim(),
            model: aiConfig.provider === 'custom' ? aiConfig.customModel : aiConfig.model,
            customUrl: aiConfig.customUrl,
            system_instruction: sys,
            input: fullPrompt,
            previous_interaction_id: aiConfig.provider === 'gemini' ? previousInteractionId : undefined
          })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
        replyText = data.text;
        if (data.interactionId) previousInteractionId = data.interactionId;
      } else if (aiConfig.provider === 'gemini') {
        // Direct browser call (e.g., when hosted on Netlify Drop / GitHub Pages / file://)
        const payload = {
          model: aiConfig.model || 'gemini-4-hydrogen',
          system_instruction: sys,
          input: fullPrompt,
          generation_config: { max_output_tokens: 1400 }
        };
        if (previousInteractionId) payload.previous_interaction_id = previousInteractionId;

        const res = await fetch(GEMINI_DIRECT_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': aiConfig.apiKey.trim()
          },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error?.message || `Gemini API lỗi ${res.status}`);
        }
        replyText = extractGeminiText(data);
        if (data.id) previousInteractionId = data.id;
      } else {
        // Direct custom OpenAI-compatible endpoint
        const headers = { 'Content-Type': 'application/json' };
        if (aiConfig.apiKey.trim()) headers['Authorization'] = `Bearer ${aiConfig.apiKey.trim()}`;
        const res = await fetch(aiConfig.customUrl, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            model: aiConfig.customModel,
            messages: [
              { role: 'system', content: sys },
              { role: 'user', content: fullPrompt }
            ]
          })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error?.message || `Lỗi ${res.status}`);
        replyText = data.choices?.[0]?.message?.content?.trim() || '';
      }

      messages.push({
        role: 'ai',
        mode: 'live',
        model: aiConfig.provider === 'gemini' ? aiConfig.model : aiConfig.customModel,
        text: replyText || '(AI không trả về nội dung.)'
      });
    } catch (err) {
      messages.push({
        role: 'ai',
        mode: 'error',
        text: `⚠️ **Không gọi được AI:** ${err.message}\n\nHãy kiểm tra lại Gemini API Key hoặc kết nối mạng trong nút **⚙️ Cài đặt AI**.`
      });
    } finally {
      isSending = false;
      renderDrawerMessages();
    }
  }

  // ==================== DRAWER DOM & UI ====================
  function ensureDrawerMounted() {
    if (document.getElementById('aiDrawer')) return;

    const fab = document.createElement('button');
    fab.id = 'aiFabBtn';
    fab.className = 'ai-fab';
    fab.innerHTML = '<span>✨</span><span>Hỏi Gia sư AI</span>';
    fab.addEventListener('click', () => openDrawer());
    document.body.appendChild(fab);

    const drawer = document.createElement('aside');
    drawer.id = 'aiDrawer';
    drawer.className = 'ai-drawer';
    drawer.setAttribute('aria-label', 'Gia sư AI TOEIC');
    drawer.innerHTML = `
      <div class="ai-drawer-head">
        <div>
          <div style="display:flex;align-items:center;gap:8px;">
            <strong style="font-size:0.98rem;">✨ Gia sư AI TOEIC 4K</strong>
            <span class="badge badge-blue" id="aiModeBadge">Nội bộ</span>
          </div>
          <div style="font-size:0.74rem;color:var(--text-muted);" id="aiStatusSub">Hỏi bất kỳ câu khó nào — giải thích tiếng Việt dễ hiểu</div>
        </div>
        <div class="row" style="gap:6px;">
          <button class="icon-btn" id="aiNewChatBtn" title="Cuộc trò chuyện mới" style="width:32px;height:32px;font-size:0.85rem;">🔄</button>
          <button class="icon-btn" id="aiSettingsBtn" title="Cài đặt Gemini API Key" style="width:32px;height:32px;font-size:0.88rem;">⚙️</button>
          <button class="icon-btn" id="aiCloseBtn" title="Đóng" style="width:32px;height:32px;font-size:0.88rem;">✕</button>
        </div>
      </div>

      <div class="ai-key-banner hidden" id="aiKeyBanner">
        <span>🔑 Chưa gắn <strong>Gemini API Key</strong> (đang dùng Trợ lý Nội bộ).</span>
        <button class="btn btn-sm btn-primary" id="aiBannerConfigBtn">Cài Key miễn phí</button>
      </div>

      <div class="ai-context-bar hidden" id="aiContextBar">
        <div style="min-width:0;flex:1;">
          <div style="font-size:0.7rem;font-weight:700;color:var(--primary);">📎 ĐANG ĐÍNH KÈM CÂU HỎI:</div>
          <div id="aiContextTitle" style="font-size:0.8rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></div>
        </div>
        <button class="icon-btn" id="aiClearContextBtn" title="Gỡ ngữ cảnh" style="width:26px;height:26px;font-size:0.75rem;">✕</button>
      </div>

      <div class="ai-messages" id="aiMessages"></div>

      <div class="ai-quick-chips" id="aiQuickChips">
        <button class="ai-chip" data-qchip="Giải thích câu này thật dễ hiểu cho người mới bắt đầu (mức 2–3.0 IELTS).">🔍 Giải thích dễ hiểu</button>
        <button class="ai-chip" data-qchip="Chỉ rõ bẫy TOEIC và từ khóa/Paraphrase cần nhớ trong câu này.">⚡ Chỉ bẫy TOEIC</button>
        <button class="ai-chip" data-qchip="Tạo thêm 2 câu trắc nghiệm tương tự kèm đáp án để tôi luyện thêm.">📝 Cho thêm 2 câu luyện</button>
      </div>

      <form class="ai-input-bar" id="aiForm">
        <textarea id="aiInput" rows="2" placeholder="Nhập câu hỏi khó, dán câu tiếng Anh hoặc yêu cầu chữa bài..."></textarea>
        <button type="submit" class="btn btn-primary" id="aiSendBtn">Gửi</button>
      </form>
    `;
    document.body.appendChild(drawer);

    document.getElementById('aiCloseBtn').addEventListener('click', closeDrawer);
    document.getElementById('aiSettingsBtn').addEventListener('click', openAiSettingsModal);
    document.getElementById('aiBannerConfigBtn').addEventListener('click', openAiSettingsModal);
    document.getElementById('aiClearContextBtn').addEventListener('click', () => {
      activeContext = null;
      updateContextBar();
    });
    document.getElementById('aiNewChatBtn').addEventListener('click', () => {
      previousInteractionId = null;
      messages = [messages[0]];
      renderDrawerMessages();
    });

    drawer.querySelectorAll('[data-qchip]').forEach(btn => {
      btn.addEventListener('click', () => {
        sendMessage(btn.dataset.qchip);
      });
    });

    const inputEl = document.getElementById('aiInput');
    document.getElementById('aiForm').addEventListener('submit', e => {
      e.preventDefault();
      const val = inputEl.value.trim();
      if (!val) return;
      inputEl.value = '';
      sendMessage(val);
    });

    inputEl.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        const val = inputEl.value.trim();
        if (!val) return;
        inputEl.value = '';
        sendMessage(val);
      }
    });

    updateAiStatusUI();
    renderDrawerMessages();
  }

  function updateAiStatusUI() {
    const badge = document.getElementById('aiModeBadge');
    const sub = document.getElementById('aiStatusSub');
    const banner = document.getElementById('aiKeyBanner');
    if (!badge || !sub || !banner) return;

    if (hasLiveAI()) {
      const mName = aiConfig.provider === 'gemini' ? aiConfig.model : aiConfig.customModel;
      badge.className = 'badge badge-green';
      badge.textContent = `Live · ${mName}`;
      sub.textContent = serverProxyAvailable ? 'Kết nối qua Gemini API (Local Proxy)' : 'Kết nối trực tiếp Gemini Interactions API';
      banner.classList.add('hidden');
    } else {
      badge.className = 'badge badge-amber';
      badge.textContent = 'Trợ lý Nội bộ';
      sub.textContent = 'Nhập Gemini API Key miễn phí để hỏi mọi câu hỏi bất kỳ';
      banner.classList.remove('hidden');
    }
  }

  function updateContextBar() {
    const bar = document.getElementById('aiContextBar');
    const titleEl = document.getElementById('aiContextTitle');
    if (!bar || !titleEl) return;
    if (activeContext) {
      titleEl.textContent = activeContext.title;
      bar.classList.remove('hidden');
    } else {
      bar.classList.add('hidden');
    }
  }

  function renderDrawerMessages() {
    const list = document.getElementById('aiMessages');
    if (!list) return;
    list.innerHTML = messages.map(m => `
      <div class="ai-msg ${m.role === 'user' ? 'user' : 'bot'} ${m.mode === 'error' ? 'error' : ''}">
        ${m.contextTitle ? `<div class="ai-msg-ctx">📎 ${escapeHtml(m.contextTitle)}</div>` : ''}
        <div class="ai-msg-body">${formatMarkdownLite(m.text)}</div>
        ${m.model ? `<div class="ai-msg-meta">✨ ${escapeHtml(m.model)}</div>` : ''}
      </div>
    `).join('') + (isSending ? `
      <div class="ai-msg bot">
        <div class="ai-msg-body" style="color:var(--text-muted);">✨ Gia sư AI đang phân tích câu hỏi...</div>
      </div>
    ` : '');
    list.scrollTop = list.scrollHeight;
  }

  function openDrawer() {
    ensureDrawerMounted();
    isOpen = true;
    document.getElementById('aiDrawer').classList.add('open');
    document.getElementById('aiFabBtn').classList.add('hidden');
    updateAiStatusUI();
    updateContextBar();
    renderDrawerMessages();
    setTimeout(() => {
      const inp = document.getElementById('aiInput');
      if (inp) inp.focus();
    }, 180);
  }

  function closeDrawer() {
    isOpen = false;
    const d = document.getElementById('aiDrawer');
    const f = document.getElementById('aiFabBtn');
    if (d) d.classList.remove('open');
    if (f) f.classList.remove('hidden');
  }

  function askAboutQuestion(ctxObj, autoPrompt) {
    activeContext = ctxObj;
    openDrawer();
    if (autoPrompt) {
      sendMessage(autoPrompt);
    }
  }

  // ==================== AI SETTINGS MODAL ====================
  function openAiSettingsModal() {
    const openModal = window.TOEIC_OPEN_MODAL;
    const closeModal = window.TOEIC_CLOSE_MODAL;
    if (!openModal) return;

    openModal('⚙️ Cài đặt Gia sư AI (Gemini API)', `
      <div class="stack">
        <div class="formula-box" style="margin:0;">
          <strong>🔑 Cách lấy Gemini API Key MIỄN PHÍ trong 30 giây:</strong>
          <ol style="margin:6px 0 0 18px;font-size:0.84rem;line-height:1.7;">
            <li>Mở <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" style="color:var(--primary);font-weight:700;">aistudio.google.com/apikey</a> và đăng nhập bằng Google.</li>
            <li>Bấm <strong>Create API key</strong> → copy chuỗi khóa (bắt đầu bằng <code>AIza...</code>).</li>
            <li>Dán vào ô bên dưới → bấm <strong>Lưu cấu hình</strong>. Khóa chỉ lưu cục bộ trong trình duyệt của riêng bạn!</li>
          </ol>
        </div>

        <div>
          <label style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:6px;">Nguồn AI:</label>
          <select id="aiProviderSelect" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);">
            <option value="gemini" ${aiConfig.provider === 'gemini' ? 'selected' : ''}>Google Gemini API (Khuyên dùng · Miễn phí)</option>
            <option value="custom" ${aiConfig.provider === 'custom' ? 'selected' : ''}>Ollama / Endpoint tương thích OpenAI (Chạy cục bộ)</option>
          </select>
        </div>

        <div id="aiGeminiFields" class="stack ${aiConfig.provider === 'custom' ? 'hidden' : ''}" style="gap:12px;">
          <div>
            <label style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:6px;">
              Gemini API Key ${serverHasKey ? '<span class="badge badge-green">Đã phát hiện Key từ .env</span>' : ''}
            </label>
            <input type="password" id="aiApiKeyInput" value="${escapeHtml(aiConfig.apiKey)}" placeholder="Dán AIzaSy... vào đây" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);" />
          </div>
          <div>
            <label style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:6px;">Mô hình Gemini:</label>
            <select id="aiModelSelect" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);">
              <option value="gemini-4-hydrogen" ${aiConfig.model === 'gemini-4-hydrogen' ? 'selected' : ''}>gemini-4-hydrogen — Nhanh & cân bằng nhất (Khuyên dùng)</option>
              <option value="gemini-3.5-flash-lite" ${aiConfig.model === 'gemini-3.5-flash-lite' ? 'selected' : ''}>gemini-3.5-flash-lite — Siêu nhanh, tiết kiệm hạn mức nhất</option>
              <option value="gemini-4-neon" ${aiConfig.model === 'gemini-4-neon' ? 'selected' : ''}>gemini-4-neon — Chuyên sâu 800+ & chữa Writing cực kỹ</option>
            </select>
          </div>
        </div>

        <div id="aiCustomFields" class="stack ${aiConfig.provider === 'custom' ? '' : 'hidden'}" style="gap:12px;">
          <div>
            <label style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:6px;">URL Endpoint (ví dụ Ollama):</label>
            <input type="text" id="aiCustomUrlInput" value="${escapeHtml(aiConfig.customUrl)}" placeholder="http://localhost:11434/v1/chat/completions" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);" />
          </div>
          <div>
            <label style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:6px;">Tên Model:</label>
            <input type="text" id="aiCustomModelInput" value="${escapeHtml(aiConfig.customModel)}" placeholder="llama3.2 / qwen2.5" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);" />
          </div>
        </div>

        <div class="row" style="justify-content:space-between;">
          <button class="btn btn-secondary btn-sm" id="aiClearKeyBtn">Xóa API Key</button>
          <button class="btn btn-primary" id="aiSaveConfigBtn">💾 Lưu cấu hình AI</button>
        </div>
      </div>
    `);

    const provSel = document.getElementById('aiProviderSelect');
    provSel.addEventListener('change', () => {
      const isCustom = provSel.value === 'custom';
      document.getElementById('aiGeminiFields').classList.toggle('hidden', isCustom);
      document.getElementById('aiCustomFields').classList.toggle('hidden', !isCustom);
    });

    document.getElementById('aiClearKeyBtn').addEventListener('click', () => {
      aiConfig.apiKey = '';
      previousInteractionId = null;
      saveAiConfig();
      closeModal();
      if (window.TOEIC_TOAST) window.TOEIC_TOAST('Đã xóa API Key — chuyển về Trợ lý Nội bộ.');
    });

    document.getElementById('aiSaveConfigBtn').addEventListener('click', () => {
      aiConfig.provider = provSel.value;
      aiConfig.apiKey = (document.getElementById('aiApiKeyInput')?.value || '').trim();
      aiConfig.model = document.getElementById('aiModelSelect')?.value || 'gemini-4-hydrogen';
      aiConfig.customUrl = (document.getElementById('aiCustomUrlInput')?.value || '').trim();
      aiConfig.customModel = (document.getElementById('aiCustomModelInput')?.value || '').trim() || 'llama3.2';
      previousInteractionId = null;
      saveAiConfig();
      closeModal();
      if (window.TOEIC_TOAST) window.TOEIC_TOAST('Đã lưu cấu hình Gia sư AI!', 'success');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    ensureDrawerMounted();
    detectServerProxy();
  });

  window.TOEIC_AI = {
    openDrawer,
    closeDrawer,
    askAboutQuestion,
    openSettings: openAiSettingsModal
  };
})();
