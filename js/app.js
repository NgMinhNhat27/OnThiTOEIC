(function () {
  'use strict';

  const STORAGE_KEY = 'toeic_ascend_state_v1';
  const DATA = window.TOEIC_DATA;

  const todayStr = () => new Date().toISOString().slice(0, 10);

  const defaultSession = () => ({
    view: 'dashboard',
    vocabTier: 'all',
    vocabIdx: 0,
    grammarId: DATA.grammar[0].id,
    listeningPart: 'part1',
    listeningIdx: { part1: 0, part2: 0, part3: 0, part4: 0 },
    readingPart: 'part5',
    readingIdx: { part6: 0, part7: 0 },
    mockFilter: 'all',
    spTab: 'readAloud',
    spIdx: { readAloud: 0, describePicture: 0, respondQuestions: 0, infoTable: 0, opinion: 0 },
    wrTab: 'pictureSentences',
    wrIdx: { pictureSentences: 0, emails: 0, essays: 0 }
  });

  const defaultState = () => ({
    updatedAt: 0,
    currentScore: { total: 220, listening: 120, reading: 100, speaking: 40, writing: 40 },
    targetScore: 750,
    unlocked800: false,
    theme: 'light',
    xp: 0,
    streak: 1,
    lastStudyDate: todayStr(),
    completedTasks: {},
    dailyDone: { date: todayStr(), ids: [] },
    vocabSRS: {},
    grammarAnswers: {},
    listeningAnswers: {},
    readingAnswers: {},
    speakingRubrics: {},
    writingDrafts: {},
    activeMockDraft: null,
    session: defaultSession(),
    mistakes: [],
    mockHistory: [],
    audioRate: 1.0,
    audioVoiceURI: ''
  });

  function mergeLoadedState(parsed) {
    if (!parsed || typeof parsed !== 'object') return defaultState();
    const merged = { ...defaultState(), ...parsed };
    merged.currentScore = {
      total: 220, listening: 120, reading: 100, speaking: 40, writing: 40,
      ...(parsed.currentScore || {})
    };
    merged.session = {
      ...defaultSession(),
      ...(parsed.session || {}),
      listeningIdx: { ...defaultSession().listeningIdx, ...(parsed.session?.listeningIdx || {}) },
      readingIdx: { ...defaultSession().readingIdx, ...(parsed.session?.readingIdx || {}) },
      spIdx: { ...defaultSession().spIdx, ...(parsed.session?.spIdx || {}) },
      wrIdx: { ...defaultSession().wrIdx, ...(parsed.session?.wrIdx || {}) }
    };
    merged.grammarAnswers = parsed.grammarAnswers || {};
    merged.listeningAnswers = parsed.listeningAnswers || {};
    merged.readingAnswers = parsed.readingAnswers || {};
    merged.speakingRubrics = parsed.speakingRubrics || {};
    merged.writingDrafts = parsed.writingDrafts || {};
    if (!merged.dailyDone || merged.dailyDone.date !== todayStr()) {
      merged.dailyDone = { date: todayStr(), ids: [] };
    }
    if (merged.lastStudyDate !== todayStr()) {
      const last = new Date(merged.lastStudyDate);
      const now = new Date(todayStr());
      const diffDays = Math.round((now - last) / 86400000);
      if (diffDays === 1) merged.streak = (merged.streak || 1) + 1;
      else if (diffDays > 1) merged.streak = 1;
      merged.lastStudyDate = todayStr();
    }
    return merged;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return mergeLoadedState(JSON.parse(raw));
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let serverSyncTimer = null;

  function setSaveStatus(text) {
    const el = document.getElementById('saveSyncStatus');
    if (el) el.textContent = text;
  }

  function pushProgressToServer(immediate) {
    if (location.protocol === 'file:') return;
    clearTimeout(serverSyncTimer);
    const send = () => {
      fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state)
      }).then(r => {
        if (r.ok) {
          const t = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
          setSaveStatus(`💾 Đã lưu tiến trình (${t})`);
        }
      }).catch(() => {
        setSaveStatus('💾 Đã lưu cục bộ (Trình duyệt)');
      });
    };
    if (immediate) send();
    else serverSyncTimer = setTimeout(send, 450);
  }

  function snapshotUiToState() {
    state.session = {
      ...(state.session || defaultSession()),
      view: ui.view,
      vocabTier: ui.vocabTier,
      vocabIdx: ui.vocabIdx,
      grammarId: ui.grammarId,
      listeningPart: ui.listeningPart,
      listeningIdx: { ...ui.listeningIdx },
      readingPart: ui.readingPart,
      readingIdx: { ...ui.readingIdx },
      mockFilter: ui.mockFilter
    };
    state.grammarAnswers = ui.grammarAnswers;
    state.listeningAnswers = ui.listeningAnswers;
    state.readingAnswers = ui.readingAnswers;
  }

  function hydrateUiFromState() {
    const s = state.session || defaultSession();
    ui.view = VIEW_META[s.view] ? s.view : 'dashboard';
    ui.vocabTier = s.vocabTier || 'all';
    ui.vocabIdx = s.vocabIdx || 0;
    ui.grammarId = DATA.grammar.some(g => g.id === s.grammarId) ? s.grammarId : DATA.grammar[0].id;
    ui.listeningPart = s.listeningPart || 'part1';
    ui.listeningIdx = { ...defaultSession().listeningIdx, ...(s.listeningIdx || {}) };
    ui.readingPart = s.readingPart || 'part5';
    ui.readingIdx = { ...defaultSession().readingIdx, ...(s.readingIdx || {}) };
    ui.mockFilter = s.mockFilter || 'all';
    ui.grammarAnswers = state.grammarAnswers || {};
    ui.listeningAnswers = state.listeningAnswers || {};
    ui.readingAnswers = state.readingAnswers || {};
  }

  function saveState(immediate) {
    snapshotUiToState();
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save state:', e);
    }
    pushProgressToServer(!!immediate);
    syncChrome();
  }

  // ==================== RUNTIME UI STATE ====================
  const ui = {
    view: 'dashboard',
    vocabTier: 'all',
    vocabOnlyDue: false,
    vocabMode: 'flashcard', // 'flashcard' | 'quiz'
    vocabIdx: 0,
    vocabFlipped: false,
    vocabQuizState: null,

    grammarId: DATA.grammar[0].id,
    grammarAnswers: state.grammarAnswers || {},

    listeningPart: 'part1',
    listeningIdx: { part1: 0, part2: 0, part3: 0, part4: 0 },
    listeningAnswers: state.listeningAnswers || {},
    listeningShowTranscript: {},

    readingPart: 'part5',
    readingIdx: { part6: 0, part7: 0 },
    readingAnswers: state.readingAnswers || {},

    mockFilter: 'all',
    activeMock: null, // { test, answers: {}, remainingSec, timerId, submitted, result }
    pomodoro: { seconds: 25 * 60, running: false, mode: 'study', timerId: null }
  };

  // ==================== AUDIO (WEB SPEECH API) ====================
  let audioQueueToken = 0;
  let audioPlaying = false;

  function getEnglishVoices() {
    if (!('speechSynthesis' in window)) return [];
    const all = window.speechSynthesis.getVoices() || [];
    const en = all.filter(v => /^en/i.test(v.lang));
    return en.length ? en : all;
  }

  function pickVoice(preferFemale) {
    const voices = getEnglishVoices();
    if (!voices.length) return null;
    if (state.audioVoiceURI) {
      const exact = voices.find(v => v.voiceURI === state.audioVoiceURI);
      if (exact && preferFemale === undefined) return exact;
    }
    if (preferFemale !== undefined) {
      const femaleRe = /zira|samantha|victoria|karen|moira|aria|jenny|sonia|female|google us english/i;
      const maleRe = /david|mark|daniel|alex|guy|ryan|george|male|uk english male/i;
      const target = voices.find(v => (preferFemale ? femaleRe : maleRe).test(v.name));
      if (target) return target;
    }
    const preferred = voices.find(v => /en-US/i.test(v.lang)) || voices[0];
    return preferred;
  }

  function stopAudio() {
    audioQueueToken++;
    audioPlaying = false;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    document.querySelectorAll('.waveform').forEach(el => el.classList.remove('playing'));
  }

  function speakSequence(items, waveformId) {
    if (!('speechSynthesis' in window)) {
      toast('Trình duyệt của bạn không hỗ trợ Web Speech API. Vui lòng dùng Chrome hoặc Edge.', 'default');
      return;
    }
    stopAudio();
    const myToken = audioQueueToken;
    audioPlaying = true;
    const wf = waveformId ? document.getElementById(waveformId) : null;
    if (wf) wf.classList.add('playing');

    let idx = 0;
    function next() {
      if (myToken !== audioQueueToken) return;
      if (idx >= items.length) {
        audioPlaying = false;
        if (wf) wf.classList.remove('playing');
        return;
      }
      const item = items[idx++];
      const utter = new SpeechSynthesisUtterance(item.text);
      utter.lang = 'en-US';
      utter.rate = state.audioRate || 1.0;
      const voice = pickVoice(item.speaker === 'W' ? true : item.speaker === 'M' ? false : undefined);
      if (voice) utter.voice = voice;
      utter.pitch = item.speaker === 'W' ? 1.12 : item.speaker === 'M' ? 0.9 : 1.0;
      utter.onend = () => {
        if (myToken !== audioQueueToken) return;
        setTimeout(next, item.pauseMs || 420);
      };
      utter.onerror = () => {
        if (myToken !== audioQueueToken) return;
        audioPlaying = false;
        if (wf) wf.classList.remove('playing');
      };
      window.speechSynthesis.speak(utter);
    }
    next();
  }

  function speakSingle(text, rateOverride) {
    if (!('speechSynthesis' in window)) {
      toast('Trình duyệt không hỗ trợ đọc âm thanh.');
      return;
    }
    stopAudio();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rateOverride || state.audioRate || 1.0;
    const v = pickVoice();
    if (v) utter.voice = v;
    window.speechSynthesis.speak(utter);
  }

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(message, variant = 'default') {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${variant}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function addXP(amount, reason) {
    state.xp += amount;
    saveState();
    if (reason) toast(`+${amount} XP · ${reason}`, 'success');
  }

  function recordMistake(entry) {
    const exists = state.mistakes.find(m => m.id === entry.id);
    if (!exists) {
      state.mistakes.unshift({ ...entry, date: todayStr() });
      saveState();
    }
  }

  function getRank(xp) {
    if (state.unlocked800 && state.currentScore.total >= 800) return 'Chinh phục 800+ 🏆';
    if (state.unlocked800) return 'Vượt ngưỡng 750 🚀';
    if (xp >= 800) return 'Chiến binh TOEIC';
    if (xp >= 350) return 'Đang bứt tốc';
    if (xp >= 120) return 'Xây nền vững';
    return 'Khởi động (2–3.0 IELTS)';
  }

  function getPhaseCompletion(phaseId) {
    const phase = DATA.phases.find(p => p.id === phaseId);
    if (!phase) return { done: 0, total: 0, pct: 0 };
    const tasks = phase.weeks.flatMap(w => w.tasks);
    const done = tasks.filter(t => state.completedTasks[t.id]).length;
    return { done, total: tasks.length, pct: tasks.length ? Math.round((done / tasks.length) * 100) : 0 };
  }

  function getOverallRoadmapCompletion() {
    const activePhases = DATA.phases.filter(p => !p.requires800 || state.unlocked800);
    const tasks = activePhases.flatMap(p => p.weeks.flatMap(w => w.tasks));
    const done = tasks.filter(t => state.completedTasks[t.id]).length;
    return { done, total: tasks.length, pct: tasks.length ? Math.round((done / tasks.length) * 100) : 0 };
  }

  function get750ReadinessPct() {
    const p750 = DATA.phases.filter(p => !p.requires800);
    const tasks = p750.flatMap(p => p.weeks.flatMap(w => w.tasks));
    const done = tasks.filter(t => state.completedTasks[t.id]).length;
    return tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  }

  function unlock800Mode(reasonText) {
    if (state.unlocked800) return;
    state.unlocked800 = true;
    state.targetScore = 800;
    state.xp += 200;
    saveState();
    toast('🏆 CHÚC MỪNG! Đã nâng giới hạn mục tiêu lên 800+ TOEIC!', 'mastery');
    openModal('🏆 MỞ KHÓA THÀNH CÔNG: GIỚI HẠN 800+ TOEIC!', `
      <div class="stack">
        <div style="text-align:center;padding:10px 0;">
          <div style="font-size:3rem;line-height:1;">🏆🚀</div>
          <h3 style="margin-top:10px;font-size:1.25rem;color:var(--mastery-from);">Mục tiêu mới: 800–850 TOEIC!</h3>
          <p style="color:var(--text-muted);margin-top:6px;font-size:0.9rem;">${escapeHtml(reasonText || 'Bạn đã chinh phục cột mốc 750 TOEIC và chính thức bước vào Giai đoạn 3 — Chế độ Mastery 800+!')}</p>
        </div>
        <div class="formula-box" style="border-left-color:var(--mastery-from);">
          <strong>Nội dung 4 Kỹ năng 800+ vừa được mở khóa cho bạn:</strong>
          <ul style="margin:8px 0 0 18px;font-size:0.88rem;line-height:1.7;">
            <li><strong>Lộ trình GĐ 3 (Tuần 25–32):</strong> L&R 800–850 + Speaking 165+ & Writing 165+ (330+/400).</li>
            <li><strong>Từ vựng C1 & Ngữ pháp 800+:</strong> Câu giả định (Subjunctive), Đảo ngữ điều kiện.</li>
            <li><strong>Listening & Reading 800+:</strong> Nghe Hàm ý 1.15x, Triple Passage & Đề Mastery.</li>
            <li><strong>Speaking & Writing Level 7–8:</strong> Q1–2 Báo chí C1, Q11 Quan điểm nâng cao, Email xử lý khủng hoảng & Essay 320+ từ!</li>
          </ul>
        </div>
        <button class="btn btn-mastery" id="modalGo800Btn">Khám phá Giai đoạn 3 (800+) ngay →</button>
      </div>
    `);
    document.getElementById('modalGo800Btn').addEventListener('click', () => {
      closeModal();
      navigate('roadmap');
    });
  }

  // ==================== CHROME SYNC ====================
  function syncChrome() {
    document.body.classList.toggle('dark', state.theme === 'dark');
    document.body.classList.toggle('mode-800', state.unlocked800);
    document.getElementById('themeToggleBtn').textContent = state.theme === 'dark' ? '☀️' : '🌙';

    const target = state.unlocked800 ? 800 : 750;
    const score = state.currentScore.total;
    const swTotal = (state.currentScore.speaking || 40) + (state.currentScore.writing || 40);
    const swTarget = state.unlocked800 ? 330 : 280;
    const pct = Math.min(100, Math.max(8, Math.round((score / target) * 100)));

    document.getElementById('sidebarGoalLabel').textContent = state.unlocked800 ? '4K Mastery 🏆' : 'Mục tiêu 4 Kỹ năng';
    document.getElementById('sidebarGoalBadge').textContent = state.unlocked800 ? '800+ · 330' : '750 · 280';
    document.getElementById('sidebarGoalFill').style.width = `${pct}%`;
    document.getElementById('sidebarCurrentScore').textContent = `L&R ${score} · S&W ${swTotal}/${swTarget}`;
    document.getElementById('sidebarNextCap').textContent = state.unlocked800 ? '800+ 🔓' : '800+ 🔒';

    document.getElementById('goalUpgradeBtnText').textContent = state.unlocked800
      ? '4K Mastery: 800+ & S&W 330+ 🏆'
      : 'Mục tiêu: 750/280 → Mở 800+';

    const knownVocab = DATA.vocab.filter(v => state.vocabSRS[v.id] === 'known').length;
    document.getElementById('navVocabCount').textContent = `${knownVocab}/${DATA.vocab.length}`;
    const mistakePill = document.getElementById('navMistakeCount');
    mistakePill.textContent = state.mistakes.length;
    mistakePill.classList.toggle('hidden', state.mistakes.length === 0);

    document.getElementById('sidebarStreak').textContent = `${state.streak} ngày`;
    document.getElementById('sidebarXP').textContent = `${state.xp} XP`;
    document.getElementById('sidebarRank').textContent = getRank(state.xp);

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === ui.view);
    });
  }

  // ==================== MODAL ====================
  function openModal(title, bodyHtml) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    document.getElementById('modalBackdrop').classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modalBackdrop').classList.add('hidden');
  }

  function showGoalModal() {
    const readiness = get750ReadinessPct();
    openModal('🎯 Hệ thống Nâng giới hạn Mục tiêu (750 → 800+)', `
      <div class="stack">
        <p style="font-size:0.9rem;color:var(--text-muted);">
          Xuất phát từ <strong>IELTS 2.0–3.0 (~220 TOEIC)</strong>, chiến lược tối ưu là tập trung tuyệt đối cán mốc <strong>750 TOEIC</strong> trước, sau đó tự động mở khóa <strong>Giai đoạn 3 — Nâng giới hạn lên 800–850 TOEIC</strong>.
        </p>
        <div class="card" style="background:var(--surface-2);padding:16px;">
          <div class="row" style="justify-content:space-between;margin-bottom:8px;">
            <strong>Trạng thái mục tiêu hiện tại</strong>
            <span class="badge ${state.unlocked800 ? 'badge-purple' : 'badge-blue'}">
              ${state.unlocked800 ? 'ĐÃ MỞ KHÓA 800+ 🏆' : 'ĐANG CHINH PHỤC 750'}
            </span>
          </div>
          <div class="progress-bar" style="margin-bottom:8px;">
            <div class="progress-fill ${state.unlocked800 ? 'mastery' : ''}" style="width:${Math.min(100, Math.round((state.currentScore.total / (state.unlocked800 ? 800 : 750)) * 100))}%"></div>
          </div>
          <div style="font-size:0.82rem;color:var(--text-muted);">
            Điểm ước tính: <strong>${state.currentScore.total} / ${state.unlocked800 ? 800 : 750}</strong> · Tiến độ Giai đoạn 0–2: <strong>${readiness}%</strong>
          </div>
        </div>

        <div class="card" style="padding:16px;">
          <strong style="font-size:0.9rem;">Cách mở khóa Giới hạn 800+:</strong>
          <ul style="margin:8px 0 0 18px;font-size:0.86rem;color:var(--text-muted);line-height:1.7;">
            <li><strong>Cách 1 (Khuyên dùng):</strong> Đạt ≥ 750 điểm ở <em>Đề Thi thử Cán mốc 750</em> trong mục Thi thử.</li>
            <li><strong>Cách 2:</strong> Hoàn thành ≥ 85% danh sách nhiệm vụ Giai đoạn 0–2 trong Lộ trình.</li>
            <li><strong>Cách 3:</strong> Nhập điểm thi thật ≥ 750 nếu bạn đã đạt 750 ngoài đời và muốn ôn thẳng lên 800+.</li>
          </ul>
        </div>

        <div class="row" style="justify-content:space-between;">
          ${state.unlocked800
            ? `<button class="btn btn-secondary" id="revert750Btn">Quay lại chế độ mục tiêu 750</button>`
            : `<button class="btn btn-mastery" id="manualUnlock800Btn">🔓 Tôi đã đạt 750 — Mở khóa 800+ ngay</button>`}
          <button class="btn btn-primary" id="goMock750Btn">Làm đề Thi thử 750 →</button>
        </div>
      </div>
    `);

    const unlockBtn = document.getElementById('manualUnlock800Btn');
    if (unlockBtn) {
      unlockBtn.addEventListener('click', () => {
        if (state.currentScore.total < 750) {
          state.currentScore = {
            total: 750, listening: 415, reading: 335,
            speaking: Math.max(state.currentScore.speaking || 40, 140),
            writing: Math.max(state.currentScore.writing || 40, 140)
          };
        }
        closeModal();
        unlock800Mode('Bạn đã kích hoạt chế độ nâng giới hạn mục tiêu 4 Kỹ năng lên 800+ L&R và 330+ S&W!');
        renderView();
      });
    }
    const revertBtn = document.getElementById('revert750Btn');
    if (revertBtn) {
      revertBtn.addEventListener('click', () => {
        state.unlocked800 = false;
        state.targetScore = 750;
        saveState();
        closeModal();
        toast('Đã chuyển về chế độ mục tiêu 750 TOEIC.');
        renderView();
      });
    }
    document.getElementById('goMock750Btn').addEventListener('click', () => {
      closeModal();
      navigate('mock');
    });
  }

  function showAudioModal() {
    const voices = getEnglishVoices();
    openModal('🔊 Cài đặt Giọng đọc Luyện Nghe (Listening TTS)', `
      <div class="stack">
        <p style="font-size:0.86rem;color:var(--text-muted);">
          Web sử dụng công nghệ tổng hợp giọng nói tích hợp sẵn của trình duyệt (hoạt động ngay không cần tải MP3). Nếu bạn mới bắt đầu từ IELTS 2–3.0, hãy thử tốc độ <strong>0.8x</strong> rồi tăng lên <strong>1.0x</strong>!
        </p>
        <div>
          <label style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:6px;">Tốc độ đọc mặc định:</label>
          <div class="row">
            ${[0.8, 0.9, 1.0, 1.15].map(r => `
              <button class="btn btn-sm ${state.audioRate === r ? 'btn-primary' : 'btn-secondary'}" data-rate="${r}">
                ${r}x ${r === 0.8 ? '(Mất gốc)' : r === 1.0 ? '(Chuẩn thi)' : r === 1.15 ? '(800+)' : ''}
              </button>
            `).join('')}
          </div>
        </div>
        <div>
          <label style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:6px;">Giọng tiếng Anh ưu tiên:</label>
          <select id="voiceSelect" style="width:100%;padding:10px;border-radius:10px;border:1px solid var(--border);background:var(--surface-2);">
            <option value="">Tự động chọn giọng Anh-Mỹ chuẩn nhất</option>
            ${voices.map(v => `<option value="${escapeHtml(v.voiceURI)}" ${state.audioVoiceURI === v.voiceURI ? 'selected' : ''}>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`).join('')}
          </select>
        </div>
        <div class="row" style="justify-content:space-between;">
          <button class="btn btn-secondary" id="testVoiceBtn">▶ Nghe thử câu mẫu TOEIC</button>
          <button class="btn btn-primary" id="saveAudioBtn">Lưu cài đặt</button>
        </div>
      </div>
    `);

    document.querySelectorAll('[data-rate]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.audioRate = parseFloat(btn.dataset.rate);
        saveState();
        showAudioModal();
      });
    });

    document.getElementById('voiceSelect').addEventListener('change', e => {
      state.audioVoiceURI = e.target.value;
      saveState();
    });

    document.getElementById('testVoiceBtn').addEventListener('click', () => {
      speakSingle('Good morning, everyone. Please remember to submit your monthly expense reports before five P.M. this Friday.');
    });

    document.getElementById('saveAudioBtn').addEventListener('click', () => {
      closeModal();
      toast(`Đã lưu tốc độ nghe ${state.audioRate}x`, 'success');
    });
  }

  // ==================== NAVIGATION ====================
  const VIEW_META = {
    dashboard: { title: 'Tổng quan TOEIC 4 Kỹ năng', sub: 'Lộ trình IELTS 2.0–3.0 → L&R 750 · S&W 280 → Mở khóa L&R 800+ · S&W 330+' },
    roadmap: { title: 'Lộ trình 4 Kỹ năng (4 Giai đoạn · 32 tuần)', sub: 'Ghép cặp Nghe–Nói & Đọc–Viết giúp tăng điểm đồng đều không quá tải' },
    vocab: { title: 'Từ vựng TOEIC Flashcards SRS', sub: 'Học thông minh 4 cấp độ (350 → 550 → 750 → 800+) phục vụ cả 4 kỹ năng' },
    grammar: { title: 'Ngữ pháp TOEIC Thực chiến', sub: 'Ứng dụng trực tiếp cho Reading Part 5–6 và Writing Q1–Q8' },
    listening: { title: 'Phòng Luyện Nghe (Part 1–4)', sub: '3 tốc độ 0.8x / 1.0x / 1.15x · Phân tích Paraphrase & Hàm ý' },
    reading: { title: 'Phòng Luyện Đọc (Part 5–7)', sub: 'Từ câu đơn Part 5 đến Email/Hóa đơn Đoạn đôi & Đoạn ba 800+' },
    speaking: { title: 'Phòng Luyện Nói — TOEIC Speaking (Q1–Q11)', sub: 'Đồng hồ chuẩn ETS · Ghi âm & Nhận diện giọng nói · Bài mẫu 140 & 170+' },
    writing: { title: 'Phòng Luyện Viết — TOEIC Writing (Q1–Q8)', sub: 'Chấm từ khóa tranh · Checklist Email 10p · Phân tích Essay ≥300 từ tự động' },
    mock: { title: 'Thi thử & Chấm điểm TOEIC (10–990)', sub: 'Làm bài Định vị đầu vào hoặc thi thử Cán mốc 750 để mở khóa 800+' },
    mistakes: { title: 'Sổ tay Lỗi sai & Sao lưu', sub: 'Ôn kỹ câu sai là bí quyết tăng 100+ điểm nhanh nhất trong TOEIC' }
  };

  function navigate(view, skipSave) {
    stopAudio();
    if (window.TOEIC_SW_LABS) window.TOEIC_SW_LABS.cleanup();
    // Pause in-progress mock timer cleanly without discarding draft
    if (ui.activeMock && !ui.activeMock.submitted && view !== 'mock') {
      clearInterval(ui.activeMock.timerId);
      state.activeMockDraft = {
        testId: ui.activeMock.test.id,
        answers: { ...ui.activeMock.answers },
        remainingSec: ui.activeMock.remainingSec
      };
      ui.activeMock = null;
    }
    ui.view = view;
    const meta = VIEW_META[view] || VIEW_META.dashboard;
    document.getElementById('pageTitle').textContent = meta.title;
    document.getElementById('pageSubtitle').textContent = meta.sub;
    closeMobileSidebar();
    if (!skipSave) saveState();
    else syncChrome();
    renderView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderView() {
    const container = document.getElementById('mainContent');
    const swCtx = { state, ui, DATA, escapeHtml, toast, addXP, saveState, speakSingle, stopAudio, showGoalModal, renderView };
    switch (ui.view) {
      case 'dashboard': renderDashboard(container); break;
      case 'roadmap': renderRoadmap(container); break;
      case 'vocab': renderVocab(container); break;
      case 'grammar': renderGrammar(container); break;
      case 'listening': renderListening(container); break;
      case 'reading': renderReading(container); break;
      case 'speaking': window.TOEIC_SW_LABS.renderSpeaking(container, swCtx); break;
      case 'writing': window.TOEIC_SW_LABS.renderWriting(container, swCtx); break;
      case 'mock': renderMock(container); break;
      case 'mistakes': renderMistakes(container); break;
    }
  }

  // ==================== VIEW 1: DASHBOARD ====================
  function renderDashboard(el) {
    const roadmapStat = getOverallRoadmapCompletion();
    const knownVocab = DATA.vocab.filter(v => state.vocabSRS[v.id] === 'known').length;
    const bestMock = state.mockHistory.reduce((max, m) => Math.max(max, m.total), 0);
    const target = state.unlocked800 ? 800 : 750;
    const dailyDoneCount = state.dailyDone.ids.length;

    const mins = String(Math.floor(ui.pomodoro.seconds / 60)).padStart(2, '0');
    const secs = String(ui.pomodoro.seconds % 60).padStart(2, '0');
    const draftMock = state.activeMockDraft ? DATA.mockTests.find(t => t.id === state.activeMockDraft.testId) : null;
    const draftAnswered = state.activeMockDraft ? Object.keys(state.activeMockDraft.answers || {}).length : 0;
    const draftMins = state.activeMockDraft ? String(Math.floor((state.activeMockDraft.remainingSec || 0) / 60)).padStart(2, '0') : '00';
    const draftSecs = state.activeMockDraft ? String((state.activeMockDraft.remainingSec || 0) % 60).padStart(2, '0') : '00';

    el.innerHTML = `
      <div class="stack">
        ${draftMock ? `
          <div class="card" style="background:linear-gradient(135deg, var(--warning-soft), var(--surface));border-color:rgba(217,119,6,0.45);padding:16px 20px;">
            <div class="row" style="justify-content:space-between;align-items:center;">
              <div>
                <span class="badge badge-amber">⏸ BÀI THI ĐANG LÀM DỞ ĐÃ ĐƯỢC LƯU</span>
                <div style="font-weight:800;font-size:1rem;margin-top:4px;">${escapeHtml(draftMock.title)}</div>
                <div style="font-size:0.84rem;color:var(--text-muted);">Đã chọn <strong>${draftAnswered}/${draftMock.questions.length} câu</strong> · Còn lại <strong class="mono">${draftMins}:${draftSecs}</strong></div>
              </div>
              <div class="row">
                <button class="btn btn-primary btn-sm" id="dashResumeMockBtn">▶ Tiếp tục làm bài →</button>
                <button class="btn btn-secondary btn-sm" id="dashDiscardMockBtn">Hủy bài dở</button>
              </div>
            </div>
          </div>
        ` : ''}
        <!-- Hero -->
        <section class="hero-banner">
          <div>
            <div class="hero-eyebrow">
              ${state.unlocked800 ? '🏆 CHẾ ĐỘ MASTERY 800+ ĐÃ MỞ KHÓA' : '🎯 XUẤT PHÁT IELTS 2.0–3.0 → MỤC TIÊU 750 TOEIC'}
            </div>
            <h2 class="hero-title">
              ${state.unlocked800
                ? 'Tuyệt vời! Giới hạn mới của bạn là 800–850 TOEIC'
                : 'Xây gốc chắc chắn, chinh phục 750 rồi mở khóa 800+'}
            </h2>
            <p class="hero-desc">
              ${state.unlocked800
                ? 'Tập trung tối ưu tốc độ Part 7 (Triple Passages), luyện nghe Hàm ý ở tốc độ 1.15x và làm chủ ngữ pháp C1 (Đảo ngữ, Giả định).'
                : 'Người ở mức 2.0–3.0 IELTS hoàn toàn có thể đạt 750 TOEIC trong 6 tháng bằng cách đi đúng thứ tự: IPA & Từ loại → Part 1–2–5–6 → Part 3–4–7. Tận dụng Listening để kéo điểm!'}
            </p>
            <div class="row">
              <button class="btn ${state.unlocked800 ? 'btn-mastery' : 'btn-primary'}" style="background:${state.unlocked800 ? '' : '#ffffff'};color:${state.unlocked800 ? '#fff' : '#1e3a8a'};" data-nav="roadmap">
                🗺️ Xem lộ trình chi tiết
              </button>
              <button class="btn" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.28);" data-nav="mock">
                🎯 ${state.mockHistory.length ? 'Làm đề thi thử tiếp' : 'Thi định vị đầu vào (12p)'}
              </button>
            </div>
          </div>

          <div class="score-gauge-box">
            <div style="font-size:0.76rem;opacity:0.88;font-weight:700;">HỒ SƠ ĐIỂM TOEIC 4 KỸ NĂNG</div>
            <div class="score-big">${state.currentScore.total} <span style="font-size:1.05rem;opacity:0.78;">/ ${target} L&R</span></div>
            <div class="score-sub">Speaking &amp; Writing: <strong>${(state.currentScore.speaking || 40) + (state.currentScore.writing || 40)} / ${state.unlocked800 ? 330 : 280}</strong></div>
            <div class="score-split-4">
              <div>
                <div style="opacity:0.78;font-size:0.7rem;">🎧 L</div>
                <strong class="mono" style="font-size:0.95rem;">${state.currentScore.listening}</strong>
              </div>
              <div>
                <div style="opacity:0.78;font-size:0.7rem;">📖 R</div>
                <strong class="mono" style="font-size:0.95rem;">${state.currentScore.reading}</strong>
              </div>
              <div>
                <div style="opacity:0.78;font-size:0.7rem;">🎙️ S</div>
                <strong class="mono" style="font-size:0.95rem;">${state.currentScore.speaking || 40}</strong>
              </div>
              <div>
                <div style="opacity:0.78;font-size:0.7rem;">✍️ W</div>
                <strong class="mono" style="font-size:0.95rem;">${state.currentScore.writing || 40}</strong>
              </div>
            </div>
          </div>
        </section>

        <!-- 4 KPI Stats -->
        <section class="grid-4">
          <div class="stat-card">
            <div class="stat-top"><span>Tiến độ Lộ trình</span><span>🗺️</span></div>
            <div class="stat-value">${roadmapStat.pct}%</div>
            <div class="progress-bar"><div class="progress-fill ${state.unlocked800 ? 'mastery' : ''}" style="width:${roadmapStat.pct}%"></div></div>
            <div class="stat-hint">${roadmapStat.done}/${roadmapStat.total} nhiệm vụ hoàn thành</div>
          </div>
          <div class="stat-card">
            <div class="stat-top"><span>Từ vựng đã thuộc</span><span>🃏</span></div>
            <div class="stat-value">${knownVocab}<span style="font-size:0.95rem;color:var(--text-light);">/${DATA.vocab.length}</span></div>
            <div class="progress-bar"><div class="progress-fill" style="width:${Math.round((knownVocab / DATA.vocab.length) * 100)}%"></div></div>
            <div class="stat-hint">Hệ thống lặp lại ngắt quãng SRS</div>
          </div>
          <div class="stat-card">
            <div class="stat-top"><span>Điểm thi thử cao nhất</span><span>🎯</span></div>
            <div class="stat-value">${bestMock || '—'}</div>
            <div class="stat-hint">${state.mockHistory.length} lần thi thử đã hoàn thành</div>
          </div>
          <div class="stat-card">
            <div class="stat-top"><span>Lỗi sai cần ôn lại</span><span>📝</span></div>
            <div class="stat-value" style="color:${state.mistakes.length ? 'var(--danger)' : 'var(--success)'};">${state.mistakes.length}</div>
            <div class="stat-hint">${state.mistakes.length ? 'Hãy ôn sạch lỗi sai mỗi tối!' : 'Tuyệt vời! Chưa có lỗi tồn đọng.'}</div>
          </div>
        </section>

        <!-- Daily Plan + Pomodoro & Conversion -->
        <section class="grid-2">
          <!-- Left: Daily Routine -->
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Lịch học 4 kỹ năng hôm nay (110 phút)</h3>
                <p class="card-desc">Đã hoàn thành ${dailyDoneCount}/${DATA.dailyRoutine.length} khung giờ hôm nay</p>
              </div>
              <span class="badge ${dailyDoneCount === DATA.dailyRoutine.length ? 'badge-green' : 'badge-blue'}">
                ${Math.round((dailyDoneCount / DATA.dailyRoutine.length) * 100)}%
              </span>
            </div>
            <div class="stack" style="gap:10px;">
              ${DATA.dailyRoutine.map(item => {
                const done = state.dailyDone.ids.includes(item.id);
                return `
                  <div class="check-item ${done ? 'done' : ''}" data-daily-toggle="${item.id}">
                    <span class="check-box">${done ? '✓' : ''}</span>
                    <div style="flex:1;">
                      <div class="row" style="justify-content:space-between;">
                        <strong class="check-text" style="font-size:0.9rem;">${escapeHtml(item.title)}</strong>
                        <span class="badge badge-gray mono">${item.minutes}p</span>
                      </div>
                      <p style="font-size:0.8rem;color:var(--text-muted);margin-top:3px;">${escapeHtml(item.detail)}</p>
                      <button class="btn btn-sm btn-secondary" style="margin-top:8px;" data-nav="${item.module}" onclick="event.stopPropagation()">
                        Mở mục học →
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Right: Pomodoro + Reference Table -->
          <div class="stack">
            <div class="card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">⏱️ Đồng hồ tập trung Pomodoro</h3>
                  <p class="card-desc">Học sâu 25 phút không chạm điện thoại, nghỉ 5 phút</p>
                </div>
                <span class="badge ${ui.pomodoro.mode === 'study' ? 'badge-blue' : 'badge-green'}">
                  ${ui.pomodoro.mode === 'study' ? 'Phiên Học' : 'Nghỉ Ngơi'}
                </span>
              </div>
              <div class="pomodoro-display" id="pomoClock">${mins}:${secs}</div>
              <div class="row" style="justify-content:center;">
                <button class="btn btn-primary" id="pomoToggleBtn">${ui.pomodoro.running ? '⏸ Tạm dừng' : '▶ Bắt đầu'}</button>
                <button class="btn btn-secondary" id="pomoResetBtn">↺ Đặt lại</button>
                <button class="btn btn-secondary" id="pomoModeBtn">${ui.pomodoro.mode === 'study' ? 'Chuyển Nghỉ 5p' : 'Chuyển Học 25p'}</button>
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">📏 Bản đồ Quy đổi 4 Kỹ năng (IELTS → TOEIC)</h3>
                  <p class="card-desc">Lộ trình đồng bộ L&R (990) và S&W (400) từ nền IELTS 2.0–3.0</p>
                </div>
              </div>
              <table class="doc-data-table">
                <thead>
                  <tr><th>Cột mốc</th><th>L&amp;R (990)</th><th>S&amp;W (400)</th><th>Thời gian</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>IELTS 2–3.0</strong></td><td class="mono">~220 (120+100)</td><td class="mono">~80 (S40 · W40)</td><td>Tuần 0</td></tr>
                  <tr><td><strong>GĐ 0 (Gốc)</strong></td><td class="mono">350 (200+150)</td><td class="mono">120 (S60 · W60)</td><td>Tuần 1–6</td></tr>
                  <tr><td><strong>GĐ 1 (Nền)</strong></td><td class="mono">550 (310+240)</td><td class="mono">200 (S100 · W100)</td><td>Tuần 7–14</td></tr>
                  <tr style="background:var(--primary-soft);"><td><strong>Mục tiêu 1</strong></td><td class="mono"><strong>750 (415+335)</strong></td><td class="mono"><strong>280 (S140 · W140)</strong></td><td>Tuần 15–24</td></tr>
                  <tr style="background:var(--mastery-soft);"><td><strong>Mục tiêu 2 🏆</strong></td><td class="mono"><strong>820 (450+370)</strong></td><td class="mono"><strong>330+ (S165 · W165)</strong></td><td>Tuần 25–32</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    `;

    el.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.nav));
    });

    const resumeBtn = document.getElementById('dashResumeMockBtn');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => {
        if (!state.activeMockDraft) return;
        ui.view = 'mock';
        startMock(state.activeMockDraft.testId, state.activeMockDraft);
      });
    }
    const discardBtn = document.getElementById('dashDiscardMockBtn');
    if (discardBtn) {
      discardBtn.addEventListener('click', () => {
        state.activeMockDraft = null;
        saveState(true);
        renderDashboard(el);
      });
    }

    el.querySelectorAll('[data-daily-toggle]').forEach(item => {
      item.addEventListener('click', () => {
        const id = item.dataset.dailyToggle;
        const idx = state.dailyDone.ids.indexOf(id);
        if (idx >= 0) {
          state.dailyDone.ids.splice(idx, 1);
          saveState();
        } else {
          state.dailyDone.ids.push(id);
          addXP(20, 'Hoàn thành nhiệm vụ hôm nay!');
        }
        renderDashboard(el);
      });
    });

    document.getElementById('pomoToggleBtn').addEventListener('click', togglePomodoro);
    document.getElementById('pomoResetBtn').addEventListener('click', () => resetPomodoro(ui.pomodoro.mode));
    document.getElementById('pomoModeBtn').addEventListener('click', () => {
      resetPomodoro(ui.pomodoro.mode === 'study' ? 'break' : 'study');
    });
  }

  function togglePomodoro() {
    if (ui.pomodoro.running) {
      clearInterval(ui.pomodoro.timerId);
      ui.pomodoro.running = false;
    } else {
      ui.pomodoro.running = true;
      ui.pomodoro.timerId = setInterval(() => {
        ui.pomodoro.seconds--;
        const clock = document.getElementById('pomoClock');
        if (clock) {
          const m = String(Math.floor(Math.max(0, ui.pomodoro.seconds) / 60)).padStart(2, '0');
          const s = String(Math.max(0, ui.pomodoro.seconds) % 60).padStart(2, '0');
          clock.textContent = `${m}:${s}`;
        }
        if (ui.pomodoro.seconds <= 0) {
          clearInterval(ui.pomodoro.timerId);
          ui.pomodoro.running = false;
          if (ui.pomodoro.mode === 'study') {
            addXP(30, 'Hoàn thành 1 phiên Pomodoro 25 phút!');
            resetPomodoro('break');
          } else {
            toast('Hết giờ nghỉ! Quay lại chinh phục TOEIC nào!', 'success');
            resetPomodoro('study');
          }
        }
      }, 1000);
    }
    if (ui.view === 'dashboard') renderView();
  }

  function resetPomodoro(mode) {
    clearInterval(ui.pomodoro.timerId);
    ui.pomodoro.running = false;
    ui.pomodoro.mode = mode;
    ui.pomodoro.seconds = mode === 'study' ? 25 * 60 : 5 * 60;
    if (ui.view === 'dashboard') renderView();
  }

  // ==================== VIEW 2: ROADMAP ====================
  function renderRoadmap(el) {
    const readiness = get750ReadinessPct();
    el.innerHTML = `
      <div class="stack">
        <div class="card" style="background:linear-gradient(135deg, var(--primary-soft), var(--surface));">
          <div class="row" style="justify-content:space-between;align-items:center;">
            <div>
              <h3 class="card-title">Lộ trình cá nhân hóa: IELTS 2.0–3.0 → 750 → Nâng giới hạn 800+</h3>
              <p class="card-desc">Tick hoàn thành từng nhiệm vụ tuần để tích XP và tự động mở khóa Giai đoạn 3 (800+) khi sẵn sàng.</p>
            </div>
            <div class="row">
              <span class="badge ${state.unlocked800 ? 'badge-purple' : 'badge-blue'}">
                Tiến độ 750: ${readiness}%
              </span>
              <button class="btn btn-sm ${state.unlocked800 ? 'btn-mastery' : 'btn-secondary'}" id="roadmapGoalBtn">
                ${state.unlocked800 ? '🏆 Chế độ 800+ đang bật' : '🔒 Điều kiện mở 800+'}
              </button>
            </div>
          </div>
        </div>

        ${DATA.phases.map(phase => {
          const stat = getPhaseCompletion(phase.id);
          const locked = phase.requires800 && !state.unlocked800;
          return `
            <article class="phase-card ${locked ? 'locked' : ''}">
              <div class="phase-header ${phase.requires800 ? 'mastery-head' : ''}">
                <div>
                  <div class="row" style="margin-bottom:6px;">
                    <span class="badge ${phase.requires800 ? 'badge-purple' : 'badge-blue'}">${escapeHtml(phase.badge)}</span>
                    <span class="badge badge-gray">${escapeHtml(phase.duration)}</span>
                    <span class="badge badge-green mono">${escapeHtml(phase.split)}</span>
                  </div>
                  <h3 style="font-size:1.12rem;font-weight:800;">${locked ? '🔒 ' : ''}${escapeHtml(phase.title)}</h3>
                </div>
                <div style="min-width:140px;text-align:right;">
                  <div class="mono" style="font-weight:800;font-size:1.05rem;">${stat.pct}%</div>
                  <div class="progress-bar" style="margin-top:5px;">
                    <div class="progress-fill ${phase.requires800 ? 'mastery' : ''}" style="width:${stat.pct}%"></div>
                  </div>
                </div>
              </div>

              <div class="phase-body">
                <p style="font-size:0.9rem;margin-bottom:10px;">${escapeHtml(phase.summary)}</p>
                <div class="trap-box" style="margin-top:0;">
                  <strong>💡 Chiến lược trọng tâm:</strong> ${escapeHtml(phase.strategy)}
                </div>

                ${locked ? `
                  <div style="text-align:center;padding:22px 14px;border:1px dashed var(--mastery-from);border-radius:12px;background:var(--mastery-soft);margin-top:14px;">
                    <div style="font-size:1.8rem;">🔒 → 🏆</div>
                    <h4 style="margin-top:6px;">Giai đoạn 3 (750 → 800+) sẽ tự động mở khóa sau khi bạn cán mốc 750!</h4>
                    <p style="font-size:0.85rem;color:var(--text-muted);max-width:520px;margin:6px auto 14px;">
                      Hãy hoàn thành Giai đoạn 0–2 (đạt ≥ 85%) hoặc vượt qua <strong>Đề Thi thử Cán mốc 750</strong>. Nếu bạn đã đạt 750 và muốn nâng giới hạn ngay, bấm nút bên dưới.
                    </p>
                    <div class="row" style="justify-content:center;">
                      <button class="btn btn-primary" data-nav="mock">🎯 Thi thử Cán mốc 750</button>
                      <button class="btn btn-mastery" id="unlock800DirectBtn">🔓 Mở khóa Chế độ 800+</button>
                    </div>
                  </div>
                ` : `
                  <div class="week-grid">
                    ${phase.weeks.map(w => `
                      <div class="week-card">
                        <div class="week-card-head">
                          <span class="badge ${phase.requires800 ? 'badge-purple' : 'badge-blue'}">${escapeHtml(w.label)}</span>
                          <strong style="font-size:0.85rem;">${escapeHtml(w.focus)}</strong>
                        </div>
                        <div class="week-tasks">
                          ${w.tasks.map(t => {
                            const done = !!state.completedTasks[t.id];
                            return `
                              <div class="check-item ${done ? 'done' : ''}" style="padding:9px 11px;" data-task-id="${t.id}">
                                <span class="check-box">${done ? '✓' : ''}</span>
                                <span class="check-text" style="font-size:0.84rem;">${escapeHtml(t.text)}</span>
                              </div>
                            `;
                          }).join('')}
                        </div>
                      </div>
                    `).join('')}
                  </div>
                `}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('roadmapGoalBtn').addEventListener('click', showGoalModal);
    const directUnlock = document.getElementById('unlock800DirectBtn');
    if (directUnlock) {
      directUnlock.addEventListener('click', () => {
        if (state.currentScore.total < 750) {
          state.currentScore = {
            ...state.currentScore,
            total: 750, listening: 415, reading: 335,
            speaking: Math.max(state.currentScore.speaking || 40, 140),
            writing: Math.max(state.currentScore.writing || 40, 140)
          };
        }
        unlock800Mode('Chúc mừng! Bạn đã nâng giới hạn mục tiêu 4 Kỹ năng lên 800+ L&R & 330+ S&W!');
        renderRoadmap(el);
      });
    }
    el.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => navigate(b.dataset.nav)));
    el.querySelectorAll('[data-task-id]').forEach(item => {
      item.addEventListener('click', () => {
        const id = item.dataset.taskId;
        if (state.completedTasks[id]) {
          delete state.completedTasks[id];
          saveState();
        } else {
          state.completedTasks[id] = true;
          addXP(15, 'Hoàn thành nhiệm vụ lộ trình!');
          if (!state.unlocked800 && get750ReadinessPct() >= 85) {
            if (state.currentScore.total < 750) {
              state.currentScore = {
                ...state.currentScore,
                total: 750, listening: 415, reading: 335,
                speaking: Math.max(state.currentScore.speaking || 40, 140),
                writing: Math.max(state.currentScore.writing || 40, 140)
              };
            }
            unlock800Mode('Bạn đã hoàn thành trên 85% lộ trình 750! Hệ thống tự động nâng mục tiêu 4 Kỹ năng lên 800+ L&R & 330+ S&W.');
          }
        }
        renderRoadmap(el);
      });
    });
  }

  // ==================== VIEW 3: VOCABULARY ====================
  function getFilteredVocab() {
    return DATA.vocab.filter(v => {
      if (v.tier === 'phase3' && !state.unlocked800 && ui.vocabTier === 'all') return false;
      if (ui.vocabTier !== 'all' && v.tier !== ui.vocabTier) return false;
      if (ui.vocabOnlyDue && state.vocabSRS[v.id] === 'known') return false;
      return true;
    });
  }

  function renderVocab(el) {
    const list = getFilteredVocab();
    if (ui.vocabIdx >= list.length) ui.vocabIdx = 0;
    const card = list[ui.vocabIdx];
    const lockedTier = ui.vocabTier === 'phase3' && !state.unlocked800;

    el.innerHTML = `
      <div class="stack">
        <!-- Controls -->
        <div class="card" style="padding:14px 18px;">
          <div class="row" style="justify-content:space-between;">
            <div class="tabs" style="padding:4px;">
              ${[
                { id: 'all', label: 'Tất cả' },
                { id: 'phase0', label: 'GĐ 0 · Nền 350' },
                { id: 'phase1', label: 'GĐ 1 · Cốt lõi 550' },
                { id: 'phase2', label: 'GĐ 2 · Bứt phá 750' },
                { id: 'phase3', label: state.unlocked800 ? 'GĐ 3 · C1 800+ 🏆' : 'GĐ 3 · 800+ 🔒' }
              ].map(t => `<button class="tab-btn ${ui.vocabTier === t.id ? 'active' : ''}" data-vtier="${t.id}">${t.label}</button>`).join('')}
            </div>
            <div class="row">
              <button class="btn btn-sm ${ui.vocabOnlyDue ? 'btn-warning' : 'btn-secondary'}" id="toggleDueBtn">
                ${ui.vocabOnlyDue ? '✓ Chỉ hiện từ chưa thuộc' : 'Lọc từ chưa thuộc'}
              </button>
              <button class="btn btn-sm ${ui.vocabMode === 'flashcard' ? 'btn-primary' : 'btn-secondary'}" data-vmode="flashcard">🃏 Flashcard</button>
              <button class="btn btn-sm ${ui.vocabMode === 'quiz' ? 'btn-primary' : 'btn-secondary'}" data-vmode="quiz">⚡ Trắc nghiệm</button>
            </div>
          </div>
        </div>

        ${lockedTier ? `
          <div class="card" style="text-align:center;padding:38px 20px;">
            <div style="font-size:2.4rem;">🔒</div>
            <h3 style="margin-top:8px;">Bộ Từ vựng Thương mại C1 (800+) đang khóa</h3>
            <p style="color:var(--text-muted);font-size:0.9rem;max-width:480px;margin:8px auto 16px;">
              Đạt mốc 750 TOEIC để mở khóa các từ vựng C1 chuyên sâu như <em>contingency, stipulate, corroborate, waive, mitigate, expedite...</em>
            </p>
            <button class="btn btn-mastery" id="vocabUnlockBtn">Xem điều kiện mở khóa 800+</button>
          </div>
        ` : list.length === 0 ? `
          <div class="card" style="text-align:center;padding:36px;">
            <div style="font-size:2.2rem;">🎉</div>
            <h3 style="margin-top:8px;">Bạn đã thuộc hết từ vựng trong bộ lọc này!</h3>
            <button class="btn btn-primary" style="margin-top:12px;" id="resetFilterBtn">Hiển thị lại tất cả từ</button>
          </div>
        ` : ui.vocabMode === 'flashcard' ? `
          <!-- Flashcard Stage -->
          <div class="flashcard-stage">
            <div class="row" style="justify-content:space-between;margin-bottom:10px;font-size:0.84rem;color:var(--text-muted);">
              <span>Thẻ <strong>${ui.vocabIdx + 1} / ${list.length}</strong> · Chủ đề: <strong>${escapeHtml(card.topic)}</strong></span>
              <span class="badge ${state.vocabSRS[card.id] === 'known' ? 'badge-green' : state.vocabSRS[card.id] === 'hard' ? 'badge-amber' : 'badge-gray'}">
                ${state.vocabSRS[card.id] === 'known' ? '✓ Đã thuộc' : state.vocabSRS[card.id] === 'hard' ? '⚠ Cần ôn kỹ' : 'Từ mới'}
              </span>
            </div>

            <div class="flashcard ${ui.vocabFlipped ? 'flipped' : ''}" id="flashcardEl">
              <div class="flashcard-face">
                <div class="row" style="justify-content:space-between;">
                  <span class="badge badge-blue">${escapeHtml(card.pos)}</span>
                  <button class="btn btn-sm btn-secondary" id="speakWordFront" onclick="event.stopPropagation()">🔊 Nghe phát âm</button>
                </div>
                <div>
                  <div class="vocab-word">${escapeHtml(card.word)}</div>
                  <div class="vocab-ipa">${escapeHtml(card.ipa)}</div>
                </div>
                <div style="text-align:center;font-size:0.82rem;color:var(--text-light);">
                  👆 Nhấn vào thẻ để lật xem nghĩa, ví dụ & mẹo thi TOEIC
                </div>
              </div>

              <div class="flashcard-face flashcard-back">
                <div class="row" style="justify-content:space-between;">
                  <strong class="mono" style="color:var(--primary);">${escapeHtml(card.word)} (${escapeHtml(card.pos)})</strong>
                  <button class="btn btn-sm btn-secondary" id="speakExampleBtn" onclick="event.stopPropagation()">🔊 Nghe câu ví dụ</button>
                </div>
                <div>
                  <div class="vocab-meaning">${escapeHtml(card.meaning)}</div>
                  <div class="vocab-example" style="margin-top:14px;">
                    <div><strong>EN:</strong> ${escapeHtml(card.example)}</div>
                    <div style="color:var(--text-muted);margin-top:4px;"><strong>VI:</strong> ${escapeHtml(card.exampleVi)}</div>
                  </div>
                </div>
                <div style="font-size:0.82rem;background:var(--warning-soft);padding:10px 12px;border-radius:8px;">
                  <strong>💡 Mẹo TOEIC:</strong> ${escapeHtml(card.tip)}
                </div>
              </div>
            </div>

            <div class="row" style="justify-content:center;margin-top:16px;">
              <button class="btn btn-secondary" id="prevCardBtn">← Trước</button>
              <button class="btn btn-danger" data-srs="new">😵 Quên</button>
              <button class="btn btn-warning" data-srs="hard">🤔 Khó (Ôn lại)</button>
              <button class="btn btn-success" data-srs="known">✅ Đã thuộc (+10 XP)</button>
              <button class="btn btn-secondary" id="nextCardBtn">Sau →</button>
            </div>
          </div>

          <!-- Quick Browse List -->
          <div class="card">
            <div class="card-header">
              <div>
                <h3 class="card-title">Danh sách từ vựng trong mục này (${list.length} từ)</h3>
                <p class="card-desc">Bấm nút 🔊 để luyện tai phát âm liên tục</p>
              </div>
            </div>
            <div class="grid-2" style="gap:10px;">
              ${list.map((v, i) => `
                <div class="check-item ${state.vocabSRS[v.id] === 'known' ? 'done' : ''}" style="justify-content:space-between;align-items:center;" data-jump-vocab="${i}">
                  <div>
                    <strong>${escapeHtml(v.word)}</strong> <span class="mono" style="font-size:0.78rem;color:var(--primary);">${escapeHtml(v.ipa)}</span>
                    <div style="font-size:0.82rem;color:var(--text-muted);">${escapeHtml(v.meaning)}</div>
                  </div>
                  <button class="icon-btn" style="width:32px;height:32px;font-size:0.85rem;" data-say="${escapeHtml(v.word)}" onclick="event.stopPropagation()">🔊</button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : renderVocabQuizHtml(list)}
      </div>
    `;

    el.querySelectorAll('[data-vtier]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.vocabTier = btn.dataset.vtier;
        ui.vocabIdx = 0;
        ui.vocabFlipped = false;
        ui.vocabQuizState = null;
        renderVocab(el);
      });
    });

    el.querySelectorAll('[data-vmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.vocabMode = btn.dataset.vmode;
        ui.vocabQuizState = null;
        renderVocab(el);
      });
    });

    document.getElementById('toggleDueBtn').addEventListener('click', () => {
      ui.vocabOnlyDue = !ui.vocabOnlyDue;
      ui.vocabIdx = 0;
      renderVocab(el);
    });

    const unlockBtn = document.getElementById('vocabUnlockBtn');
    if (unlockBtn) unlockBtn.addEventListener('click', showGoalModal);
    const resetBtn = document.getElementById('resetFilterBtn');
    if (resetBtn) resetBtn.addEventListener('click', () => { ui.vocabOnlyDue = false; renderVocab(el); });

    if (!lockedTier && list.length > 0 && ui.vocabMode === 'flashcard') {
      document.getElementById('flashcardEl').addEventListener('click', () => {
        ui.vocabFlipped = !ui.vocabFlipped;
        document.getElementById('flashcardEl').classList.toggle('flipped', ui.vocabFlipped);
      });
      document.getElementById('speakWordFront').addEventListener('click', () => speakSingle(card.word));
      document.getElementById('speakExampleBtn').addEventListener('click', () => speakSingle(card.example));
      document.getElementById('prevCardBtn').addEventListener('click', () => {
        ui.vocabIdx = (ui.vocabIdx - 1 + list.length) % list.length;
        ui.vocabFlipped = false;
        renderVocab(el);
      });
      document.getElementById('nextCardBtn').addEventListener('click', () => {
        ui.vocabIdx = (ui.vocabIdx + 1) % list.length;
        ui.vocabFlipped = false;
        renderVocab(el);
      });
      el.querySelectorAll('[data-srs]').forEach(btn => {
        btn.addEventListener('click', () => {
          const rating = btn.dataset.srs;
          const prev = state.vocabSRS[card.id];
          state.vocabSRS[card.id] = rating;
          if (rating === 'known' && prev !== 'known') addXP(10, `Thuộc từ "${card.word}"`);
          else saveState();
          ui.vocabIdx = (ui.vocabIdx + 1) % list.length;
          ui.vocabFlipped = false;
          renderVocab(el);
        });
      });
      el.querySelectorAll('[data-jump-vocab]').forEach(row => {
        row.addEventListener('click', () => {
          ui.vocabIdx = parseInt(row.dataset.jumpVocab, 10);
          ui.vocabFlipped = false;
          renderVocab(el);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
      el.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => speakSingle(b.dataset.say)));
    } else if (!lockedTier && list.length > 0 && ui.vocabMode === 'quiz') {
      bindVocabQuizEvents(el, list);
    }
  }

  function initVocabQuizQuestion(list) {
    const target = list[Math.floor(Math.random() * list.length)];
    const pool = DATA.vocab.filter(v => v.id !== target.id);
    const distractors = pool.sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    ui.vocabQuizState = { target, options, chosenId: null };
  }

  function renderVocabQuizHtml(list) {
    if (!ui.vocabQuizState) initVocabQuizQuestion(list);
    const q = ui.vocabQuizState;
    const answered = q.chosenId !== null;
    return `
      <div class="card" style="max-width:680px;margin:0 auto;width:100%;">
        <div class="row" style="justify-content:space-between;margin-bottom:12px;">
          <span class="badge badge-blue">Kiểm tra phản xạ Từ vựng</span>
          <button class="btn btn-sm btn-secondary" id="vqSpeakBtn">🔊 Nghe từ</button>
        </div>
        <div style="text-align:center;padding:10px 0 6px;">
          <div class="vocab-word">${escapeHtml(q.target.word)}</div>
          <div class="vocab-ipa">${escapeHtml(q.target.ipa)} · (${escapeHtml(q.target.pos)})</div>
        </div>
        <div class="option-list">
          ${q.options.map((opt, idx) => {
            let cls = '';
            if (answered) {
              if (opt.id === q.target.id) cls = 'correct';
              else if (opt.id === q.chosenId) cls = 'wrong';
            }
            return `
              <button class="option-btn ${cls}" data-vq-opt="${opt.id}" ${answered ? 'disabled' : ''}>
                <span class="opt-letter">${'ABCD'[idx]}</span>
                <span>${escapeHtml(opt.meaning)}</span>
              </button>
            `;
          }).join('')}
        </div>
        ${answered ? `
          <div class="explanation-box">
            <strong>Ví dụ:</strong> ${escapeHtml(q.target.example)}<br/>
            <span style="color:var(--text-muted);">${escapeHtml(q.target.exampleVi)}</span><br/>
            <div style="margin-top:6px;"><strong>💡 Mẹo:</strong> ${escapeHtml(q.target.tip)}</div>
          </div>
          <div class="row" style="justify-content:flex-end;margin-top:14px;">
            <button class="btn btn-primary" id="vqNextBtn">Câu tiếp theo →</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function bindVocabQuizEvents(el, list) {
    const q = ui.vocabQuizState;
    document.getElementById('vqSpeakBtn').addEventListener('click', () => speakSingle(q.target.word));
    el.querySelectorAll('[data-vq-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        q.chosenId = btn.dataset.vqOpt;
        if (q.chosenId === q.target.id) {
          state.vocabSRS[q.target.id] = 'known';
          addXP(10, `Chính xác: ${q.target.word}`);
        } else {
          state.vocabSRS[q.target.id] = 'hard';
          recordMistake({
            id: `vocab_${q.target.id}`,
            module: 'Từ vựng',
            prompt: `Nghĩa của "${q.target.word}" (${q.target.pos})`,
            chosen: q.options.find(o => o.id === q.chosenId)?.meaning || '',
            correct: q.target.meaning,
            explain: `${q.target.example} — ${q.target.tip}`
          });
        }
        renderVocab(el);
      });
    });
    const nextBtn = document.getElementById('vqNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        initVocabQuizQuestion(list);
        renderVocab(el);
      });
    }
  }

  // ==================== VIEW 4: GRAMMAR ====================
  function renderGrammar(el) {
    const topic = DATA.grammar.find(g => g.id === ui.grammarId) || DATA.grammar[0];
    const locked = topic.tier === 'phase3' && !state.unlocked800;

    el.innerHTML = `
      <div class="grammar-layout">
        <div class="topic-list">
          ${DATA.grammar.map(g => {
            const isLocked = g.tier === 'phase3' && !state.unlocked800;
            return `
              <button class="topic-btn ${g.id === topic.id ? 'active' : ''}" data-gid="${g.id}">
                <span class="badge ${g.tier === 'phase3' ? 'badge-purple' : 'badge-blue'}" style="align-self:flex-start;">
                  ${isLocked ? '🔒 ' : ''}${escapeHtml(g.badge)}
                </span>
                <strong style="font-size:0.88rem;margin-top:4px;">${escapeHtml(g.title)}</strong>
              </button>
            `;
          }).join('')}
        </div>

        <div class="stack">
          ${locked ? `
            <div class="card" style="text-align:center;padding:42px 24px;">
              <div style="font-size:2.4rem;">🔒</div>
              <h3 style="margin-top:8px;">${escapeHtml(topic.title)}</h3>
              <p style="color:var(--text-muted);max-width:480px;margin:8px auto 16px;font-size:0.9rem;">
                Chuyên đề chuyên sâu dành cho mốc 750 → 800+. Hoàn thành cột mốc 750 để mở khóa Đảo ngữ điều kiện và Câu giả định (Subjunctive)!
              </p>
              <button class="btn btn-mastery" id="grammarUnlockBtn">Xem điều kiện mở khóa 800+</button>
            </div>
          ` : `
            <div class="card">
              <span class="badge ${topic.tier === 'phase3' ? 'badge-purple' : 'badge-blue'}">${escapeHtml(topic.badge)}</span>
              <h2 style="font-size:1.25rem;font-weight:800;margin-top:8px;">${escapeHtml(topic.title)}</h2>
              <p style="color:var(--text-muted);font-size:0.9rem;margin-top:4px;">${escapeHtml(topic.summary)}</p>

              ${topic.rules.map(r => `
                <div class="formula-box">
                  <strong style="font-size:0.92rem;color:var(--primary);">${escapeHtml(r.heading)}</strong>
                  <div class="mono" style="font-size:0.84rem;margin:6px 0;font-weight:600;">${escapeHtml(r.formula)}</div>
                  <div style="font-size:0.86rem;color:var(--text-muted);">Ví dụ: <em>${escapeHtml(r.example)}</em></div>
                </div>
              `).join('')}

              <div class="trap-box">
                <strong>⚠️ Bẫy TOEIC hay gặp:</strong> ${escapeHtml(topic.trap)}
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <div>
                  <h3 class="card-title">✍️ Thực hành nhanh Part 5 (${topic.drills.length} câu)</h3>
                  <p class="card-desc">Chọn đáp án để xem giải thích chi tiết ngay lập tức</p>
                </div>
              </div>
              <div class="stack" style="gap:20px;">
                ${topic.drills.map((d, idx) => {
                  const key = `${topic.id}_${idx}`;
                  const chosen = ui.grammarAnswers[key];
                  const answered = chosen !== undefined;
                  return `
                    <div style="padding-bottom:16px;border-bottom:1px solid var(--border);">
                      <div class="row" style="justify-content:space-between;align-items:flex-start;">
                        <div style="font-weight:700;font-size:0.95rem;flex:1;">Câu ${idx + 1}. ${escapeHtml(d.q)}</div>
                        <button class="btn btn-sm btn-ai" data-ai-grammar="${idx}">✨ Hỏi AI</button>
                      </div>
                      <div class="option-list">
                        ${d.options.map((opt, oi) => {
                          let cls = '';
                          if (answered) {
                            if (oi === d.answer) cls = 'correct';
                            else if (oi === chosen) cls = 'wrong';
                          }
                          return `
                            <button class="option-btn ${cls}" data-gdrill="${key}" data-oi="${oi}" ${answered ? 'disabled' : ''}>
                              <span class="opt-letter">${'ABCD'[oi]}</span>
                              <span>${escapeHtml(opt)}</span>
                            </button>
                          `;
                        }).join('')}
                      </div>
                      ${answered ? `
                        <div class="explanation-box">
                          <strong>${chosen === d.answer ? '✅ Chính xác!' : '❌ Chưa đúng.'}</strong> ${escapeHtml(d.explain)}
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `}
        </div>
      </div>
    `;

    el.querySelectorAll('[data-gid]').forEach(b => {
      b.addEventListener('click', () => {
        ui.grammarId = b.dataset.gid;
        renderGrammar(el);
      });
    });

    const unlockBtn = document.getElementById('grammarUnlockBtn');
    if (unlockBtn) unlockBtn.addEventListener('click', showGoalModal);

      el.querySelectorAll('[data-gdrill]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.gdrill;
        const oi = parseInt(btn.dataset.oi, 10);
        const idx = parseInt(key.split('_').pop(), 10);
        const drill = topic.drills[idx];
        ui.grammarAnswers[key] = oi;
        if (oi === drill.answer) {
          addXP(15, 'Trả lời đúng Ngữ pháp Part 5');
        } else {
          recordMistake({
            id: `grammar_${key}`,
            module: `Ngữ pháp · ${topic.title.split('—')[0].trim()}`,
            prompt: drill.q,
            chosen: drill.options[oi],
            correct: drill.options[drill.answer],
            explain: drill.explain
          });
          toast('Đã lưu câu sai vào Sổ tay lỗi sai để bạn ôn lại.');
        }
        saveState();
        renderGrammar(el);
      });
    });

    el.querySelectorAll('[data-ai-grammar]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.aiGrammar, 10);
        const d = topic.drills[idx];
        if (!window.TOEIC_AI) return;
        window.TOEIC_AI.askAboutQuestion({
          title: `Ngữ pháp · Câu ${idx + 1}: ${d.q.slice(0, 48)}...`,
          summary: `Chuyên đề: ${topic.title}\nCâu hỏi: ${d.q}\nCác đáp án: ${d.options.map((o, i) => `${'ABCD'[i]}. ${o}`).join(' | ')}`,
          raw: { correct: `${'ABCD'[d.answer]}. ${d.options[d.answer]}`, explain: d.explain, tip: topic.trap }
        }, 'Hãy giải thích chi tiết câu ngữ pháp Part 5 này, dấu hiệu nhận biết nhanh và bẫy cần tránh.');
      });
    });
  }

  // ==================== VIEW 5: LISTENING ====================
  function renderListening(el) {
    const part = ui.listeningPart;
    const items = DATA.listening[part];
    const idx = ui.listeningIdx[part] || 0;
    const item = items[idx];
    const locked = item.tier === 'phase3' && !state.unlocked800;

    el.innerHTML = `
      <div class="stack">
        <div class="row" style="justify-content:space-between;">
          <div class="tabs">
            ${[
              { id: 'part1', label: 'Part 1 · Mô tả tranh' },
              { id: 'part2', label: 'Part 2 · Hỏi – Đáp' },
              { id: 'part3', label: 'Part 3 · Hội thoại' },
              { id: 'part4', label: 'Part 4 · Bài nói' }
            ].map(t => `<button class="tab-btn ${part === t.id ? 'active' : ''}" data-lpart="${t.id}">${t.label}</button>`).join('')}
          </div>
          <div class="row">
            ${items.map((it, i) => `
              <button class="btn btn-sm ${i === idx ? 'btn-primary' : 'btn-secondary'}" data-lidx="${i}">
                ${it.tier === 'phase3' && !state.unlocked800 ? '🔒 ' : ''}Bài ${i + 1}
              </button>
            `).join('')}
          </div>
        </div>

        ${locked ? `
          <div class="card" style="text-align:center;padding:42px 24px;">
            <div style="font-size:2.4rem;">🔒</div>
            <h3 style="margin-top:8px;">Bài Luyện Nghe 800+ (Hàm ý & Gián tiếp)</h3>
            <p style="color:var(--text-muted);max-width:480px;margin:8px auto 16px;font-size:0.9rem;">
              Bài nghe này luyện các bẫy phân loại 800+ như <em>Implied Meaning ("What does the speaker mean when...")</em> và câu trả lời gián tiếp Part 2. Đạt mốc 750 để mở khóa!
            </p>
            <button class="btn btn-mastery" id="listenUnlockBtn">Xem điều kiện mở khóa 800+</button>
          </div>
        ` : renderListeningItemHtml(part, item)}
      </div>
    `;

    el.querySelectorAll('[data-lpart]').forEach(b => {
      b.addEventListener('click', () => {
        stopAudio();
        ui.listeningPart = b.dataset.lpart;
        renderListening(el);
      });
    });

    el.querySelectorAll('[data-lidx]').forEach(b => {
      b.addEventListener('click', () => {
        stopAudio();
        ui.listeningIdx[part] = parseInt(b.dataset.lidx, 10);
        renderListening(el);
      });
    });

    const unlockBtn = document.getElementById('listenUnlockBtn');
    if (unlockBtn) unlockBtn.addEventListener('click', showGoalModal);

    if (!locked) bindListeningItemEvents(el, part, item);
  }

  function renderAudioConsole(title, subtitle) {
    return `
      <div class="audio-console">
        <div class="audio-controls-row">
          <div>
            <div style="font-weight:700;font-size:0.95rem;">🎧 ${escapeHtml(title)}</div>
            <div style="font-size:0.78rem;color:#94a3b8;">${escapeHtml(subtitle)}</div>
          </div>
          <div class="waveform" id="listenWaveform">
            ${Array.from({ length: 14 }).map(() => '<span class="wave-bar"></span>').join('')}
          </div>
        </div>
        <div class="audio-controls-row">
          <div class="row">
            <button class="btn btn-primary btn-sm" id="playAudioBtn">▶ Phát Audio</button>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;" id="stopAudioBtn">⏹ Dừng</button>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;" id="toggleScriptBtn">📄 Hiện / Ẩn Transcript</button>
            <button class="btn btn-ai btn-sm" id="listenAskAiBtn">✨ Hỏi AI bài nghe này</button>
          </div>
          <div class="speed-pills">
            ${[0.8, 1.0, 1.15].map(r => `
              <button class="speed-pill ${state.audioRate === r ? 'active' : ''}" data-speed="${r}">
                ${r}x ${r === 0.8 ? 'Chậm' : r === 1.0 ? 'Chuẩn' : '800+'}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderListeningItemHtml(part, item) {
    const showScript = !!ui.listeningShowTranscript[item.id];

    if (part === 'part1') {
      const chosen = ui.listeningAnswers[item.id];
      const answered = chosen !== undefined;
      return `
        <div class="card stack">
          ${renderAudioConsole(item.title, 'Nghe 4 câu mô tả (A–D) và chọn câu khớp chính xác nhất với bức tranh')}
          <div class="part1-scene">${item.svg}</div>
          <div class="option-list">
            ${['A', 'B', 'C', 'D'].map((letter, i) => {
              let cls = '';
              if (answered) {
                if (i === item.answer) cls = 'correct';
                else if (i === chosen) cls = 'wrong';
              }
              return `
                <button class="option-btn ${cls}" data-lans="${item.id}" data-oi="${i}" ${answered ? 'disabled' : ''}>
                  <span class="opt-letter">${letter}</span>
                  <span>${answered || showScript ? escapeHtml(item.statements[i]) : `Đáp án ${letter} (Nhấn Phát Audio để nghe)`}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${(answered || showScript) ? `
            <div class="transcript-box">
              <strong>📄 Transcript & Giải thích:</strong>
              <ul style="margin:8px 0 8px 18px;line-height:1.7;">
                ${item.transcriptVi.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
              </ul>
              <div><strong>💡 Mẹo:</strong> ${escapeHtml(item.tip)}</div>
            </div>
          ` : ''}
        </div>
      `;
    }

    if (part === 'part2') {
      const chosen = ui.listeningAnswers[item.id];
      const answered = chosen !== undefined;
      return `
        <div class="card stack">
          ${renderAudioConsole(`Part 2 · ${item.type}`, 'Nghe 1 câu hỏi và 3 câu phản hồi (A, B, C) — KHÔNG nhìn chữ ở lần nghe đầu!')}
          <div class="option-list">
            ${['A', 'B', 'C'].map((letter, i) => {
              let cls = '';
              if (answered) {
                if (i === item.answer) cls = 'correct';
                else if (i === chosen) cls = 'wrong';
              }
              return `
                <button class="option-btn ${cls}" data-lans="${item.id}" data-oi="${i}" ${answered ? 'disabled' : ''}>
                  <span class="opt-letter">${letter}</span>
                  <span>${answered || showScript ? escapeHtml(item.options[i]) : `Phản hồi ${letter} (Nghe audio rồi chọn)`}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${(answered || showScript) ? `
            <div class="transcript-box">
              <div style="margin-bottom:6px;"><strong>Câu hỏi:</strong> ${escapeHtml(item.question)}</div>
              <div style="color:var(--text-muted);margin-bottom:8px;">${escapeHtml(item.transcriptVi)}</div>
              <div><strong>💡 Mẹo bẫy Part 2:</strong> ${escapeHtml(item.tip)}</div>
            </div>
          ` : ''}
        </div>
      `;
    }

    // Part 3 & Part 4
    return `
      <div class="card stack">
        ${renderAudioConsole(item.title, 'Kỹ thuật 750–800+: ĐỌC TRƯỚC 3 câu hỏi bên dưới trước khi bấm Phát Audio!')}
        ${item.graphicHtml ? `<div class="doc-paper"><div class="doc-paper-head">📊 Bảng thông tin đi kèm (Graphic Question)</div><div class="doc-paper-body">${item.graphicHtml}</div></div>` : ''}
        ${showScript ? `
          <div class="transcript-box">
            <strong>📄 Transcript Tiếng Anh:</strong>
            <div style="margin:6px 0 10px;line-height:1.7;">
              ${item.dialogue.map(d => `<div><strong>${d.speaker === 'M' ? '👨 Man' : '👩 Woman'}:</strong> ${escapeHtml(d.text)}</div>`).join('')}
            </div>
            <strong>🇻🇳 Dịch nghĩa:</strong>
            <div style="color:var(--text-muted);margin-top:4px;">${escapeHtml(item.transcriptVi)}</div>
          </div>
        ` : ''}
        <div class="stack" style="gap:18px;">
          ${item.questions.map((q, qi) => {
            const key = `${item.id}_q${qi}`;
            const chosen = ui.listeningAnswers[key];
            const answered = chosen !== undefined;
            return `
              <div style="padding-bottom:14px;border-bottom:1px solid var(--border);">
                <div style="font-weight:700;font-size:0.94rem;">Câu ${qi + 1}. ${escapeHtml(q.q)}</div>
                <div class="option-list">
                  ${q.options.map((opt, oi) => {
                    let cls = '';
                    if (answered) {
                      if (oi === q.answer) cls = 'correct';
                      else if (oi === chosen) cls = 'wrong';
                    }
                    return `
                      <button class="option-btn ${cls}" data-lmulti="${key}" data-qi="${qi}" data-oi="${oi}" ${answered ? 'disabled' : ''}>
                        <span class="opt-letter">${'ABCD'[oi]}</span>
                        <span>${escapeHtml(opt)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
                ${answered ? `<div class="explanation-box"><strong>${chosen === q.answer ? '✅ Chính xác!' : '❌ Chưa đúng.'}</strong> ${escapeHtml(q.explain)}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function bindListeningItemEvents(el, part, item) {
    document.getElementById('playAudioBtn').addEventListener('click', () => {
      if (part === 'part1') {
        speakSequence(item.statements.map(s => ({ text: s, pauseMs: 650 })), 'listenWaveform');
      } else if (part === 'part2') {
        speakSequence([
          { text: item.question, speaker: 'M', pauseMs: 850 },
          ...item.options.map(o => ({ text: o, speaker: 'W', pauseMs: 600 }))
        ], 'listenWaveform');
      } else {
        speakSequence(item.dialogue.map(d => ({ text: d.text, speaker: d.speaker, pauseMs: 420 })), 'listenWaveform');
      }
    });

    document.getElementById('stopAudioBtn').addEventListener('click', stopAudio);
    document.getElementById('toggleScriptBtn').addEventListener('click', () => {
      ui.listeningShowTranscript[item.id] = !ui.listeningShowTranscript[item.id];
      renderListening(el);
    });
    const listenAiBtn = document.getElementById('listenAskAiBtn');
    if (listenAiBtn) {
      listenAiBtn.addEventListener('click', () => {
        if (!window.TOEIC_AI) return;
        let summary = '';
        let raw = {};
        if (part === 'part1') {
          summary = `Part 1 (${item.title})\n4 câu mô tả:\n${item.statements.join('\n')}`;
          raw = { correct: item.statements[item.answer], explain: item.transcriptVi.join(' '), tip: item.tip };
        } else if (part === 'part2') {
          summary = `Part 2 (${item.type})\nCâu hỏi: ${item.question}\nCác phản hồi:\n${item.options.join('\n')}`;
          raw = { correct: item.options[item.answer], explain: item.transcriptVi, tip: item.tip };
        } else {
          summary = `${part.toUpperCase()} (${item.title})\nTranscript:\n${item.dialogue.map(d => `${d.speaker}: ${d.text}`).join('\n')}\nCâu hỏi:\n${item.questions.map((q, i) => `${i + 1}. ${q.q} (${q.options.join(' / ')})`).join('\n')}`;
          raw = { explain: item.questions.map((q, i) => `Câu ${i + 1}: ${q.explain}`).join(' | '), tip: 'Chú ý Paraphrasing và từ khóa câu hỏi trước khi nghe.' };
        }
        window.TOEIC_AI.askAboutQuestion({
          title: `Listening ${part.toUpperCase()} · ${item.title || item.type}`,
          summary,
          raw
        }, 'Hãy phân tích các bẫy nghe, từ đồng nghĩa (Paraphrase) và cách bắt từ khóa trong bài Listening này.');
      });
    }

    el.querySelectorAll('[data-speed]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.audioRate = parseFloat(btn.dataset.speed);
        saveState();
        toast(`Đã đổi tốc độ nghe sang ${state.audioRate}x`);
        renderListening(el);
      });
    });

    el.querySelectorAll('[data-lans]').forEach(btn => {
      btn.addEventListener('click', () => {
        const oi = parseInt(btn.dataset.oi, 10);
        ui.listeningAnswers[item.id] = oi;
        if (oi === item.answer) {
          addXP(15, `Đúng Listening ${part.toUpperCase()}`);
        } else {
          recordMistake({
            id: `listen_${item.id}`,
            module: `Listening ${part.toUpperCase()}`,
            prompt: part === 'part1' ? item.title : item.question,
            chosen: part === 'part1' ? item.statements[oi] : item.options[oi],
            correct: part === 'part1' ? item.statements[item.answer] : item.options[item.answer],
            explain: item.tip
          });
        }
        saveState();
        renderListening(el);
      });
    });

    el.querySelectorAll('[data-lmulti]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.lmulti;
        const qi = parseInt(btn.dataset.qi, 10);
        const oi = parseInt(btn.dataset.oi, 10);
        const q = item.questions[qi];
        ui.listeningAnswers[key] = oi;
        if (oi === q.answer) {
          addXP(15, `Đúng Listening ${part.toUpperCase()}`);
        } else {
          recordMistake({
            id: `listen_${key}`,
            module: `Listening ${part.toUpperCase()}`,
            prompt: q.q,
            chosen: q.options[oi],
            correct: q.options[q.answer],
            explain: q.explain
          });
        }
        saveState();
        renderListening(el);
      });
    });
  }

  // ==================== VIEW 6: READING ====================
  function renderReading(el) {
    const part = ui.readingPart;
    el.innerHTML = `
      <div class="stack">
        <div class="row" style="justify-content:space-between;">
          <div class="tabs">
            <button class="tab-btn ${part === 'part5' ? 'active' : ''}" data-rpart="part5">Part 5 · Hoàn thành câu</button>
            <button class="tab-btn ${part === 'part6' ? 'active' : ''}" data-rpart="part6">Part 6 · Hoàn thành đoạn văn</button>
            <button class="tab-btn ${part === 'part7' ? 'active' : ''}" data-rpart="part7">Part 7 · Đọc hiểu Đôi & Ba</button>
          </div>
          ${part !== 'part5' ? `
            <div class="row">
              ${DATA.reading[part].map((it, i) => `
                <button class="btn btn-sm ${ui.readingIdx[part] === i ? 'btn-primary' : 'btn-secondary'}" data-ridx="${i}">
                  ${it.tier === 'phase3' && !state.unlocked800 ? '🔒 ' : ''}Đoạn ${i + 1} ${it.tier === 'phase3' ? '(800+)' : ''}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        ${part === 'part5' ? renderPart5Html() : renderPart67Html(part)}
      </div>
    `;

    el.querySelectorAll('[data-rpart]').forEach(b => {
      b.addEventListener('click', () => {
        ui.readingPart = b.dataset.rpart;
        renderReading(el);
      });
    });

    el.querySelectorAll('[data-ridx]').forEach(b => {
      b.addEventListener('click', () => {
        ui.readingIdx[part] = parseInt(b.dataset.ridx, 10);
        renderReading(el);
      });
    });

    const unlockBtn = document.getElementById('readingUnlockBtn');
    if (unlockBtn) unlockBtn.addEventListener('click', showGoalModal);

    bindReadingEvents(el, part);
  }

  function renderPart5Html() {
    const visible = DATA.reading.part5.filter(q => q.tier !== 'phase3' || state.unlocked800);
    const lockedCount = DATA.reading.part5.length - visible.length;
    return `
      <div class="stack">
        ${visible.map((item, idx) => {
          const chosen = ui.readingAnswers[item.id];
          const answered = chosen !== undefined;
          return `
            <div class="card">
              <div class="row" style="justify-content:space-between;margin-bottom:8px;">
                <span class="badge ${item.tier === 'phase3' ? 'badge-purple' : 'badge-blue'}">${escapeHtml(item.tag)}</span>
                <div class="row" style="gap:8px;">
                  <span class="mono" style="font-size:0.8rem;color:var(--text-light);">Câu ${idx + 1}/${visible.length}</span>
                  <button class="btn btn-sm btn-ai" data-ai-rp5="${item.id}">✨ Hỏi AI</button>
                </div>
              </div>
              <div style="font-weight:700;font-size:0.98rem;">${escapeHtml(item.q)}</div>
              <div class="option-list">
                ${item.options.map((opt, oi) => {
                  let cls = '';
                  if (answered) {
                    if (oi === item.answer) cls = 'correct';
                    else if (oi === chosen) cls = 'wrong';
                  }
                  return `
                    <button class="option-btn ${cls}" data-rp5="${item.id}" data-oi="${oi}" ${answered ? 'disabled' : ''}>
                      <span class="opt-letter">${'ABCD'[oi]}</span>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              ${answered ? `<div class="explanation-box"><strong>${chosen === item.answer ? '✅ Chính xác!' : '❌ Chưa đúng.'}</strong> ${escapeHtml(item.explain)}</div>` : ''}
            </div>
          `;
        }).join('')}
        ${lockedCount > 0 ? `
          <div class="card" style="text-align:center;border-style:dashed;border-color:var(--mastery-from);">
            <strong>🔒 Còn ${lockedCount} câu Part 5 cấp độ 800+ (Câu giả định, Đảo ngữ, Collocation C1)</strong>
            <div style="margin-top:10px;"><button class="btn btn-sm btn-mastery" id="readingUnlockBtn">Mở khóa chế độ 800+</button></div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderPart67Html(part) {
    const item = DATA.reading[part][ui.readingIdx[part] || 0];
    if (item.tier === 'phase3' && !state.unlocked800) {
      return `
        <div class="card" style="text-align:center;padding:42px 24px;">
          <div style="font-size:2.4rem;">🔒</div>
          <h3 style="margin-top:8px;">${escapeHtml(item.title)}</h3>
          <p style="color:var(--text-muted);max-width:490px;margin:8px auto 16px;font-size:0.9rem;">
            Đoạn đọc nâng cao chuẩn 800+ (liên kết chéo 3 văn bản Triple Passage / điều khoản thương mại C1). Cán mốc 750 để mở khóa!
          </p>
          <button class="btn btn-mastery" id="readingUnlockBtn">Xem điều kiện mở khóa 800+</button>
        </div>
      `;
    }

    const docsHtml = part === 'part6'
      ? `
        <div class="doc-paper">
          <div class="doc-paper-head">
            <span>📄 ${escapeHtml(item.docType)}</span>
            <span class="badge badge-blue">Part 6</span>
          </div>
          <div class="doc-paper-body">
            <table class="doc-meta-table">
              ${Object.entries(item.docMeta).map(([k, v]) => `<tr><td>${escapeHtml(k)}:</td><td>${escapeHtml(v)}</td></tr>`).join('')}
            </table>
            <hr style="border:none;border-top:1px solid var(--border);margin:10px 0 14px;" />
            <div class="stack" style="gap:10px;">${item.bodyHtml}</div>
          </div>
        </div>
      `
      : `
        <div class="stack">
          ${item.docs.map(d => `
            <div class="doc-paper">
              <div class="doc-paper-head"><span>📑 ${escapeHtml(d.type)}</span></div>
              <div class="doc-paper-body">
                <table class="doc-meta-table">
                  ${Object.entries(d.meta).map(([k, v]) => `<tr><td>${escapeHtml(k)}:</td><td>${escapeHtml(v)}</td></tr>`).join('')}
                </table>
                <hr style="border:none;border-top:1px solid var(--border);margin:8px 0 12px;" />
                <div class="stack" style="gap:10px;">${d.html}</div>
              </div>
            </div>
          `).join('')}
        </div>
      `;

    return `
      <div class="stack">
        <div class="card" style="padding:14px 18px;">
          <strong>${escapeHtml(item.title)}</strong>
        </div>
        <div class="reading-split">
          <div>${docsHtml}</div>
          <div class="card stack" style="gap:18px;">
            ${item.questions.map((q, qi) => {
              const key = `${item.id}_q${qi}`;
              const chosen = ui.readingAnswers[key];
              const answered = chosen !== undefined;
              return `
                <div style="padding-bottom:14px;border-bottom:1px solid var(--border);">
                  <div class="row" style="justify-content:space-between;align-items:flex-start;">
                    <div style="font-weight:700;font-size:0.92rem;flex:1;">
                      ${part === 'part6' ? `Chỗ trống [${q.num}]` : `Câu ${qi + 1}. ${escapeHtml(q.q)}`}
                    </div>
                    <button class="btn btn-sm btn-ai" data-ai-rp67="${qi}">✨ Hỏi AI</button>
                  </div>
                  <div class="option-list">
                    ${q.options.map((opt, oi) => {
                      let cls = '';
                      if (answered) {
                        if (oi === q.answer) cls = 'correct';
                        else if (oi === chosen) cls = 'wrong';
                      }
                      return `
                        <button class="option-btn ${cls}" data-rp67="${key}" data-qi="${qi}" data-oi="${oi}" ${answered ? 'disabled' : ''}>
                          <span class="opt-letter">${'ABCD'[oi]}</span>
                          <span>${escapeHtml(opt)}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  ${answered ? `<div class="explanation-box"><strong>${chosen === q.answer ? '✅ Chính xác!' : '❌ Chưa đúng.'}</strong> ${escapeHtml(q.explain)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function bindReadingEvents(el, part) {
    if (part === 'part5') {
      el.querySelectorAll('[data-rp5]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.rp5;
          const oi = parseInt(btn.dataset.oi, 10);
          const item = DATA.reading.part5.find(x => x.id === id);
          ui.readingAnswers[id] = oi;
          if (oi === item.answer) addXP(15, 'Đúng Reading Part 5');
          else {
            recordMistake({
              id: `read_${id}`,
              module: `Reading Part 5 · ${item.tag}`,
              prompt: item.q,
              chosen: item.options[oi],
              correct: item.options[item.answer],
              explain: item.explain
            });
          }
          renderReading(el);
        });
      });
      el.querySelectorAll('[data-ai-rp5]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = DATA.reading.part5.find(x => x.id === btn.dataset.aiRp5);
          if (!item || !window.TOEIC_AI) return;
          window.TOEIC_AI.askAboutQuestion({
            title: `Reading Part 5 · ${item.tag}`,
            summary: `Câu hỏi: ${item.q}\nĐáp án: ${item.options.map((o, i) => `${'ABCD'[i]}. ${o}`).join(' | ')}`,
            raw: { correct: `${'ABCD'[item.answer]}. ${item.options[item.answer]}`, explain: item.explain }
          }, 'Giải thích chi tiết câu Reading Part 5 này và cách nhận diện nhanh.');
        });
      });
    } else {
      const item = DATA.reading[part][ui.readingIdx[part] || 0];
      el.querySelectorAll('[data-rp67]').forEach(btn => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.rp67;
          const qi = parseInt(btn.dataset.qi, 10);
          const oi = parseInt(btn.dataset.oi, 10);
          const q = item.questions[qi];
          ui.readingAnswers[key] = oi;
          if (oi === q.answer) addXP(20, `Đúng Reading ${part.toUpperCase()}`);
          else {
            recordMistake({
              id: `read_${key}`,
              module: `Reading ${part.toUpperCase()}`,
              prompt: part === 'part6' ? `${item.title} — Chỗ trống [${q.num}]` : q.q,
              chosen: q.options[oi],
              correct: q.options[q.answer],
              explain: q.explain
            });
          }
          renderReading(el);
        });
      });
      el.querySelectorAll('[data-ai-rp67]').forEach(btn => {
        btn.addEventListener('click', () => {
          const qi = parseInt(btn.dataset.aiRp67, 10);
          const q = item.questions[qi];
          if (!q || !window.TOEIC_AI) return;
          const docText = part === 'part6'
            ? item.bodyHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
            : item.docs.map(d => `${d.type}: ${d.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`).join('\n');
          window.TOEIC_AI.askAboutQuestion({
            title: `Reading ${part.toUpperCase()} · ${part === 'part6' ? `Chỗ trống [${q.num}]` : `Câu ${qi + 1}`}`,
            summary: `Văn bản:\n${docText}\n\nCâu hỏi: ${q.q || `Điền chỗ trống [${q.num}]`}\nĐáp án: ${q.options.map((o, i) => `${'ABCD'[i]}. ${o}`).join(' | ')}`,
            raw: { correct: `${'ABCD'[q.answer]}. ${q.options[q.answer]}`, explain: q.explain }
          }, 'Chỉ rõ dẫn chứng trong đoạn văn và giải thích vì sao chọn đáp án đúng cho câu này.');
        });
      });
    }
  }

  // ==================== VIEW 7: MOCK TESTS ====================
  function renderMock(el) {
    if (ui.activeMock) {
      renderActiveMock(el);
      return;
    }

    const filteredTests = DATA.mockTests.filter(t => {
      if (ui.mockFilter === 'ets') return t.category === 'ets';
      if (ui.mockFilter === 'milestone') return !t.category && !t.requires800;
      if (ui.mockFilter === '800') return !!t.requires800;
      return true;
    });

        const draftMock = state.activeMockDraft ? DATA.mockTests.find(t => t.id === state.activeMockDraft.testId) : null;
        const draftAnsCount = state.activeMockDraft ? Object.keys(state.activeMockDraft.answers || {}).length : 0;

    el.innerHTML = `
      <div class="stack">
        ${draftMock ? `
          <div class="card" style="background:linear-gradient(135deg, var(--warning-soft), var(--surface));border-color:rgba(217,119,6,0.45);padding:16px 20px;">
            <div class="row" style="justify-content:space-between;align-items:center;">
              <div>
                <span class="badge badge-amber">⏸ ĐANG LÀM DỞ</span>
                <strong style="margin-left:8px;">${escapeHtml(draftMock.title)}</strong>
                <span style="margin-left:8px;font-size:0.84rem;color:var(--text-muted);">(${draftAnsCount}/${draftMock.questions.length} câu đã chọn)</span>
              </div>
              <div class="row">
                <button class="btn btn-primary btn-sm" id="mockResumeDraftBtn">▶ Tiếp tục làm ngay</button>
                <button class="btn btn-secondary btn-sm" id="mockDiscardDraftBtn">Hủy</button>
              </div>
            </div>
          </div>
        ` : ''}
        <div class="row" style="justify-content:space-between;">
          <div class="tabs">
            <button class="tab-btn ${ui.mockFilter === 'all' ? 'active' : ''}" data-mfilter="all">Tất cả (${DATA.mockTests.length} đề)</button>
            <button class="tab-btn ${ui.mockFilter === 'ets' ? 'active' : ''}" data-mfilter="ets">🏛️ Đề Chuẩn ETS Thực chiến</button>
            <button class="tab-btn ${ui.mockFilter === 'milestone' ? 'active' : ''}" data-mfilter="milestone">🎯 Định vị &amp; Cán mốc 750</button>
            <button class="tab-btn ${ui.mockFilter === '800' ? 'active' : ''}" data-mfilter="800">🏆 Đỉnh cao 800+</button>
          </div>
          <span class="badge badge-blue">Đủ Part 1–7 · Chấm điểm chi tiết từng Part</span>
        </div>

        <div class="grid-3">
          ${filteredTests.map(t => {
            const locked = t.requires800 && !state.unlocked800;
            return `
              <div class="card stack" style="justify-content:space-between;${t.requires800 ? 'border-color:var(--mastery-from);' : t.category === 'ets' ? 'border-color:rgba(37,99,235,0.4);' : ''}">
                <div>
                  <div class="row" style="gap:6px;margin-bottom:4px;">
                    <span class="badge ${t.requires800 ? 'badge-purple' : t.category === 'ets' ? 'badge-green' : 'badge-blue'}">${locked ? '🔒 ' : ''}${escapeHtml(t.badge)}</span>
                  </div>
                  <h3 style="font-size:1.05rem;font-weight:800;margin-top:6px;">${escapeHtml(t.title)}</h3>
                  ${t.sourceTag ? `<div style="font-size:0.75rem;color:var(--primary);font-weight:600;margin-top:4px;">📌 ${escapeHtml(t.sourceTag)}</div>` : ''}
                  <p style="font-size:0.85rem;color:var(--text-muted);margin-top:6px;">${escapeHtml(t.description)}</p>
                </div>
                <div>
                  <div class="row" style="justify-content:space-between;font-size:0.8rem;color:var(--text-light);margin-bottom:12px;">
                    <span>📝 ${t.questions.length} câu (L + R)</span>
                    <span>⏱ ${Math.round(t.durationSec / 60)} phút</span>
                  </div>
                  ${locked
                    ? `<button class="btn btn-mastery" style="width:100%;" data-mock-unlock>🔒 Đạt 750 để mở khóa</button>`
                    : `<button class="btn ${t.requires800 ? 'btn-mastery' : 'btn-primary'}" style="width:100%;" data-start-mock="${t.id}">Bắt đầu làm bài →</button>`
                  }
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">📈 Lịch sử Thi thử & Biến động Điểm số</h3>
              <p class="card-desc">Điểm ước tính được quy đổi theo thang TOEIC 10–990 (Listening 495 + Reading 495)</p>
            </div>
          </div>
          ${state.mockHistory.length === 0 ? `
            <p style="color:var(--text-muted);font-size:0.88rem;">Bạn chưa hoàn thành bài thi thử nào. Hãy bắt đầu bằng <strong>Bài Thi Định Vị Đầu Vào</strong> để hệ thống đo chính xác điểm nền của bạn!</p>
          ` : `
            <table class="doc-data-table">
              <thead><tr><th>Ngày</th><th>Đề thi</th><th>Listening</th><th>Reading</th><th>Tổng điểm</th><th>Tỉ lệ đúng</th></tr></thead>
              <tbody>
                ${state.mockHistory.map(h => `
                  <tr>
                    <td class="mono">${escapeHtml(h.date)}</td>
                    <td><strong>${escapeHtml(h.title)}</strong></td>
                    <td class="mono">${h.listening}</td>
                    <td class="mono">${h.reading}</td>
                    <td class="mono"><strong style="color:${h.total >= 750 ? 'var(--success)' : 'var(--primary)'};">${h.total}</strong></td>
                    <td class="mono">${h.correctCount}/${h.totalCount}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    `;

    const resumeDraftBtn = document.getElementById('mockResumeDraftBtn');
    if (resumeDraftBtn) {
      resumeDraftBtn.addEventListener('click', () => {
        if (state.activeMockDraft) startMock(state.activeMockDraft.testId, state.activeMockDraft);
      });
    }
    const discardDraftBtn = document.getElementById('mockDiscardDraftBtn');
    if (discardDraftBtn) {
      discardDraftBtn.addEventListener('click', () => {
        state.activeMockDraft = null;
        saveState(true);
        renderMock(el);
      });
    }

    el.querySelectorAll('[data-mfilter]').forEach(b => {
      b.addEventListener('click', () => {
        ui.mockFilter = b.dataset.mfilter;
        saveState();
        renderMock(el);
      });
    });
    el.querySelectorAll('[data-start-mock]').forEach(b => {
      b.addEventListener('click', () => startMock(b.dataset.startMock));
    });
    el.querySelectorAll('[data-mock-unlock]').forEach(b => b.addEventListener('click', showGoalModal));
  }

  function startMock(testId, resumeDraft) {
    const test = DATA.mockTests.find(t => t.id === testId);
    if (!test) return;
    stopAudio();
    const initAnswers = resumeDraft ? { ...(resumeDraft.answers || {}) } : {};
    const initSec = resumeDraft && resumeDraft.remainingSec > 0 ? resumeDraft.remainingSec : test.durationSec;
    ui.activeMock = {
      test,
      answers: initAnswers,
      remainingSec: initSec,
      submitted: false,
      result: null,
      timerId: null
    };
    state.activeMockDraft = {
      testId: test.id,
      answers: { ...initAnswers },
      remainingSec: initSec
    };
    saveState();

    let tickCount = 0;
    ui.activeMock.timerId = setInterval(() => {
      if (!ui.activeMock || ui.activeMock.submitted) return;
      ui.activeMock.remainingSec--;
      tickCount++;
      const timerEl = document.getElementById('mockTimer');
      if (timerEl) {
        const m = String(Math.floor(Math.max(0, ui.activeMock.remainingSec) / 60)).padStart(2, '0');
        const s = String(Math.max(0, ui.activeMock.remainingSec) % 60).padStart(2, '0');
        timerEl.textContent = `${m}:${s}`;
      }
      if (tickCount % 5 === 0) {
        state.activeMockDraft = {
          testId: test.id,
          answers: { ...ui.activeMock.answers },
          remainingSec: ui.activeMock.remainingSec
        };
        saveState();
      }
      if (ui.activeMock.remainingSec <= 0) {
        submitMock();
      }
    }, 1000);
    renderView();
  }

  function submitMock() {
    if (!ui.activeMock || ui.activeMock.submitted) return;
    stopAudio();
    clearInterval(ui.activeMock.timerId);
    const { test, answers } = ui.activeMock;

    let lTotal = 0, lCorrect = 0, rTotal = 0, rCorrect = 0;
    const partMap = {};
    test.questions.forEach(q => {
      const ok = answers[q.id] === q.answer;
      const basePart = (q.part.match(/Part\s*\d/i) || [q.part])[0];
      if (!partMap[basePart]) partMap[basePart] = { correct: 0, total: 0 };
      partMap[basePart].total++;
      if (ok) partMap[basePart].correct++;

      if (q.section === 'L') { lTotal++; if (ok) lCorrect++; }
      else { rTotal++; if (ok) rCorrect++; }
      if (!ok) {
        recordMistake({
          id: `mock_${q.id}`,
          module: `${test.title} (${q.part})`,
          prompt: q.prompt,
          chosen: answers[q.id] !== undefined ? (q.audioOptions ? q.audioOptions[answers[q.id]] : q.options[answers[q.id]]) : '(Bỏ trống)',
          correct: q.audioOptions ? q.audioOptions[q.answer] : q.options[q.answer],
          explain: q.explain
        });
      }
    });

    const maxHalf = Math.round(test.maxScale / 2);
    const lScore = Math.min(495, Math.max(55, Math.round((55 + (lCorrect / Math.max(1, lTotal)) * (maxHalf - 55)) / 5) * 5));
    const rScore = Math.min(495, Math.max(50, Math.round((50 + (rCorrect / Math.max(1, rTotal)) * (maxHalf - 50)) / 5) * 5));
    const total = lScore + rScore;

    ui.activeMock.submitted = true;
    state.activeMockDraft = null;
    ui.activeMock.result = {
      lScore, rScore, total,
      correctCount: lCorrect + rCorrect,
      totalCount: test.questions.length,
      lCorrect, lTotal, rCorrect, rTotal,
      partStats: Object.entries(partMap).sort((a, b) => a[0].localeCompare(b[0]))
    };

    state.currentScore = {
      ...state.currentScore,
      total,
      listening: lScore,
      reading: rScore
    };
    state.mockHistory.unshift({
      testId: test.id,
      title: test.title,
      total,
      listening: lScore,
      reading: rScore,
      correctCount: lCorrect + rCorrect,
      totalCount: test.questions.length,
      date: todayStr()
    });
    addXP(60, `Hoàn thành ${test.title}`);

    if (total >= 750 && !state.unlocked800) {
      unlock800Mode(`Xuất sắc! Bạn vừa đạt ${total} điểm TOEIC quy đổi ở bài "${test.title}". Hệ thống đã tự động nâng giới hạn mục tiêu của bạn lên 800+ TOEIC!`);
    }

    renderView();
  }

  function renderActiveMock(el) {
    const m = ui.activeMock;
    const { test, answers, submitted, result } = m;
    const mins = String(Math.floor(Math.max(0, m.remainingSec) / 60)).padStart(2, '0');
    const secs = String(Math.max(0, m.remainingSec) % 60).padStart(2, '0');
    const answeredCount = Object.keys(answers).length;

    el.innerHTML = `
      <div class="stack">
        <!-- Sticky Exam Bar -->
        <div class="card" style="position:sticky;top:72px;z-index:20;padding:14px 18px;">
          <div class="row" style="justify-content:space-between;">
            <div>
              <strong>${escapeHtml(test.title)}</strong>
              <div style="font-size:0.8rem;color:var(--text-muted);">Đã chọn: ${answeredCount}/${test.questions.length} câu</div>
            </div>
            <div class="row">
              ${!submitted ? `<span class="badge badge-amber mono" style="font-size:0.95rem;padding:6px 12px;">⏱ <span id="mockTimer">${mins}:${secs}</span></span>` : ''}
              ${!submitted
                ? `<button class="btn btn-success btn-sm" id="submitMockBtn">Nộp bài & Chấm điểm</button>
                   <button class="btn btn-secondary btn-sm" id="pauseMockBtn">⏸ Lưu & Tạm dừng</button>`
                : `<button class="btn btn-primary btn-sm" id="exitMockBtn">← Quay lại danh sách Đề</button>`}
              ${!submitted ? `<button class="btn btn-secondary btn-sm" id="cancelMockBtn">Hủy bài</button>` : ''}
            </div>
          </div>
        </div>

        ${submitted ? `
          <div class="hero-banner">
            <div>
              <div class="hero-eyebrow">${result.total >= 800 ? '🏆 ĐẲNG CẤP 800+ TOEIC!' : result.total >= 750 ? '🎉 ĐÃ CHẠM MỐC 750 TOEIC!' : '📊 KẾT QUẢ BÀI THI THỬ'}</div>
              <h2 class="hero-title">Tổng điểm ước tính: ${result.total} / 990 TOEIC</h2>
              <p class="hero-desc">
                ${result.total >= 800
                  ? 'Phong độ tuyệt vời! Bạn đã sẵn sàng chinh phục mốc 800–850+ ngoài phòng thi thật.'
                  : result.total >= 750
                    ? 'Chúc mừng bạn đã vượt mục tiêu 750! Hãy tiến thẳng lên Giai đoạn 3 để đẩy giới hạn lên 800+.'
                    : result.total >= 550
                      ? 'Nền tảng đã khá vững! Tập trung luyện Part 3–4 Paraphrasing và Part 7 Đoạn đôi ở Giai đoạn 2 để lên 750.'
                      : result.total >= 350
                        ? 'Bạn đã qua giai đoạn mất gốc! Hãy tập trung Giai đoạn 1 (Part 1, 2, 5, 6 & 600 từ cốt lõi).'
                        : 'Đúng xuất phát điểm 2.0–3.0 IELTS — Đừng lo! Hãy bắt đầu từ Giai đoạn 0 (Nghe 0.8x, Từ loại & 6 thì cốt lõi), điểm sẽ tăng rất nhanh trong 6 tuần đầu!'}
              </p>
            </div>
            <div class="score-gauge-box">
              <div class="score-big">${result.correctCount}/${result.totalCount}</div>
              <div class="score-sub">Số câu trả lời đúng</div>
              <div class="score-split">
                <div><div style="opacity:0.8;font-size:0.74rem;">Listening (${result.lCorrect}/${result.lTotal})</div><strong class="mono">${result.lScore}</strong></div>
                <div><div style="opacity:0.8;font-size:0.74rem;">Reading (${result.rCorrect}/${result.rTotal})</div><strong class="mono">${result.rScore}</strong></div>
              </div>
            </div>
          </div>

          ${result.partStats && result.partStats.length ? `
            <div class="card">
              <strong style="font-size:0.94rem;">🔎 Phân tích độ chính xác theo từng Part</strong>
              <div class="analyzer-metrics" style="margin-top:12px;">
                ${result.partStats.map(([pName, st]) => {
                  const pct = Math.round((st.correct / st.total) * 100);
                  return `
                    <div class="metric-box">
                      <strong style="color:${pct >= 75 ? 'var(--success)' : pct >= 50 ? 'var(--warning)' : 'var(--danger)'};">${st.correct}/${st.total} (${pct}%)</strong>
                      <span>${escapeHtml(pName)}</span>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}
        ` : ''}

        <!-- Questions -->
        ${test.questions.map((q, idx) => {
          const chosen = answers[q.id];
          return `
            <div class="card">
              <div class="row" style="justify-content:space-between;margin-bottom:10px;">
                <span class="badge ${q.section === 'L' ? 'badge-blue' : 'badge-green'}">
                  ${q.section === 'L' ? '🎧 Listening' : '📖 Reading'} · ${escapeHtml(q.part)}
                </span>
                <span class="mono" style="font-size:0.8rem;color:var(--text-light);">Câu ${idx + 1}/${test.questions.length}</span>
              </div>

              ${(q.audio || q.audioOptions) ? `
                <div class="row" style="margin-bottom:12px;padding:10px 12px;background:var(--surface-2);border-radius:10px;border:1px solid var(--border);">
                  <button class="btn btn-primary btn-sm" data-mock-play="${q.id}">▶ Nghe Audio Câu ${idx + 1} (${state.audioRate}x)</button>
                  <button class="btn btn-secondary btn-sm" data-mock-stop>⏹ Dừng</button>
                </div>
              ` : ''}

              ${q.svg ? `<div class="part1-scene" style="margin-bottom:12px;">${q.svg}</div>` : ''}
              ${q.graphicHtml ? `<div class="doc-paper" style="margin-bottom:12px;"><div class="doc-paper-head">📊 Bảng thông tin đi kèm (Graphic Question)</div><div class="doc-paper-body">${q.graphicHtml}</div></div>` : ''}
              ${q.passage ? `<div class="doc-paper" style="margin-bottom:12px;"><div class="doc-paper-body">${q.passage}</div></div>` : ''}

              <div style="font-weight:700;font-size:0.96rem;">${escapeHtml(q.prompt)}</div>

              <div class="option-list">
                ${q.options.map((opt, oi) => {
                  let cls = '';
                  if (submitted) {
                    if (oi === q.answer) cls = 'correct';
                    else if (oi === chosen) cls = 'wrong';
                  } else if (oi === chosen) {
                    cls = 'selected';
                  }
                  const labelText = (q.audioOptions && submitted) ? q.audioOptions[oi] : opt;
                  return `
                    <button class="option-btn ${cls}" data-mans="${q.id}" data-oi="${oi}" ${submitted ? 'disabled' : ''}>
                      <span class="opt-letter">${'ABCD'[oi]}</span>
                      <span>${escapeHtml(labelText)}</span>
                    </button>
                  `;
                }).join('')}
              </div>

              ${submitted ? `
                <div class="explanation-box">
                  ${q.audio ? `<div style="margin-bottom:6px;color:var(--text-muted);"><strong>Transcript:</strong> ${escapeHtml(q.audio)}</div>` : ''}
                  <div class="row" style="justify-content:space-between;align-items:flex-start;">
                    <div style="flex:1;"><strong>${chosen === q.answer ? '✅ Chính xác!' : '❌ Chưa đúng.'}</strong> ${escapeHtml(q.explain)}</div>
                    <button class="btn btn-sm btn-ai" data-ai-mock="${q.id}">✨ Hỏi AI</button>
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    const submitBtn = document.getElementById('submitMockBtn');
    if (submitBtn) submitBtn.addEventListener('click', submitMock);
    const pauseBtn = document.getElementById('pauseMockBtn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        stopAudio();
        clearInterval(ui.activeMock.timerId);
        state.activeMockDraft = {
          testId: ui.activeMock.test.id,
          answers: { ...ui.activeMock.answers },
          remainingSec: ui.activeMock.remainingSec
        };
        ui.activeMock = null;
        saveState(true);
        toast('💾 Đã lưu bài thi đang làm dở! Bạn có thể quay lại làm tiếp bất cứ lúc nào.', 'success');
        renderMock(el);
      });
    }
    const cancelBtn = document.getElementById('cancelMockBtn');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        stopAudio();
        clearInterval(ui.activeMock.timerId);
        state.activeMockDraft = null;
        ui.activeMock = null;
        saveState(true);
        renderMock(el);
      });
    }
    const exitBtn = document.getElementById('exitMockBtn');
    if (exitBtn) {
      exitBtn.addEventListener('click', () => {
        ui.activeMock = null;
        renderMock(el);
      });
    }

    el.querySelectorAll('[data-mans]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (ui.activeMock.submitted) return;
        ui.activeMock.answers[btn.dataset.mans] = parseInt(btn.dataset.oi, 10);
        state.activeMockDraft = {
          testId: ui.activeMock.test.id,
          answers: { ...ui.activeMock.answers },
          remainingSec: ui.activeMock.remainingSec
        };
        saveState();
        renderActiveMock(el);
      });
    });

    el.querySelectorAll('[data-mock-play]').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = test.questions.find(x => x.id === btn.dataset.mockPlay);
        if (!q) return;
        const seq = [];
        if (q.audio) seq.push({ text: q.audio, speaker: 'M', pauseMs: 750 });
        if (q.audioOptions) {
          q.audioOptions.forEach(o => seq.push({ text: o, speaker: q.audio ? 'W' : 'M', pauseMs: 650 }));
        }
        if (seq.length) speakSequence(seq);
      });
    });

    el.querySelectorAll('[data-mock-stop]').forEach(btn => btn.addEventListener('click', stopAudio));
    el.querySelectorAll('[data-ai-mock]').forEach(btn => {
      btn.addEventListener('click', () => {
        const q = test.questions.find(x => x.id === btn.dataset.aiMock);
        if (!q || !window.TOEIC_AI) return;
        window.TOEIC_AI.askAboutQuestion({
          title: `Thi thử · ${q.part}`,
          summary: `${q.audio ? `Audio: ${q.audio}\n` : ''}${q.passage ? `Passage: ${q.passage.replace(/<[^>]+>/g, ' ')}\n` : ''}Câu hỏi: ${q.prompt}\nĐáp án: ${(q.audioOptions || q.options).join(' | ')}`,
          raw: { correct: (q.audioOptions || q.options)[q.answer], explain: q.explain }
        }, 'Giải thích sâu câu thi thử này và cách tránh sai lần sau.');
      });
    });
  }

  // ==================== VIEW 8: MISTAKES & BACKUP ====================
  function renderMistakes(el) {
    el.innerHTML = `
      <div class="stack">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">📝 Sổ tay lỗi sai tự động (${state.mistakes.length} câu)</h3>
              <p class="card-desc">Mọi câu bạn làm sai ở Từ vựng, Ngữ pháp, Nghe, Đọc và Thi thử đều tự động lưu tại đây. Hiểu rõ rồi hãy bấm "Đã nắm vững".</p>
            </div>
            ${state.mistakes.length ? `<button class="btn btn-sm btn-secondary" id="clearAllMistakesBtn">Xóa tất cả</button>` : ''}
          </div>
          ${state.mistakes.length === 0 ? `
            <div style="text-align:center;padding:28px;color:var(--text-muted);">
              <div style="font-size:2.2rem;">✨</div>
              <p style="margin-top:6px;">Sổ tay đang sạch bóng! Khi luyện tập có câu làm sai, hệ thống sẽ tự ghi lại tại đây.</p>
            </div>
          ` : `
            <div class="stack" style="gap:12px;">
              ${state.mistakes.map(m => `
                <div class="card" style="background:var(--surface-2);padding:16px;">
                  <div class="row" style="justify-content:space-between;margin-bottom:6px;">
                    <span class="badge badge-red">${escapeHtml(m.module)}</span>
                    <div class="row" style="gap:6px;">
                      <button class="btn btn-sm btn-ai" data-ai-mistake="${escapeHtml(m.id)}">✨ Hỏi AI lỗi này</button>
                      <button class="btn btn-sm btn-success" data-resolve-mistake="${escapeHtml(m.id)}">✓ Đã nắm vững (+5 XP)</button>
                    </div>
                  </div>
                  <div style="font-weight:700;font-size:0.94rem;margin-bottom:8px;">${escapeHtml(m.prompt)}</div>
                  <div class="row" style="font-size:0.84rem;gap:16px;margin-bottom:8px;">
                    <span style="color:var(--danger);">❌ Bạn chọn: <strong>${escapeHtml(m.chosen)}</strong></span>
                    <span style="color:var(--success);">✅ Đáp án đúng: <strong>${escapeHtml(m.correct)}</strong></span>
                  </div>
                  <div style="font-size:0.85rem;color:var(--text-muted);"><strong>Giải thích:</strong> ${escapeHtml(m.explain)}</div>
                </div>
              `).join('')}
            </div>
          `}
        </div>

        <!-- Backup & Restore -->
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">💾 Sao lưu & Khôi phục tiến độ học</h3>
              <p class="card-desc">Dữ liệu được lưu tự động trên trình duyệt. Bạn có thể tải file sao lưu JSON để chuyển sang máy khác.</p>
            </div>
          </div>
          <div class="row">
            <button class="btn btn-primary btn-sm" id="exportDataBtn">⬇ Tải file sao lưu (.json)</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              ⬆ Khôi phục từ file (.json)
              <input type="file" id="importDataInput" accept=".json" style="display:none;" />
            </label>
            <button class="btn btn-danger btn-sm" id="resetAllBtn">🗑 Đặt lại toàn bộ tiến độ</button>
          </div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-resolve-mistake]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.resolveMistake;
        state.mistakes = state.mistakes.filter(m => m.id !== id);
        addXP(5, 'Đã sửa xong 1 lỗi sai!');
        renderMistakes(el);
      });
    });

    el.querySelectorAll('[data-ai-mistake]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = state.mistakes.find(x => x.id === btn.dataset.aiMistake);
        if (!m || !window.TOEIC_AI) return;
        window.TOEIC_AI.askAboutQuestion({
          title: `Sổ tay lỗi sai · ${m.module}`,
          summary: `Câu hỏi: ${m.prompt}\nHọc viên đã chọn sai: ${m.chosen}\nĐáp án đúng: ${m.correct}`,
          raw: { correct: m.correct, explain: m.explain }
        }, 'Tôi đã làm sai câu này. Hãy giải thích vì sao đáp án tôi chọn bị sai, mẹo nhớ lâu và cho tôi 1 câu tương tự để test lại!');
      });
    });

    const clearBtn = document.getElementById('clearAllMistakesBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.mistakes = [];
        saveState();
        renderMistakes(el);
      });
    }

    document.getElementById('exportDataBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `toeic-ascend-backup-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast('Đã tải xuống file sao lưu tiến độ!', 'success');
    });

    document.getElementById('importDataInput').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = { ...defaultState(), ...parsed };
          saveState();
          toast('Khôi phục dữ liệu thành công!', 'success');
          renderView();
        } catch {
          toast('File JSON không hợp lệ.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetAllBtn').addEventListener('click', () => {
      if (confirm('Bạn có chắc muốn xóa toàn bộ tiến độ học và bắt đầu lại từ đầu không?')) {
        if (ui.activeMock) clearInterval(ui.activeMock.timerId);
        ui.activeMock = null;
        state = defaultState();
        hydrateUiFromState();
        saveState(true);
        toast('Đã đặt lại tiến độ học.');
        navigate('dashboard');
      }
    });
  }

  // ==================== MOBILE SIDEBAR & BOOT ====================
  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('show');
  }

  function init() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {};
    }

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.view));
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebarOverlay').classList.add('show');
    });

    document.getElementById('sidebarOverlay').addEventListener('click', closeMobileSidebar);
    document.getElementById('goalUpgradeBtn').addEventListener('click', showGoalModal);
    document.getElementById('sidebarGoalCard').addEventListener('click', showGoalModal);
    document.getElementById('sidebarGoalCard').style.cursor = 'pointer';
    document.getElementById('audioSettingsBtn').addEventListener('click', showAudioModal);
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
    });

    document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
    document.getElementById('modalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'modalBackdrop') closeModal();
    });

    const aiTopBtn = document.getElementById('aiTopbarBtn');
    if (aiTopBtn) {
      aiTopBtn.addEventListener('click', () => {
        if (window.TOEIC_AI) window.TOEIC_AI.openDrawer();
      });
    }

    window.TOEIC_APP_STATE = () => state;
    window.TOEIC_OPEN_MODAL = openModal;
    window.TOEIC_CLOSE_MODAL = closeModal;
    window.TOEIC_TOAST = toast;

    hydrateUiFromState();
    navigate(ui.view, true);

    // Sync with disk progress.json on local server (enables PC <-> Phone sync & survives browser cache clear)
    if (location.protocol !== 'file:') {
      fetch('/api/progress', { cache: 'no-store' })
        .then(r => (r.ok ? r.json() : null))
        .then(res => {
          if (res && res.exists && res.data && (res.data.updatedAt || 0) > (state.updatedAt || 0)) {
            state = mergeLoadedState(res.data);
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
            hydrateUiFromState();
            navigate(ui.view, true);
            setSaveStatus('💾 Đã đồng bộ tiến trình từ máy');
            toast('💾 Đã khôi phục tiến trình học tập của bạn!', 'success');
          } else if (state.updatedAt > 0) {
            pushProgressToServer(true);
          }
        })
        .catch(() => {});
    }

    window.addEventListener('beforeunload', () => {
      if (ui.activeMock && !ui.activeMock.submitted) {
        state.activeMockDraft = {
          testId: ui.activeMock.test.id,
          answers: { ...ui.activeMock.answers },
          remainingSec: ui.activeMock.remainingSec
        };
      }
      snapshotUiToState();
      state.updatedAt = Date.now();
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
      if (location.protocol !== 'file:' && navigator.sendBeacon) {
        try {
          navigator.sendBeacon('/api/progress', new Blob([JSON.stringify(state)], { type: 'application/json' }));
        } catch {}
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
