(function () {
  'use strict';

  const swState = {
    spTab: 'readAloud', // readAloud | describePicture | respondQuestions | infoTable | opinion
    spIdx: { readAloud: 0, describePicture: 0, respondQuestions: 0, infoTable: 0, opinion: 0 },
    spSubQIdx: 0,
    timerPhase: 'idle', // idle | prep | speak | done
    timerSec: 0,
    timerId: null,
    isRecording: false,
    mediaRecorder: null,
    audioChunks: [],
    recordedUrl: null,
    recognition: null,
    transcript: '',
    showModel: {},
    rubricChecks: {},

    wrTab: 'pictureSentences', // pictureSentences | emails | essays
    wrIdx: { pictureSentences: 0, emails: 0, essays: 0 },
    wrTimerSec: 0,
    wrTimerRunning: false,
    wrTimerId: null,
    wrFeedback: {},
    wrShowModel: {}
  };

  function playBeep(freq = 880, durationMs = 180) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => {
        osc.stop();
        ctx.close();
      }, durationMs);
    } catch {
      // AudioContext optional
    }
  }

  function stopSpeakingSession() {
    clearInterval(swState.timerId);
    swState.timerId = null;
    swState.timerPhase = 'idle';
    if (swState.recognition) {
      try { swState.recognition.stop(); } catch {}
      swState.recognition = null;
    }
    if (swState.mediaRecorder && swState.mediaRecorder.state !== 'inactive') {
      try { swState.mediaRecorder.stop(); } catch {}
    }
    swState.isRecording = false;
  }

  function stopWritingTimer() {
    clearInterval(swState.wrTimerId);
    swState.wrTimerId = null;
    swState.wrTimerRunning = false;
  }

  function cleanup() {
    stopSpeakingSession();
    stopWritingTimer();
  }

  function startRecordingAndSTT(onUpdate) {
    swState.transcript = '';
    swState.isRecording = true;

    // 1. SpeechRecognition (Chrome / Edge live STT)
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      try {
        const rec = new SR();
        rec.lang = 'en-US';
        rec.continuous = true;
        rec.interimResults = true;
        let finalStr = '';
        rec.onresult = event => {
          let interim = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const txt = event.results[i][0].transcript;
            if (event.results[i].isFinal) finalStr += txt + ' ';
            else interim += txt;
          }
          swState.transcript = (finalStr + interim).trim();
          onUpdate();
        };
        rec.onerror = () => {};
        rec.start();
        swState.recognition = rec;
      } catch {
        swState.recognition = null;
      }
    }

    // 2. MediaRecorder (Microphone playback)
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
        swState.audioChunks = [];
        const mr = new MediaRecorder(stream);
        mr.ondataavailable = e => { if (e.data.size > 0) swState.audioChunks.push(e.data); };
        mr.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          if (swState.audioChunks.length) {
            if (swState.recordedUrl) URL.revokeObjectURL(swState.recordedUrl);
            const blob = new Blob(swState.audioChunks, { type: 'audio/webm' });
            swState.recordedUrl = URL.createObjectURL(blob);
            onUpdate();
          }
        };
        mr.start();
        swState.mediaRecorder = mr;
      }).catch(() => {
        // User denied mic or headless browser — still allow timer & manual mode cleanly
      });
    }
  }

  function stopRecordingOnly(onUpdate) {
    swState.isRecording = false;
    if (swState.recognition) {
      try { swState.recognition.stop(); } catch {}
      swState.recognition = null;
    }
    if (swState.mediaRecorder && swState.mediaRecorder.state !== 'inactive') {
      try { swState.mediaRecorder.stop(); } catch {}
    }
    onUpdate();
  }

  function normalizeWords(str) {
    return (str || '').toLowerCase().replace(/[^a-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean);
  }

  function compareReadAloud(targetText, spokenText, escapeHtml) {
    const spokenSet = new Set(normalizeWords(spokenText));
    const tokens = targetText.split(/(\s+)/);
    let totalWords = 0;
    let hitWords = 0;
    const html = tokens.map(tok => {
      const clean = tok.toLowerCase().replace(/[^a-z0-9']/g, '');
      if (!clean) return escapeHtml(tok);
      totalWords++;
      if (spokenSet.has(clean)) {
        hitWords++;
        return `<span class="word-hit">${escapeHtml(tok)}</span>`;
      }
      return `<span class="word-miss">${escapeHtml(tok)}</span>`;
    }).join('');
    const pct = totalWords ? Math.round((hitWords / totalWords) * 100) : 0;
    return { html, pct, hitWords, totalWords };
  }

  // ==================== SPEAKING LAB RENDER ====================
  function renderSpeaking(container, ctx) {
    const { state, DATA, escapeHtml, toast, addXP, saveState, speakSingle, stopAudio, showGoalModal } = ctx;
    if (state.session) {
      if (state.session.spTab && DATA.speaking[state.session.spTab]) swState.spTab = state.session.spTab;
      if (state.session.spIdx) swState.spIdx = { ...swState.spIdx, ...state.session.spIdx };
    }
    if (state.speakingRubrics) swState.rubricChecks = state.speakingRubrics;
    const tab = swState.spTab;
    const items = DATA.speaking[tab];
    const idx = swState.spIdx[tab] || 0;
    const item = items[idx];
    const locked = item.tier === 'phase3' && !state.unlocked800;

    // Determine active prep/speak durations
    let prepSec = item.prepSec || 45;
    let speakSec = item.speakSec || 45;
    let activeSubQ = null;
    if (tab === 'respondQuestions' || tab === 'infoTable') {
      if (swState.spSubQIdx >= item.questions.length) swState.spSubQIdx = 0;
      activeSubQ = item.questions[swState.spSubQIdx];
      prepSec = activeSubQ.prepSec;
      speakSec = activeSubQ.speakSec;
    }

    const rubricKey = `${item.id}_${swState.spSubQIdx}`;
    const rubric = swState.rubricChecks[rubricKey] || { pron: false, flu: false, content: false, time: false };
    const modelOpen = !!swState.showModel[item.id];

    const timerLabel = swState.timerPhase === 'prep'
      ? `⏳ Chuẩn bị: ${swState.timerSec}s`
      : swState.timerPhase === 'speak'
        ? `<span class="rec-dot"></span> 🎙️ Đang nói: ${swState.timerSec}s`
        : swState.timerPhase === 'done'
          ? '✅ Hết giờ nói!'
          : `⏱ Chuẩn bị ${prepSec}s · Nói ${speakSec}s`;

    const timerCls = swState.timerPhase === 'prep' ? 'prep' : swState.timerPhase === 'speak' ? 'speak' : '';

    const raCompare = (tab === 'readAloud' && swState.transcript)
      ? compareReadAloud(item.text, swState.transcript, escapeHtml)
      : null;

    container.innerHTML = `
      <div class="stack">
        <!-- Header & Sub-tabs -->
        <div class="row" style="justify-content:space-between;">
          <div class="tabs">
            ${[
              { id: 'readAloud', label: 'Q1–2 · Read Aloud' },
              { id: 'describePicture', label: 'Q3–4 · Tả tranh' },
              { id: 'respondQuestions', label: 'Q5–7 · Hỏi đáp' },
              { id: 'infoTable', label: 'Q8–10 · Bảng biểu' },
              { id: 'opinion', label: 'Q11 · Quan điểm' }
            ].map(t => `<button class="tab-btn ${tab === t.id ? 'active' : ''}" data-sptab="${t.id}">${t.label}</button>`).join('')}
          </div>
          <div class="row">
            <span class="badge badge-blue mono">Speaking hiện tại: ${state.currentScore.speaking || 40}/200</span>
            ${items.map((it, i) => `
              <button class="btn btn-sm ${i === idx ? 'btn-primary' : 'btn-secondary'}" data-spidx="${i}">
                ${it.tier === 'phase3' && !state.unlocked800 ? '🔒 ' : ''}Đề ${i + 1} ${it.tier === 'phase3' ? '(800+)' : ''}
              </button>
            `).join('')}
          </div>
        </div>

        ${locked ? `
          <div class="card" style="text-align:center;padding:42px 24px;">
            <div style="font-size:2.4rem;">🔒</div>
            <h3 style="margin-top:8px;">${escapeHtml(item.title)}</h3>
            <p style="color:var(--text-muted);max-width:500px;margin:8px auto 16px;font-size:0.9rem;">
              Đề luyện Speaking nâng cao chuẩn Level 7 (165–180/200) đi kèm lộ trình 800+. Cán mốc 750 để mở khóa!
            </p>
            <button class="btn btn-mastery" id="spUnlockBtn">Xem điều kiện mở khóa 800+</button>
          </div>
        ` : `
          <!-- Prompt Card -->
          <div class="card stack">
            <div class="row" style="justify-content:space-between;">
              <div>
                <span class="badge ${item.tier === 'phase3' ? 'badge-purple' : 'badge-blue'}">${escapeHtml(item.title)}</span>
              </div>
              <button class="btn btn-sm btn-secondary" id="spListenSamplePromptBtn">
                🔊 ${tab === 'readAloud' ? 'Nghe đọc mẫu (Shadowing)' : tab === 'respondQuestions' || tab === 'infoTable' ? 'Nghe câu hỏi (Audio)' : 'Nghe bài mẫu Band 140'}
              </button>
            </div>

            ${tab === 'readAloud' ? `
              <div class="doc-paper">
                <div class="doc-paper-head">
                  <span>📢 Đoạn văn cần đọc to (45s chuẩn bị · 45s đọc)</span>
                  ${raCompare ? `<span class="badge ${raCompare.pct >= 80 ? 'badge-green' : 'badge-amber'} mono">Độ khớp từ: ${raCompare.pct}% (${raCompare.hitWords}/${raCompare.totalWords})</span>` : ''}
                </div>
                <div class="doc-paper-body" style="font-size:1.05rem;line-height:1.8;">
                  ${raCompare ? raCompare.html : escapeHtml(item.text)}
                </div>
              </div>
              <div class="trap-box" style="margin:0;">
                <strong>🎯 Mẹo phát âm & Ngữ điệu ăn điểm:</strong>
                <ul style="margin:6px 0 0 18px;">
                  ${item.phoneticTips.map(t => `<li>${escapeHtml(t)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            ${tab === 'describePicture' ? `
              <div class="grid-2" style="align-items:center;">
                <div class="part1-scene">${item.svg}</div>
                <div class="stack" style="gap:10px;">
                  <div>
                    <strong style="font-size:0.88rem;">🔑 Cụm từ khóa gợi ý:</strong>
                    <div class="row" style="margin-top:6px;">
                      ${item.keywords.map(k => `<span class="badge badge-blue">${escapeHtml(k)}</span>`).join('')}
                    </div>
                  </div>
                  <div class="formula-box" style="margin:0;">
                    <strong style="font-size:0.86rem;">Khung nói 4 bước trong 30 giây:</strong>
                    <ul style="margin:6px 0 0 18px;font-size:0.83rem;line-height:1.65;">
                      ${item.outline.map(o => `<li>${escapeHtml(o)}</li>`).join('')}
                    </ul>
                  </div>
                </div>
              </div>
            ` : ''}

            ${tab === 'respondQuestions' ? `
              <div class="formula-box" style="margin:0;">
                <strong>Tình huống:</strong> ${escapeHtml(item.context)}
              </div>
              <div class="row">
                ${item.questions.map((q, qi) => `
                  <button class="btn btn-sm ${qi === swState.spSubQIdx ? 'btn-primary' : 'btn-secondary'}" data-spsubq="${qi}">
                    ${escapeHtml(q.num)} (${q.speakSec}s)
                  </button>
                `).join('')}
              </div>
              <div class="doc-paper">
                <div class="doc-paper-head"><span>❓ Câu hỏi ${escapeHtml(activeSubQ.num)} (Chuẩn bị ${activeSubQ.prepSec}s · Nói ${activeSubQ.speakSec}s)</span></div>
                <div class="doc-paper-body" style="font-size:1.04rem;font-weight:700;">${escapeHtml(activeSubQ.q)}</div>
              </div>
            ` : ''}

            ${tab === 'infoTable' ? `
              <div class="doc-paper">
                <div class="doc-paper-head"><span>📋 ${escapeHtml(item.tableTitle)}</span><span class="badge badge-gray">45s đọc bảng</span></div>
                <div class="doc-paper-body">${item.tableHtml}</div>
              </div>
              <div class="row">
                ${item.questions.map((q, qi) => `
                  <button class="btn btn-sm ${qi === swState.spSubQIdx ? 'btn-primary' : 'btn-secondary'}" data-spsubq="${qi}">
                    ${escapeHtml(q.num)} (${q.speakSec}s)
                  </button>
                `).join('')}
              </div>
              <div class="doc-paper">
                <div class="doc-paper-head"><span>📞 Câu hỏi qua điện thoại · ${escapeHtml(activeSubQ.num)}</span></div>
                <div class="doc-paper-body">
                  <div style="font-weight:700;font-size:0.98rem;">"${escapeHtml(activeSubQ.q)}"</div>
                  <div style="margin-top:8px;font-size:0.84rem;color:var(--primary);"><strong>💡 Chiến thuật:</strong> ${escapeHtml(activeSubQ.tip)}</div>
                </div>
              </div>
            ` : ''}

            ${tab === 'opinion' ? `
              <div class="doc-paper">
                <div class="doc-paper-head"><span>💬 Đề bài Q11 · Express an Opinion (45s chuẩn bị · 60s nói)</span></div>
                <div class="doc-paper-body" style="font-size:1.02rem;font-weight:700;">${escapeHtml(item.prompt)}</div>
              </div>
              <div class="formula-box" style="margin:0;">
                <strong>📐 Dàn ý khung P-R-E-P (Nói trọn vẹn 60 giây):</strong>
                <ul style="margin:6px 0 0 18px;font-size:0.85rem;line-height:1.7;">
                  ${item.prepOutline.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            <!-- ETS Speaking Studio Controls -->
            <div class="speaking-studio">
              <div class="studio-timer-bar">
                <div>
                  <div style="font-weight:700;font-size:0.96rem;">🎙️ Phòng thu Luyện Nói Chuẩn ETS</div>
                  <div style="font-size:0.78rem;color:#94a3b8;">Tự động đếm ngược Chuẩn bị → Bíp → Bắt đầu ghi âm & chuyển giọng nói thành chữ</div>
                </div>
                <div class="ets-timer-badge ${timerCls}" id="spTimerBadge">${timerLabel}</div>
              </div>

              <div class="row">
                <button class="btn btn-primary btn-sm" id="spStartFullBtn">⏱ Bắt đầu chuẩn ETS (Chuẩn bị → Nói)</button>
                <button class="btn btn-danger btn-sm" id="spSpeakNowBtn">🎙️ Ghi âm & Nói ngay</button>
                <button class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;" id="spStopBtn">⏹ Dừng</button>
                <button class="btn btn-sm" style="background:rgba(255,255,255,0.14);color:#fff;" id="spToggleModelBtn">
                  ${modelOpen ? '🙈 Ẩn bài mẫu' : '✨ Xem bài mẫu Band 140 & 170+'}
                </button>
                <button class="btn btn-ai btn-sm" id="spAskAiBtn">✨ AI chữa bài nói</button>
              </div>

              <div class="stt-box" id="spTranscriptBox">
                ${swState.transcript
                  ? `<strong>🗣️ Hệ thống nghe thấy bạn nói (${normalizeWords(swState.transcript).length} từ):</strong><br/>${escapeHtml(swState.transcript)}`
                  : '<span style="color:#94a3b8;">Bấm "Ghi âm & Nói ngay" (hoặc "Bắt đầu chuẩn ETS") để nói vào micro. Bản ghi lời nói và file nghe lại sẽ hiển thị tại đây.</span>'}
              </div>

              ${swState.recordedUrl ? `
                <div class="row" style="justify-content:space-between;background:rgba(255,255,255,0.08);padding:10px 14px;border-radius:10px;">
                  <span style="font-size:0.84rem;font-weight:600;">🔊 Nghe lại bản ghi âm của bạn:</span>
                  <audio controls src="${swState.recordedUrl}" style="height:34px;max-width:300px;"></audio>
                </div>
              ` : ''}
            </div>

            <!-- Model Answers -->
            ${modelOpen ? `
              <div class="grid-2">
                <div class="card" style="background:var(--surface-2);padding:16px;">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px;">
                    <span class="badge badge-blue">🎯 Bài mẫu Mục tiêu 750 (Speaking ~140)</span>
                    <button class="btn btn-sm btn-secondary" id="spPlayModel750">🔊 Nghe</button>
                  </div>
                  <p style="font-size:0.88rem;line-height:1.7;">
                    ${escapeHtml(tab === 'readAloud' ? item.viMeaning : activeSubQ ? activeSubQ.sample750 : item.sample750)}
                  </p>
                </div>
                ${(tab !== 'readAloud' && tab !== 'infoTable') ? `
                  <div class="card" style="background:var(--mastery-soft);border-color:rgba(124,58,237,0.3);padding:16px;">
                    <div class="row" style="justify-content:space-between;margin-bottom:8px;">
                      <span class="badge badge-purple">🏆 Bài mẫu Mục tiêu 800+ (Speaking 170+)</span>
                      <button class="btn btn-sm btn-secondary" id="spPlayModel800">🔊 Nghe</button>
                    </div>
                    <p style="font-size:0.88rem;line-height:1.7;">
                      ${escapeHtml(activeSubQ ? activeSubQ.sample800 : item.sample800)}
                    </p>
                  </div>
                ` : ''}
              </div>
            ` : ''}

            <!-- Self-Evaluation Rubric -->
            <div class="card" style="background:var(--surface-2);padding:16px;">
              <div class="row" style="justify-content:space-between;margin-bottom:10px;">
                <div>
                  <strong style="font-size:0.92rem;">✅ Tự chấm điểm Speaking theo tiêu chí ETS</strong>
                  <div style="font-size:0.8rem;color:var(--text-muted);">Tick các tiêu chí bạn vừa đạt được sau khi nghe lại bản ghi âm</div>
                </div>
                <button class="btn btn-success btn-sm" id="spSaveScoreBtn">Lưu kết quả & Cập nhật điểm Speaking</button>
              </div>
              <div class="grid-2" style="gap:8px;">
                ${[
                  { k: 'pron', text: 'Phát âm rõ âm cuối (-s, -ed, /t/, /d/), không nuốt chữ' },
                  { k: 'flu', text: 'Nói trôi chảy, không ngập ngừng "uh/um" quá 2 giây' },
                  { k: 'content', text: 'Trả lời đúng & đủ trọng tâm yêu cầu đề bài' },
                  { k: 'time', text: 'Nói đủ dung lượng thời gian quy định (không dừng quá sớm)' }
                ].map(r => `
                  <div class="check-item ${rubric[r.k] ? 'done' : ''}" style="padding:9px 12px;" data-sprubric="${r.k}">
                    <span class="check-box">${rubric[r.k] ? '✓' : ''}</span>
                    <span style="font-size:0.83rem;">${r.text}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `}
      </div>
    `;

    // Bindings
    container.querySelectorAll('[data-sptab]').forEach(b => {
      b.addEventListener('click', () => {
        stopSpeakingSession();
        stopAudio();
        swState.spTab = b.dataset.sptab;
        if (state.session) state.session.spTab = swState.spTab;
        swState.spSubQIdx = 0;
        swState.transcript = '';
        saveState();
        renderSpeaking(container, ctx);
      });
    });

    container.querySelectorAll('[data-spidx]').forEach(b => {
      b.addEventListener('click', () => {
        stopSpeakingSession();
        stopAudio();
        swState.spIdx[tab] = parseInt(b.dataset.spidx, 10);
        if (state.session) state.session.spIdx = { ...swState.spIdx };
        swState.spSubQIdx = 0;
        swState.transcript = '';
        saveState();
        renderSpeaking(container, ctx);
      });
    });

    container.querySelectorAll('[data-spsubq]').forEach(b => {
      b.addEventListener('click', () => {
        stopSpeakingSession();
        stopAudio();
        swState.spSubQIdx = parseInt(b.dataset.spsubq, 10);
        swState.transcript = '';
        renderSpeaking(container, ctx);
      });
    });

    const unlockBtn = document.getElementById('spUnlockBtn');
    if (unlockBtn) unlockBtn.addEventListener('click', showGoalModal);
    if (locked) return;

    const refresh = () => renderSpeaking(container, ctx);

    document.getElementById('spListenSamplePromptBtn').addEventListener('click', () => {
      const txt = tab === 'readAloud'
        ? item.text
        : (tab === 'respondQuestions' || tab === 'infoTable')
          ? activeSubQ.q
          : item.sample750;
      speakSingle(txt);
    });

    const startSpeakingCountdown = () => {
      clearInterval(swState.timerId);
      swState.timerPhase = 'speak';
      swState.timerSec = speakSec;
      playBeep(920, 200);
      startRecordingAndSTT(refresh);
      refresh();
      swState.timerId = setInterval(() => {
        swState.timerSec--;
        const badge = document.getElementById('spTimerBadge');
        if (badge) badge.innerHTML = `<span class="rec-dot"></span> 🎙️ Đang nói: ${Math.max(0, swState.timerSec)}s`;
        if (swState.timerSec <= 0) {
          clearInterval(swState.timerId);
          swState.timerPhase = 'done';
          playBeep(520, 260);
          stopRecordingOnly(refresh);
          toast('Hết thời gian nói! Hãy nghe lại bản ghi âm và tự chấm điểm bên dưới.');
        }
      }, 1000);
    };

    document.getElementById('spStartFullBtn').addEventListener('click', () => {
      stopSpeakingSession();
      stopAudio();
      swState.timerPhase = 'prep';
      swState.timerSec = prepSec;
      playBeep(660, 140);
      refresh();
      swState.timerId = setInterval(() => {
        swState.timerSec--;
        const badge = document.getElementById('spTimerBadge');
        if (badge) badge.textContent = `⏳ Chuẩn bị: ${Math.max(0, swState.timerSec)}s`;
        if (swState.timerSec <= 0) {
          startSpeakingCountdown();
        }
      }, 1000);
    });

    document.getElementById('spSpeakNowBtn').addEventListener('click', () => {
      stopSpeakingSession();
      stopAudio();
      startSpeakingCountdown();
    });

    document.getElementById('spStopBtn').addEventListener('click', () => {
      stopSpeakingSession();
      stopAudio();
      refresh();
    });

    document.getElementById('spToggleModelBtn').addEventListener('click', () => {
      swState.showModel[item.id] = !swState.showModel[item.id];
      refresh();
    });

    const spAiBtn = document.getElementById('spAskAiBtn');
    if (spAiBtn) {
      spAiBtn.addEventListener('click', () => {
        if (!window.TOEIC_AI) return;
        const promptDetail = tab === 'readAloud'
          ? `Đoạn cần đọc: ${item.text}`
          : (tab === 'respondQuestions' || tab === 'infoTable')
            ? `Câu hỏi: ${activeSubQ.q}`
            : item.prompt || `Mô tả tranh: ${item.keywords.join(', ')}`;
        const spokenPart = swState.transcript
          ? `Lời nói của học viên (Speech-to-Text): "${swState.transcript}"`
          : '(Học viên chưa ghi âm — muốn xin gợi ý dàn ý & mẫu câu nói dễ nhớ)';
        window.TOEIC_AI.askAboutQuestion({
          title: `Speaking · ${item.title}`,
          summary: `${promptDetail}\n${spokenPart}`,
          raw: {
            sample750: tab === 'readAloud' ? item.text : (activeSubQ ? activeSubQ.sample750 : item.sample750),
            sample800: activeSubQ ? activeSubQ.sample800 : item.sample800,
            tip: item.phoneticTips ? item.phoneticTips.join(' ') : 'Áp dụng cấu trúc rõ ý, nói đủ thời gian.'
          }
        }, swState.transcript
          ? 'Hãy chấm điểm ước tính (/200), sửa lỗi phát âm/diễn đạt từ lời nói của tôi và gợi ý cách nói tự nhiên hơn đạt 140–170+!'
          : 'Hãy hướng dẫn tôi dàn ý nói đơn giản cho người mới bắt đầu (IELTS 2–3.0) kèm vài cụm từ ăn điểm cho đề Speaking này!');
      });
    }

    const p750 = document.getElementById('spPlayModel750');
    if (p750) {
      p750.addEventListener('click', () => {
        const txt = tab === 'readAloud' ? item.text : activeSubQ ? activeSubQ.sample750 : item.sample750;
        speakSingle(txt);
      });
    }
    const p800 = document.getElementById('spPlayModel800');
    if (p800) {
      p800.addEventListener('click', () => {
        const txt = activeSubQ ? activeSubQ.sample800 : item.sample800;
        speakSingle(txt);
      });
    }

    container.querySelectorAll('[data-sprubric]').forEach(el => {
      el.addEventListener('click', () => {
        const cur = swState.rubricChecks[rubricKey] || { pron: false, flu: false, content: false, time: false };
        cur[el.dataset.sprubric] = !cur[el.dataset.sprubric];
        swState.rubricChecks[rubricKey] = cur;
        refresh();
      });
    });

    document.getElementById('spSaveScoreBtn').addEventListener('click', () => {
      const cur = swState.rubricChecks[rubricKey] || { pron: false, flu: false, content: false, time: false };
      const hits = Object.values(cur).filter(Boolean).length;
      const tierCap = item.tier === 'phase3' ? 180 : item.tier === 'phase2' ? 150 : item.tier === 'phase1' ? 120 : 90;
      const est = Math.min(200, Math.round((40 + (hits / 4) * (tierCap - 40)) / 10) * 10);
      state.currentScore.speaking = Math.max(state.currentScore.speaking || 40, est);
      addXP(25, `Hoàn thành luyện Speaking (Ước tính ${est}/200)`);
      saveState();
      refresh();
    });
  }

  // ==================== WRITING ANALYZERS ====================
  function analyzePictureSentence(item, text) {
    const trimmed = (text || '').trim();
    const words = normalizeWords(trimmed);
    const checks = [
      { label: `Dùng đúng từ khóa 1: "${item.keywords[0]}"`, pass: item.keywordPatterns[0].test(trimmed) },
      { label: `Dùng đúng từ khóa 2: "${item.keywords[1]}"`, pass: item.keywordPatterns[1].test(trimmed) },
      { label: 'Viết hoa chữ cái đầu & kết thúc bằng dấu chấm (.)', pass: /^[A-Z]/.test(trimmed) && /[.!?]$/.test(trimmed) },
      { label: 'Độ dài câu đầy đủ (tối thiểu 6 từ)', pass: words.length >= 6 },
      { label: 'Viết thành 1 câu duy nhất chuẩn ETS', pass: (trimmed.match(/[.!?]/g) || []).length === 1 }
    ];
    const passed = checks.filter(c => c.pass).length;
    const score = passed === 5 ? 160 : passed === 4 ? 130 : passed === 3 ? 100 : 60;
    return { checks, passed, total: checks.length, score, wordCount: words.length };
  }

  function analyzeEmail(item, text) {
    const trimmed = (text || '').trim();
    const words = normalizeWords(trimmed);
    const checks = item.checklist.map(c => ({ label: c.label, pass: c.regex.test(trimmed) }));
    checks.push({ label: `Độ dài Email chuẩn (60–180 từ · Hiện có: ${words.length} từ)`, pass: words.length >= 60 && words.length <= 210 });
    const passed = checks.filter(c => c.pass).length;
    const baseCap = item.tier === 'phase3' ? 180 : 150;
    const score = Math.round((40 + (passed / checks.length) * (baseCap - 40)) / 10) * 10;
    return { checks, passed, total: checks.length, score, wordCount: words.length };
  }

  function analyzeEssay(item, text) {
    const trimmed = (text || '').trim();
    const words = normalizeWords(trimmed);
    const wordCount = words.length;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean) : [];
    const sentences = trimmed ? trimmed.split(/[.!?]+/).map(s => s.trim()).filter(Boolean) : [];
    const avgSentLen = sentences.length ? Math.round(wordCount / sentences.length) : 0;

    const connectors = [
      'first', 'firstly', 'second', 'secondly', 'furthermore', 'moreover', 'however', 'although',
      'therefore', 'consequently', 'for example', 'for instance', 'in addition', 'in conclusion',
      'in summary', 'while', 'whereas', 'because', 'nevertheless', 'equally important'
    ];
    const lower = trimmed.toLowerCase();
    const usedConnectors = connectors.filter(c => new RegExp(`\\b${c}\\b`, 'i').test(lower));

    const c1Words = [
      'productivity', 'efficiency', 'collaborative', 'collaboration', 'substantial', 'mitigate',
      'streamline', 'retention', 'innovation', 'accountability', 'resilience', 'strategy', 'strategic',
      'sustainable', 'morale', 'turnover', 'burnout', 'overhead', 'unprecedented', 'pragmatic', 'allocate'
    ];
    const usedC1 = c1Words.filter(w => new RegExp(`\\b${w}\\b`, 'i').test(lower));

    const hasLowerI = /\bi\b/.test(trimmed);

    const checks = [
      { label: `Đạt ngưỡng độ dài ETS ≥ 300 từ (Hiện có: ${wordCount} từ)`, pass: wordCount >= 300 },
      { label: `Bố cục rõ ≥ 4 đoạn (Mở – Thân 1 – Thân 2 – Kết · Hiện: ${paragraphs.length} đoạn)`, pass: paragraphs.length >= 4 },
      { label: `Sử dụng từ nối mạch lạc ≥ 4 từ (Tìm thấy: ${usedConnectors.length})`, pass: usedConnectors.length >= 4 },
      { label: `Độ dài câu cân đối 13–26 từ/câu (Trung bình: ${avgSentLen} từ/câu)`, pass: avgSentLen >= 12 && avgSentLen <= 28 },
      { label: 'Không mắc lỗi viết thường đại từ "i"', pass: !hasLowerI && wordCount > 0 },
      { label: `Từ vựng học thuật / công sở nổi bật (Tìm thấy: ${usedC1.length})`, pass: usedC1.length >= 3 }
    ];

    const passed = checks.filter(c => c.pass).length;
    let est = 40;
    if (wordCount >= 300) est += 60;
    else if (wordCount >= 200) est += 35;
    else if (wordCount >= 100) est += 15;
    if (paragraphs.length >= 4) est += 20;
    est += Math.min(25, usedConnectors.length * 5);
    est += Math.min(25, usedC1.length * 6);
    if (avgSentLen >= 13 && avgSentLen <= 26) est += 15;
    if (hasLowerI) est -= 10;
    est = Math.min(190, Math.max(40, Math.round(est / 10) * 10));

    return { checks, passed, total: checks.length, score: est, wordCount, paraCount: paragraphs.length, avgSentLen, usedConnectors, usedC1 };
  }

  // ==================== WRITING LAB RENDER ====================
  function renderWriting(container, ctx) {
    const { state, DATA, escapeHtml, toast, addXP, saveState, showGoalModal } = ctx;
    if (state.session) {
      if (state.session.wrTab && DATA.writing[state.session.wrTab]) swState.wrTab = state.session.wrTab;
      if (state.session.wrIdx) swState.wrIdx = { ...swState.wrIdx, ...state.session.wrIdx };
    }
    const tab = swState.wrTab;
    const items = DATA.writing[tab];
    const idx = swState.wrIdx[tab] || 0;
    const item = items[idx];
    const locked = item.tier === 'phase3' && !state.unlocked800;

    state.writingDrafts = state.writingDrafts || {};
    const draft = state.writingDrafts[item.id] || '';
    const wc = normalizeWords(draft).length;
    const fb = swState.wrFeedback[item.id];
    const modelOpen = !!swState.wrShowModel[item.id];

    const defaultSec = tab === 'emails' ? 600 : tab === 'essays' ? 1800 : 120;
    const displaySec = swState.wrTimerRunning || swState.wrTimerSec > 0 ? swState.wrTimerSec : defaultSec;
    const mins = String(Math.floor(displaySec / 60)).padStart(2, '0');
    const secs = String(displaySec % 60).padStart(2, '0');

    const wcBadgeCls = tab === 'essays'
      ? (wc >= 300 ? 'badge-green' : wc >= 200 ? 'badge-amber' : 'badge-red')
      : tab === 'emails'
        ? (wc >= 65 ? 'badge-green' : 'badge-amber')
        : 'badge-blue';

    container.innerHTML = `
      <div class="stack">
        <!-- Sub-tabs -->
        <div class="row" style="justify-content:space-between;">
          <div class="tabs">
            <button class="tab-btn ${tab === 'pictureSentences' ? 'active' : ''}" data-wrtab="pictureSentences">Q1–5 · Viết câu theo tranh</button>
            <button class="tab-btn ${tab === 'emails' ? 'active' : ''}" data-wrtab="emails">Q6–7 · Phản hồi Email (10p)</button>
            <button class="tab-btn ${tab === 'essays' ? 'active' : ''}" data-wrtab="essays">Q8 · Bài luận ≥300 từ (30p)</button>
          </div>
          <div class="row">
            <span class="badge badge-green mono">Writing hiện tại: ${state.currentScore.writing || 40}/200</span>
            ${items.map((it, i) => `
              <button class="btn btn-sm ${i === idx ? 'btn-primary' : 'btn-secondary'}" data-wridx="${i}">
                ${it.tier === 'phase3' && !state.unlocked800 ? '🔒 ' : ''}Đề ${i + 1} ${it.tier === 'phase3' ? '(800+)' : ''}
              </button>
            `).join('')}
          </div>
        </div>

        ${locked ? `
          <div class="card" style="text-align:center;padding:42px 24px;">
            <div style="font-size:2.4rem;">🔒</div>
            <h3 style="margin-top:8px;">${escapeHtml(item.title)}</h3>
            <p style="color:var(--text-muted);max-width:500px;margin:8px auto 16px;font-size:0.9rem;">
              Đề luyện Writing Level 7–8 (165–180/200) với tình huống xử lý khủng hoảng Email & Essay C1. Cán mốc 750 để mở khóa!
            </p>
            <button class="btn btn-mastery" id="wrUnlockBtn">Xem điều kiện mở khóa 800+</button>
          </div>
        ` : `
          <div class="card stack">
            <!-- Top Prompt Header & Timer -->
            <div class="row" style="justify-content:space-between;">
              <span class="badge ${item.tier === 'phase3' ? 'badge-purple' : 'badge-blue'}">${escapeHtml(item.title)}</span>
              <div class="row">
                <span class="badge badge-amber mono" id="wrTimerDisplay" style="font-size:0.9rem;padding:5px 12px;">⏱ ${mins}:${secs}</span>
                <button class="btn btn-sm btn-secondary" id="wrTimerToggleBtn">${swState.wrTimerRunning ? '⏸ Tạm dừng' : '▶ Bấm giờ thi'}</button>
                <button class="btn btn-sm btn-secondary" id="wrTimerResetBtn">↺</button>
              </div>
            </div>

            ${tab === 'pictureSentences' ? `
              <div class="grid-2" style="align-items:center;">
                <div class="part1-scene">${item.svg}</div>
                <div class="stack" style="gap:10px;">
                  <div>
                    <div style="font-size:0.84rem;color:var(--text-muted);">Hai từ khóa BẮT BUỘC phải xuất hiện trong câu:</div>
                    <div class="row" style="margin-top:8px;">
                      <span class="badge badge-blue mono" style="font-size:0.98rem;padding:6px 14px;">${escapeHtml(item.keywords[0])}</span>
                      <span style="font-weight:800;">+</span>
                      <span class="badge badge-blue mono" style="font-size:0.98rem;padding:6px 14px;">${escapeHtml(item.keywords[1])}</span>
                    </div>
                  </div>
                  <div class="trap-box" style="margin:0;"><strong>💡 Mẹo ăn điểm tuyệt đối:</strong> ${escapeHtml(item.tip)}</div>
                </div>
              </div>
            ` : ''}

            ${tab === 'emails' ? `
              <div class="doc-paper">
                <div class="doc-paper-head"><span>📧 EMAIL NHẬN ĐƯỢC</span><span class="badge badge-gray">10 phút</span></div>
                <div class="doc-paper-body">
                  <table class="doc-meta-table">
                    ${Object.entries(item.incomingMeta).map(([k, v]) => `<tr><td>${escapeHtml(k)}:</td><td>${escapeHtml(v)}</td></tr>`).join('')}
                  </table>
                  <hr style="border:none;border-top:1px solid var(--border);margin:8px 0 12px;" />
                  <div class="stack" style="gap:8px;">${item.incomingBody}</div>
                </div>
              </div>
              <div class="formula-box" style="margin:0;">
                <strong>📋 Yêu cầu đề bài (Directions):</strong> ${escapeHtml(item.directions)}
              </div>
            ` : ''}

            ${tab === 'essays' ? `
              <div class="doc-paper">
                <div class="doc-paper-head"><span>📝 ĐỀ BÀI LUẬN Q8 (OPINION ESSAY)</span><span class="badge badge-blue">Mục tiêu: ≥ 300 từ · 30 phút</span></div>
                <div class="doc-paper-body" style="font-size:1.02rem;font-weight:700;">${escapeHtml(item.prompt)}</div>
              </div>
              <div class="formula-box" style="margin:0;">
                <strong>📐 Dàn ý gợi ý 4 đoạn chuẩn ETS:</strong>
                <ul style="margin:6px 0 0 18px;font-size:0.84rem;line-height:1.7;">
                  ${item.outline.map(o => `<li>${escapeHtml(o)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}

            <!-- Writing Editor -->
            <div>
              <div class="row" style="justify-content:space-between;margin-bottom:8px;">
                <strong style="font-size:0.9rem;">✍️ Bài làm của bạn (Tự động lưu nháp)</strong>
                <span class="badge ${wcBadgeCls} mono" id="wrWordCountBadge">
                  ${wc} từ ${tab === 'essays' ? '/ 300+ từ' : tab === 'emails' ? '(Gợi ý 75–150 từ)' : '(1 câu hoàn chỉnh)'}
                </span>
              </div>
              <textarea
                id="wrTextarea"
                class="writing-textarea ${tab === 'essays' ? 'essay-area' : ''}"
                placeholder="${tab === 'pictureSentences'
                  ? `Viết 1 câu mô tả tranh chứa cả "${item.keywords[0]}" và "${item.keywords[1]}"...`
                  : tab === 'emails'
                    ? 'Dear Ms. Kim,\n\nThank you for your e-mail...'
                    : 'Viết bài luận 4 đoạn (nhấn Enter 2 lần để tách đoạn). Mục tiêu tối thiểu 300 từ...'}"
              >${escapeHtml(draft)}</textarea>
              <div class="row" style="justify-content:space-between;margin-top:12px;">
                <div class="row">
                  <button class="btn btn-primary" id="wrGradeBtn">🔍 Chấm & Phân tích bài viết</button>
                  <button class="btn btn-ai" id="wrAskAiBtn">✨ AI chấm & sửa từng câu</button>
                  <button class="btn btn-secondary" id="wrToggleModelBtn">${modelOpen ? '🙈 Ẩn bài mẫu' : '✨ Xem bài mẫu Band 150 & 180'}</button>
                </div>
                <button class="btn btn-sm btn-secondary" id="wrClearBtn">Xóa nháp</button>
              </div>
            </div>

            <!-- Automated Feedback Box -->
            ${fb ? `
              <div class="card" style="background:var(--surface-2);border-color:var(--primary);padding:18px;">
                <div class="row" style="justify-content:space-between;margin-bottom:12px;">
                  <div>
                    <h4 style="font-size:1rem;font-weight:800;">📊 Kết quả Phân tích Tự động</h4>
                    <span style="font-size:0.82rem;color:var(--text-muted);">Đạt ${fb.passed}/${fb.total} tiêu chí chấm điểm</span>
                  </div>
                  <span class="badge ${fb.score >= 140 ? 'badge-green' : 'badge-amber'} mono" style="font-size:1rem;padding:6px 14px;">
                    Ước tính: ${fb.score} / 200
                  </span>
                </div>

                ${tab === 'essays' ? `
                  <div class="analyzer-metrics" style="margin-bottom:12px;">
                    <div class="metric-box"><strong>${fb.wordCount}</strong><span>Tổng số từ</span></div>
                    <div class="metric-box"><strong>${fb.paraCount}</strong><span>Số đoạn văn</span></div>
                    <div class="metric-box"><strong>${fb.avgSentLen}</strong><span>Từ / câu (TB)</span></div>
                    <div class="metric-box"><strong>${fb.usedConnectors.length}</strong><span>Từ nối mạch lạc</span></div>
                  </div>
                ` : ''}

                <div class="stack" style="gap:7px;">
                  ${fb.checks.map(c => `
                    <div class="checklist-pill ${c.pass ? 'pass' : 'miss'}">
                      <span>${c.pass ? '✅' : '❌'}</span>
                      <span>${escapeHtml(c.label)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <!-- Model Answers -->
            ${modelOpen ? `
              <div class="grid-2">
                <div class="card" style="background:var(--surface-2);padding:16px;">
                  <span class="badge badge-blue" style="margin-bottom:8px;">🎯 Bài mẫu Mục tiêu 750 (Writing ~145–150)</span>
                  <div style="font-size:0.88rem;line-height:1.7;white-space:pre-line;">${escapeHtml(item.sample750)}</div>
                </div>
                <div class="card" style="background:var(--mastery-soft);border-color:rgba(124,58,237,0.3);padding:16px;">
                  <span class="badge badge-purple" style="margin-bottom:8px;">🏆 Bài mẫu Mục tiêu 800+ (Writing 175–180)</span>
                  <div style="font-size:0.88rem;line-height:1.7;white-space:pre-line;">${escapeHtml(item.sample800)}</div>
                </div>
              </div>
            ` : ''}
          </div>
        `}
      </div>
    `;

    // Bindings
    container.querySelectorAll('[data-wrtab]').forEach(b => {
      b.addEventListener('click', () => {
        stopWritingTimer();
        swState.wrTab = b.dataset.wrtab;
        if (state.session) state.session.wrTab = swState.wrTab;
        swState.wrTimerSec = 0;
        saveState();
        renderWriting(container, ctx);
      });
    });

    container.querySelectorAll('[data-wridx]').forEach(b => {
      b.addEventListener('click', () => {
        stopWritingTimer();
        swState.wrIdx[tab] = parseInt(b.dataset.wridx, 10);
        if (state.session) state.session.wrIdx = { ...swState.wrIdx };
        swState.wrTimerSec = 0;
        saveState();
        renderWriting(container, ctx);
      });
    });

    const unlockBtn = document.getElementById('wrUnlockBtn');
    if (unlockBtn) unlockBtn.addEventListener('click', showGoalModal);
    if (locked) return;

    const textarea = document.getElementById('wrTextarea');
    textarea.addEventListener('input', () => {
      state.writingDrafts[item.id] = textarea.value;
      saveState();
      const count = normalizeWords(textarea.value).length;
      const badge = document.getElementById('wrWordCountBadge');
      if (badge) {
        badge.textContent = `${count} từ ${tab === 'essays' ? '/ 300+ từ' : tab === 'emails' ? '(Gợi ý 75–150 từ)' : '(1 câu hoàn chỉnh)'}`;
      }
    });

    document.getElementById('wrTimerToggleBtn').addEventListener('click', () => {
      if (swState.wrTimerRunning) {
        stopWritingTimer();
      } else {
        if (swState.wrTimerSec <= 0) swState.wrTimerSec = defaultSec;
        swState.wrTimerRunning = true;
        swState.wrTimerId = setInterval(() => {
          swState.wrTimerSec--;
          const disp = document.getElementById('wrTimerDisplay');
          if (disp) {
            const m = String(Math.floor(Math.max(0, swState.wrTimerSec) / 60)).padStart(2, '0');
            const s = String(Math.max(0, swState.wrTimerSec) % 60).padStart(2, '0');
            disp.textContent = `⏱ ${m}:${s}`;
          }
          if (swState.wrTimerSec <= 0) {
            stopWritingTimer();
            playBeep(520, 260);
            toast('Hết giờ viết! Hãy bấm "Chấm & Phân tích bài viết" để xem điểm.');
            renderWriting(container, ctx);
          }
        }, 1000);
      }
      renderWriting(container, ctx);
    });

    document.getElementById('wrTimerResetBtn').addEventListener('click', () => {
      stopWritingTimer();
      swState.wrTimerSec = defaultSec;
      renderWriting(container, ctx);
    });

    document.getElementById('wrGradeBtn').addEventListener('click', () => {
      const text = textarea.value;
      if (!text.trim()) {
        toast('Hãy nhập bài viết của bạn trước khi chấm điểm nhé!');
        return;
      }
      const result = tab === 'pictureSentences'
        ? analyzePictureSentence(item, text)
        : tab === 'emails'
          ? analyzeEmail(item, text)
          : analyzeEssay(item, text);
      swState.wrFeedback[item.id] = result;
      state.currentScore.writing = Math.max(state.currentScore.writing || 40, result.score);
      addXP(25, `Chấm bài Writing (Ước tính ${result.score}/200)`);
      saveState();
      renderWriting(container, ctx);
    });

    document.getElementById('wrToggleModelBtn').addEventListener('click', () => {
      swState.wrShowModel[item.id] = !swState.wrShowModel[item.id];
      renderWriting(container, ctx);
    });

    const wrAiBtn = document.getElementById('wrAskAiBtn');
    if (wrAiBtn) {
      wrAiBtn.addEventListener('click', () => {
        if (!window.TOEIC_AI) return;
        const userWriting = (textarea.value || '').trim();
        const promptInfo = tab === 'pictureSentences'
          ? `Viết 1 câu mô tả tranh dùng 2 từ khóa: ${item.keywords.join(', ')}`
          : tab === 'emails'
            ? `Email nhận được: ${item.incomingBody.replace(/<[^>]+>/g, ' ').trim()}\nYêu cầu: ${item.directions}`
            : `Đề bài luận Q8: ${item.prompt}`;
        window.TOEIC_AI.askAboutQuestion({
          title: `Writing · ${item.title}`,
          summary: `${promptInfo}\n\nBài viết hiện tại của học viên:\n${userWriting || '(Chưa viết — cần gợi ý khung bài)'}`,
          raw: {
            sample750: item.sample750,
            sample800: item.sample800,
            tip: item.tip || item.directions || 'Đảm bảo đủ ý, đúng ngữ pháp và dùng từ nối rõ ràng.'
          }
        }, userWriting
          ? 'Hãy chấm điểm ETS Writing (/200), chỉ ra từng lỗi ngữ pháp/từ vựng trong bài viết của tôi, rồi viết lại 1 bản nâng cấp đạt Band 150–175!'
          : 'Hãy cho tôi dàn ý chi tiết và các câu mở đầu dễ dùng để bắt đầu viết bài này.');
      });
    }

    document.getElementById('wrClearBtn').addEventListener('click', () => {
      state.writingDrafts[item.id] = '';
      delete swState.wrFeedback[item.id];
      saveState();
      renderWriting(container, ctx);
    });
  }

  window.TOEIC_SW_LABS = { renderSpeaking, renderWriting, cleanup };
})();
