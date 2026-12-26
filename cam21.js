/* =========================================================
   IELTS Reading Test Lab — Cambridge IELTS 21 Hub
   Dedicated section for user-supplied licensed Cambridge 21
   tests: JSON Import + Interactive Runner + Quick Answer-Sheet
   Grader + Passage Evaluation & Band History (localStorage).
   Contains ZERO copyrighted passages, questions, or book keys.
   ========================================================= */
(function () {
  'use strict';

  const STORAGE_KEY = 'ielts_cam21_hub_v1';

  const TEST_SLOTS = [
    { id: 'cam21-t1', num: 1, title: 'Cambridge IELTS 21 — Test 1', subtitle: 'Academic Reading • 3 Passages • 40 Questions' },
    { id: 'cam21-t2', num: 2, title: 'Cambridge IELTS 21 — Test 2', subtitle: 'Academic Reading • 3 Passages • 40 Questions' },
    { id: 'cam21-t3', num: 3, title: 'Cambridge IELTS 21 — Test 3', subtitle: 'Academic Reading • 3 Passages • 40 Questions' },
    { id: 'cam21-t4', num: 4, title: 'Cambridge IELTS 21 — Test 4', subtitle: 'Academic Reading • 3 Passages • 40 Questions' }
  ];

  // Official IELTS Academic Reading conversion table (40 questions)
  function rawToBand(raw) {
    if (raw >= 39) return 9.0;
    if (raw >= 37) return 8.5;
    if (raw >= 35) return 8.0;
    if (raw >= 33) return 7.5;
    if (raw >= 30) return 7.0;
    if (raw >= 27) return 6.5;
    if (raw >= 23) return 6.0;
    if (raw >= 19) return 5.5;
    if (raw >= 15) return 5.0;
    if (raw >= 13) return 4.5;
    if (raw >= 10) return 4.0;
    if (raw >= 8) return 3.5;
    if (raw >= 6) return 3.0;
    if (raw >= 4) return 2.5;
    if (raw >= 2) return 2.0;
    if (raw === 1) return 1.0;
    return 0.0;
  }

  function bandEvaluation(band, pStats) {
    let level = '';
    let advice = '';
    if (band >= 8.0) {
      level = 'Xuất sắc (Band 8.0+)';
      advice = 'Khả năng đọc hiểu và xử lý paraphrase rất vững. Duy trì tốc độ 15–18–22 phút cho P1–P2–P3 và tập trung soát lỗi chính tả/số ít–nhiều.';
    } else if (band >= 7.0) {
      level = 'Khá giỏi (Band 7.0–7.5)';
      advice = 'Nền tảng tốt. Hãy xem lại các câu sai ở Passage 3 và các câu dễ nhầm FALSE / NOT GIVEN để bứt lên 8.0+.';
    } else if (band >= 6.0) {
      level = 'Trung bình khá (Band 6.0–6.5)';
      advice = 'Đọc ý chính ổn nhưng còn mất điểm ở chi tiết hoặc bẫy từ khóa. Ưu tiên làm chắc Passage 1 (mục tiêu 11+/13) trước khi tăng tốc Passage 2–3.';
    } else if (band >= 5.0) {
      level = 'Trung bình (Band 5.0–5.5)';
      advice = 'Cần củng cố kỹ năng scan từ khóa, nhận diện paraphrase và quản lý thời gian để không bỏ trống các câu cuối.';
    } else {
      level = 'Cần củng cố nền tảng (< Band 5.0)';
      advice = 'Nên luyện từng passage riêng lẻ (không bấm giờ quá gắt), ghi lại từ vựng đồng nghĩa và luyện dạng Completion / TFNG trước.';
    }

    const weakest = [...pStats].sort((a, b) => a.pct - b.pct)[0];
    const passageTip = weakest && weakest.total > 0
      ? `Passage yếu nhất hiện tại: <strong>${weakest.label}</strong> (${weakest.correct}/${weakest.total}, ${weakest.pct}%).`
      : '';
    return { level, advice, passageTip };
  }

  function normalizeAnswer(val) {
    return String(val ?? '')
      .trim()
      .toLowerCase()
      .replace(/[.,;:'"!?()\[\]{}]/g, '')
      .replace(/\s+/g, ' ')
      .replace(/[-–—]/g, ' ');
  }

  function extractOptionKey(raw) {
    const s = String(raw ?? '').trim();
    const m = s.match(/^([A-Za-z]|(?:i{1,3}|iv|vi{0,3}|ix|x{1,2}))\s*[:.)\u2013\u2014-]\s+.+$/i);
    return m ? m[1].toLowerCase() : null;
  }

  function answersMatch(userVal, keyVal) {
    const u = normalizeAnswer(userVal);
    if (!u) return false;
    const uKey = extractOptionKey(userVal);
    // Allow multiple variants separated by "/" or "|"
    const variants = String(keyVal ?? '')
      .split(/\s*[\/|]\s*/)
      .map(normalizeAnswer)
      .filter(Boolean);
    if (variants.includes(u)) return true;
    if (uKey && variants.includes(uKey)) return true;
    return false;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            importedTests: parsed.importedTests || {},
            userKeys: parsed.userKeys || {}, // optional user-saved keys per slot (entered by user)
            attempts: Array.isArray(parsed.attempts) ? parsed.attempts : []
          };
        }
      }
    } catch (_) {}
    return { importedTests: {}, userKeys: {}, attempts: [] };
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cState.store));
    } catch (_) {}
  }

  const cState = {
    subtab: 'overview', // 'overview' | 'grader' | 'import' | 'runner' | 'result'
    activeSlotId: 'cam21-t1',
    graderAnswers: {},
    graderKeys: {},
    graderMinutes: 60,
    graderTesterName: '',
    runnerAnswers: {},
    runnerSectionIdx: 0,
    runnerRemaining: 3600,
    runnerElapsed: 0,
    runnerPaused: false,
    runnerTimerId: null,
    activeResultId: null,
    container: null,
    store: loadStore()
  };

  function stopTimer() {
    if (cState.runnerTimerId) {
      clearInterval(cState.runnerTimerId);
      cState.runnerTimerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    cState.runnerTimerId = setInterval(() => {
      if (cState.subtab !== 'runner' || cState.runnerPaused) return;
      cState.runnerElapsed++;
      if (cState.runnerRemaining > 0) cState.runnerRemaining--;
      const el = document.getElementById('cam21-timer-text');
      const wrap = document.getElementById('cam21-timer-pill');
      if (el) el.textContent = formatTime(cState.runnerRemaining);
      if (wrap) {
        wrap.classList.toggle('warning', cState.runnerRemaining <= 600 && cState.runnerRemaining > 180);
        wrap.classList.toggle('danger', cState.runnerRemaining <= 180);
      }
    }, 1000);
  }

  function getSlot(slotId) {
    return TEST_SLOTS.find((s) => s.id === slotId) || TEST_SLOTS[0];
  }

  function getLatestBestBySlot(slotId) {
    const list = cState.store.attempts.filter((a) => a.slotId === slotId);
    if (!list.length) return null;
    return list.reduce((best, cur) => (cur.rawScore > best.rawScore ? cur : best), list[0]);
  }

  function computeDashboardStats() {
    const attempts = cState.store.attempts;
    const completedSlots = new Set(attempts.map((a) => a.slotId));
    const bestBand = attempts.length ? Math.max(...attempts.map((a) => a.band)) : null;
    const avgBand = attempts.length
      ? Number((attempts.reduce((s, a) => s + a.band, 0) / attempts.length).toFixed(1))
      : null;

    const pTotals = [
      { label: 'Passage 1 (Q1–13)', correct: 0, total: 0 },
      { label: 'Passage 2 (Q14–26)', correct: 0, total: 0 },
      { label: 'Passage 3 (Q27–40)', correct: 0, total: 0 }
    ];
    for (const a of attempts) {
      if (Array.isArray(a.passageStats)) {
        a.passageStats.forEach((ps, i) => {
          if (pTotals[i]) {
            pTotals[i].correct += ps.correct;
            pTotals[i].total += ps.total;
          }
        });
      }
    }
    pTotals.forEach((p) => {
      p.pct = p.total > 0 ? Math.round((p.correct / p.total) * 100) : 0;
    });

    return {
      completedCount: completedSlots.size,
      totalAttempts: attempts.length,
      bestBand,
      avgBand,
      pTotals
    };
  }

  function parseBulkList(text) {
    const out = {};
    const lines = String(text || '').split(/[\n,;]+/).map((s) => s.trim()).filter(Boolean);
    let autoIdx = 1;
    for (const line of lines) {
      const m = line.match(/^(\d{1,2})\s*[:.)\-]\s*(.+)$/);
      if (m) {
        const n = Number(m[1]);
        if (n >= 1 && n <= 40) out[n] = m[2].trim();
      } else if (autoIdx <= 40) {
        out[autoIdx] = line;
        autoIdx++;
      }
    }
    return out;
  }

  function gradeAndSaveAttempt({ slotId, source, userAnswers, answerKeys, elapsedSeconds, testerName, explanations, typeMap }) {
    const slot = getSlot(slotId);
    const items = [];
    let rawScore = 0;
    let skippedCount = 0;
    let wrongCount = 0;
    const typeCounts = {};

    const pRanges = [
      { label: 'Passage 1 (Q1–13)', start: 1, end: 13, correct: 0, total: 0 },
      { label: 'Passage 2 (Q14–26)', start: 14, end: 26, correct: 0, total: 0 },
      { label: 'Passage 3 (Q27–40)', start: 27, end: 40, correct: 0, total: 0 }
    ];

    for (let n = 1; n <= 40; n++) {
      const u = String(userAnswers[n] ?? '').trim();
      const k = String(answerKeys[n] ?? '').trim();
      if (!k) continue; // only grade questions with an answer key
      const p = pRanges.find((r) => n >= r.start && n <= r.end);
      if (p) p.total++;

      const qType = (typeMap && typeMap[n]) || null;
      if (qType) {
        if (!typeCounts[qType]) typeCounts[qType] = { type: qType, correct: 0, total: 0 };
        typeCounts[qType].total++;
      }

      let status = 'wrong';
      if (!u) {
        status = 'skipped';
        skippedCount++;
      } else if (answersMatch(u, k)) {
        status = 'correct';
        rawScore++;
        if (p) p.correct++;
        if (qType) typeCounts[qType].correct++;
      } else {
        wrongCount++;
      }
      const item = { num: n, user: u, key: k, status };
      if (explanations && explanations[n]) item.explanation = String(explanations[n]);
      if (qType) item.type = qType;
      items.push(item);
    }

    const gradedTotal = items.length;
    if (gradedTotal === 0) return null;

    const scaledRaw = gradedTotal === 40 ? rawScore : Math.round((rawScore / gradedTotal) * 40);
    const band = rawToBand(scaledRaw);
    const accuracy = Math.round((rawScore / gradedTotal) * 100);
    const passageStats = pRanges.map((p) => ({
      label: p.label,
      correct: p.correct,
      total: p.total,
      pct: p.total > 0 ? Math.round((p.correct / p.total) * 100) : 0
    }));

    const typeBreakdown = Object.keys(typeCounts).length
      ? Object.values(typeCounts).map((t) => ({
          ...t,
          pct: t.total > 0 ? Math.round((t.correct / t.total) * 100) : 0
        })).sort((a, b) => a.pct - b.pct)
      : null;

    const attempt = {
      id: `c21-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      slotId: slot.id,
      slotNum: slot.num,
      title: slot.title,
      source, // 'answer_sheet' | 'json_runner'
      testerName: String(testerName || '').trim() || 'Ẩn danh',
      rawScore,
      gradedTotal,
      band,
      accuracy,
      wrongCount,
      skippedCount,
      elapsedSeconds: Number(elapsedSeconds || 0),
      passageStats,
      typeBreakdown,
      items,
      date: new Date().toISOString()
    };

    cState.store.attempts.unshift(attempt);
    if (cState.store.attempts.length > 60) {
      cState.store.attempts = cState.store.attempts.slice(0, 60);
    }
    saveStore();
    return attempt;
  }

  function validateImportedTest(obj) {
    if (!obj || typeof obj !== 'object') return 'File JSON không hợp lệ (phải là object).';
    if (!Array.isArray(obj.sections) || obj.sections.length === 0) return 'Thiếu mảng sections (các passage).';
    let qCount = 0;
    for (let i = 0; i < obj.sections.length; i++) {
      const s = obj.sections[i];
      if (!s || !Array.isArray(s.paragraphs) || !Array.isArray(s.groups)) {
        return `Section ${i + 1} cần có paragraphs (mảng) và groups (mảng).`;
      }
      for (const g of s.groups) {
        if (!g || !Array.isArray(g.questions)) return `Một nhóm câu hỏi ở Section ${i + 1} thiếu mảng questions.`;
        for (const q of g.questions) {
          if (!q || typeof q.num !== 'number' || !String(q.answer ?? '').trim()) {
            return `Câu hỏi trong Section ${i + 1} cần có num (số) và answer.`;
          }
          qCount++;
        }
      }
    }
    if (qCount === 0) return 'Đề không có câu hỏi nào.';
    return null;
  }

  function downloadTemplate(slot) {
    const template = {
      id: slot.id,
      title: slot.title,
      subtitle: 'Academic Reading • Licensed Personal Copy',
      totalQuestions: 40,
      durationMinutes: 60,
      sections: [
        {
          id: `${slot.id}-s1`,
          title: 'Passage 1 Title Here',
          subtitle: 'Questions 1–13',
          paragraphs: [
            { label: 'A', text: 'Paste paragraph A text from your licensed copy here...' }
          ],
          groups: [
            {
              id: `${slot.id}-s1-g1`,
              type: 'true_false_not_given',
              title: 'Questions 1–3',
              instructions: 'Do the following statements agree with the information given in Reading Passage 1?',
              inputKind: 'radio',
              options: ['TRUE', 'FALSE', 'NOT GIVEN'],
              questions: [
                { num: 1, prompt: 'Statement 1...', answer: 'TRUE', explanation: 'Optional explanation' }
              ]
            }
          ]
        }
      ]
    };
    const blob = new Blob([JSON.stringify(template, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slot.id}-template.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function renderSubnav(stats) {
    return `
      <div class="tfng-subnav">
        <button type="button" class="tfng-tab ${cState.subtab === 'overview' ? 'active' : ''}" data-c21-tab="overview">
          ◈ Tổng quan & 4 đề (${stats.completedCount}/4)
        </button>
        <button type="button" class="tfng-tab ${cState.subtab === 'grader' ? 'active' : ''}" data-c21-tab="grader">
          ✓ Chấm nhanh (Answer Sheet)
        </button>
        <button type="button" class="tfng-tab ${cState.subtab === 'import' ? 'active' : ''}" data-c21-tab="import">
          ⊕ Import đề JSON cá nhân
        </button>
        ${cState.subtab === 'runner' ? `
          <button type="button" class="tfng-tab active" data-c21-tab="runner">
            ✎ Đang làm: Test ${getSlot(cState.activeSlotId).num}
          </button>
        ` : ''}
        ${cState.subtab === 'result' ? `
          <button type="button" class="tfng-tab active" data-c21-tab="result">
            ▤ Kết quả & Đánh giá
          </button>
        ` : ''}
      </div>
    `;
  }

  function renderOverview(stats) {
    return `
      <div class="container">
        <div class="tfng-hero card card-pad cam21-hero">
          <div class="tfng-hero-content">
            <span class="badge badge-primary" style="margin-bottom:10px;">Section riêng • Khung chấm điểm & Đánh giá</span>
            <h1>Cambridge IELTS 21 — Reading</h1>
            <p class="tfng-hero-lead">
              Không gian riêng cho 4 bài thi <strong>Cambridge IELTS 21 (Academic Reading)</strong>.
              Vì lý do bản quyền, nội dung sách không được tích hợp sẵn — bạn có thể <strong>chấm điểm nhanh bằng Answer Sheet</strong>
              hoặc <strong>import file JSON cá nhân</strong> để làm trực tiếp với đồng hồ 60 phút, tính Band và phân tích chi tiết từng passage.
            </p>
            <div class="tfng-hero-actions">
              <button type="button" class="btn btn-primary" data-c21-tab="grader">Chấm nhanh bằng Answer Sheet</button>
              <button type="button" class="btn" data-c21-tab="import">Import đề JSON cá nhân</button>
            </div>
          </div>
          <div class="tfng-hero-stats">
            <div class="tfng-mini-stat">
              <span class="tfng-mini-val">${stats.completedCount}/4</span>
              <span class="tfng-mini-lbl">Đề đã chấm</span>
            </div>
            <div class="tfng-mini-stat">
              <span class="tfng-mini-val">${stats.bestBand !== null ? stats.bestBand.toFixed(1) : '—'}</span>
              <span class="tfng-mini-lbl">Band cao nhất</span>
            </div>
            <div class="tfng-mini-stat">
              <span class="tfng-mini-val">${stats.avgBand !== null ? stats.avgBand.toFixed(1) : '—'}</span>
              <span class="tfng-mini-lbl">Band trung bình</span>
            </div>
            <div class="tfng-mini-stat">
              <span class="tfng-mini-val">${stats.totalAttempts}</span>
              <span class="tfng-mini-lbl">Lượt làm bài</span>
            </div>
          </div>
        </div>

        ${renderSubnav(stats)}

        <div class="tests-grid">
          ${TEST_SLOTS.map((slot) => {
            const imported = cState.store.importedTests[slot.id];
            const best = getLatestBestBySlot(slot.id);
            return `
              <div class="card card-pad tfng-set-card">
                <div class="tfng-set-top">
                  <span class="badge ${imported ? 'badge-success' : 'badge-neutral'}">
                    ${imported ? 'Đã nạp JSON' : 'Chưa nạp JSON'}
                  </span>
                  <span class="tfng-set-meta">40 câu • 60 phút</span>
                </div>
                <h3 class="tfng-set-title">${escapeHtml(slot.title)}</h3>
                ${best ? `
                  <div class="tfng-set-score">
                    <span>Cao nhất: <strong>Band ${best.band.toFixed(1)}</strong> (${best.rawScore}/${best.gradedTotal})</span>
                    <span class="tfng-mini-time">⏱ ${formatTime(best.elapsedSeconds)}</span>
                  </div>
                ` : `
                  <p class="tfng-set-unstarted">Chưa có kết quả chấm điểm</p>
                `}
                <div class="tfng-set-actions">
                  ${imported ? `
                    <button type="button" class="btn btn-sm btn-primary" data-c21-run="${slot.id}">Làm bài trực tiếp</button>
                  ` : `
                    <button type="button" class="btn btn-sm btn-primary" data-c21-grade-slot="${slot.id}">Chấm nhanh</button>
                  `}
                  <button type="button" class="btn btn-sm" data-c21-import-slot="${slot.id}">
                    ${imported ? 'Cập nhật JSON' : 'Nạp JSON'}
                  </button>
                  ${best ? `<button type="button" class="btn btn-sm btn-ghost" data-c21-view-result="${best.id}">Xem đánh giá</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <section class="card card-pad" style="margin-top:20px;">
          <h2 class="tfng-h2">Đánh giá độ chính xác theo Passage</h2>
          <div class="tfng-trap-chart">
            ${stats.pTotals.map((p) => `
              <div class="bar-chart-row">
                <div class="bar-label"><strong>${escapeHtml(p.label)}</strong></div>
                <div class="bar-track">
                  <div class="bar-fill" style="width:${p.total > 0 ? Math.max(4, p.pct) : 0}%;background:${p.pct >= 75 ? 'var(--success)' : p.pct >= 50 ? 'var(--warning)' : 'var(--danger)'};"></div>
                </div>
                <div class="bar-stats">${p.total > 0 ? `${p.correct}/${p.total} (${p.pct}%)` : 'Chưa có dữ liệu'}</div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="card card-pad" style="margin-top:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <h2 class="tfng-h2" style="margin:0;">Lịch sử chấm điểm Cambridge 21</h2>
            ${cState.store.attempts.length ? `<button type="button" class="btn btn-sm btn-ghost" id="cam21-clear-history" style="color:var(--danger);">Xóa lịch sử</button>` : ''}
          </div>
          ${cState.store.attempts.length === 0 ? `
            <p style="color:var(--text-muted);margin:0;">Chưa có lượt chấm điểm nào. Chọn một đề để bấm <strong>Chấm nhanh</strong> hoặc nạp JSON cá nhân.</p>
          ` : `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Đề thi</th>
                    <th>Người test</th>
                    <th>Nguồn</th>
                    <th>Điểm</th>
                    <th>Band</th>
                    <th>Thời gian</th>
                    <th>Ngày</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${cState.store.attempts.map((a) => `
                    <tr>
                      <td><strong>Test ${a.slotNum}</strong></td>
                      <td>${escapeHtml(a.testerName)}</td>
                      <td><span class="badge ${a.source === 'json_runner' ? 'badge-success' : 'badge-primary'}">${a.source === 'json_runner' ? 'JSON Runner' : 'Answer Sheet'}</span></td>
                      <td>${a.rawScore}/${a.gradedTotal} (${a.accuracy}%)</td>
                      <td><strong>${a.band.toFixed(1)}</strong></td>
                      <td>${formatTime(a.elapsedSeconds)}</td>
                      <td>${new Date(a.date).toLocaleDateString('vi-VN')}</td>
                      <td style="display:flex;gap:6px;">
                        <button type="button" class="btn btn-sm" data-c21-view-result="${escapeHtml(a.id)}">Chi tiết</button>
                        <button type="button" class="btn btn-sm btn-ghost" data-c21-del-attempt="${escapeHtml(a.id)}" style="color:var(--danger);">Xóa</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}
        </section>
      </div>
    `;
  }

  function renderGrader(stats) {
    const slot = getSlot(cState.activeSlotId);
    const savedKey = cState.store.userKeys[slot.id] || {};
    const rows = Array.from({ length: 40 }, (_, i) => i + 1);

    return `
      <div class="container">
        <div class="page-header" style="margin-bottom:14px;">
          <div>
            <h1>Chấm nhanh bằng Answer Sheet — Cambridge 21</h1>
            <p>Nhập đáp án của bạn và đáp án chuẩn từ sách của bạn (hỗ trợ nhiều biến thể cách nhau bằng dấu <code>/</code>, ví dụ: <code>jewellery/jewelry</code>).</p>
          </div>
        </div>

        ${renderSubnav(stats)}

        <div class="card card-pad" style="margin-bottom:16px;">
          <div class="cam21-grader-controls">
            <label>
              <span>Chọn đề</span>
              <select id="cam21-slot-select" class="tfng-note-input">
                ${TEST_SLOTS.map((s) => `<option value="${s.id}" ${s.id === slot.id ? 'selected' : ''}>${escapeHtml(s.title)}</option>`).join('')}
              </select>
            </label>
            <label>
              <span>Tên người test</span>
              <input type="text" id="cam21-tester-name" class="tfng-note-input" placeholder="VD: Minh Anh" value="${escapeHtml(cState.graderTesterName)}" />
            </label>
            <label>
              <span>Thời gian làm (phút)</span>
              <input type="number" id="cam21-minutes" class="tfng-note-input" min="1" max="180" value="${cState.graderMinutes}" />
            </label>
          </div>

          <div class="tfng-section-grid" style="margin-top:14px;">
            <div>
              <label style="font-size:0.84rem;font-weight:700;display:block;margin-bottom:6px;">Dán nhanh bài làm (mỗi dòng 1 đáp án hoặc <code>1: word</code>)</label>
              <textarea id="cam21-bulk-user" class="tfng-note-input" rows="3" placeholder="1: mining&#10;2: education&#10;..."></textarea>
              <button type="button" class="btn btn-sm" id="cam21-apply-user" style="margin-top:6px;">Điền vào bảng bài làm</button>
            </div>
            <div>
              <label style="font-size:0.84rem;font-weight:700;display:block;margin-bottom:6px;">Dán nhanh đáp án chuẩn của bạn (tùy chọn lưu trên máy)</label>
              <textarea id="cam21-bulk-key" class="tfng-note-input" rows="3" placeholder="1: mining&#10;2: education&#10;..."></textarea>
              <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;">
                <button type="button" class="btn btn-sm" id="cam21-apply-key">Điền vào bảng đáp án</button>
                <button type="button" class="btn btn-sm btn-ghost" id="cam21-clear-grid">Xóa trắng bảng</button>
              </div>
            </div>
          </div>
        </div>

        <div class="card card-pad">
          <div class="cam21-sheet-grid">
            ${rows.map((n) => {
              const u = cState.graderAnswers[n] || '';
              const k = cState.graderKeys[n] !== undefined ? cState.graderKeys[n] : (savedKey[n] || '');
              return `
                <div class="cam21-sheet-row">
                  <span class="tfng-q-num">${n}</span>
                  <input type="text" class="tfng-note-input" data-c21-u="${n}" placeholder="Bài làm" value="${escapeHtml(u)}" />
                  <input type="text" class="tfng-note-input cam21-key-input" data-c21-k="${n}" placeholder="Đáp án" value="${escapeHtml(k)}" />
                </div>
              `;
            }).join('')}
          </div>
          <div style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <span style="color:var(--text-muted);font-size:0.88rem;">Hệ thống tự lưu đáp án chuẩn bạn nhập vào trình duyệt (chỉ lưu local trên máy bạn).</span>
            <button type="button" class="btn btn-primary" id="cam21-grade-submit">Chấm điểm & Xem đánh giá</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderImport(stats) {
    const slot = getSlot(cState.activeSlotId);
    const existing = cState.store.importedTests[slot.id];

    return `
      <div class="container">
        <div class="page-header" style="margin-bottom:14px;">
          <div>
            <h1>Import đề JSON cá nhân — Cambridge 21</h1>
            <p>Hỗ trợ nạp <strong>1 đề lẻ</strong> hoặc <strong>mảng cả 4 đề cùng lúc</strong> (ví dụ: <code>cambridge-ielts-21-reading-all.json</code>). Dữ liệu chỉ lưu cục bộ trong trình duyệt của bạn.</p>
          </div>
          <button type="button" class="btn btn-sm" id="cam21-download-tpl">Tải JSON mẫu (Test ${slot.num})</button>
        </div>

        ${renderSubnav(stats)}

        <div class="card card-pad">
          <div class="cam21-grader-controls" style="margin-bottom:14px;">
            <label>
              <span>Lưu vào ô đề</span>
              <select id="cam21-import-slot-select" class="tfng-note-input">
                ${TEST_SLOTS.map((s) => `<option value="${s.id}" ${s.id === slot.id ? 'selected' : ''}>${escapeHtml(s.title)}${cState.store.importedTests[s.id] ? ' (đã có JSON)' : ''}</option>`).join('')}
              </select>
            </label>
            <label>
              <span>Hoặc chọn file .json từ máy</span>
              <input type="file" id="cam21-file-input" accept=".json,application/json" class="tfng-note-input" />
            </label>
          </div>

          <label style="font-size:0.86rem;font-weight:700;display:block;margin-bottom:6px;">Dán nội dung JSON vào đây</label>
          <textarea id="cam21-json-text" class="tfng-note-input" rows="10" style="font-family:var(--font-mono);font-size:0.82rem;" placeholder='{"id":"cam21-t1","title":"Cambridge IELTS 21 — Test 1","sections":[...]}'></textarea>

          <div id="cam21-import-msg" style="margin-top:8px;font-size:0.88rem;"></div>

          <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn btn-primary" id="cam21-import-save">Lưu đề vào trình duyệt</button>
            ${existing ? `
              <button type="button" class="btn" data-c21-run="${slot.id}">Làm ngay đề này</button>
              <button type="button" class="btn btn-ghost" id="cam21-import-delete" style="color:var(--danger);">Xóa JSON đã nạp</button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function renderRunner() {
    const slot = getSlot(cState.activeSlotId);
    const test = cState.store.importedTests[slot.id];
    if (!test) {
      cState.subtab = 'overview';
      return renderOverview(computeDashboardStats());
    }
    const sec = test.sections[cState.runnerSectionIdx] || test.sections[0];
    const allQs = test.sections.flatMap((s) => s.groups.flatMap((g) => g.questions));
    const answeredCount = allQs.filter((q) => String(cState.runnerAnswers[q.num] || '').trim()).length;

    return `
      <div class="tfng-runner-shell">
        <div class="tfng-runner-bar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="cam21-exit-runner">← Thoát</button>
            <strong>${escapeHtml(test.title || slot.title)}</strong>
            <div style="display:flex;gap:4px;">
              ${test.sections.map((s, idx) => `
                <button type="button" class="btn btn-sm ${idx === cState.runnerSectionIdx ? 'btn-primary' : ''}" data-c21-sec="${idx}">P${idx + 1}</button>
              `).join('')}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="runner-timer-pill ${cState.runnerPaused ? 'paused' : ''}" id="cam21-timer-pill">
              <span class="timer-dot"></span>
              <span id="cam21-timer-text">${formatTime(cState.runnerRemaining)}</span>
              <button type="button" class="icon-mini-btn" id="cam21-pause-btn">${cState.runnerPaused ? '▶' : '⏸'}</button>
            </div>
            <span class="tfng-progress-pill">${answeredCount}/${allQs.length}</span>
            <button type="button" class="btn btn-sm btn-primary" id="cam21-runner-submit">Nộp bài & Chấm</button>
          </div>
        </div>

        <div class="tfng-split">
          <div class="tfng-pane tfng-passage-pane">
            <div class="tfng-passage-head">
              <span class="tfng-passage-kicker">PASSAGE ${cState.runnerSectionIdx + 1}</span>
              <h2>${escapeHtml(sec.title || '')}</h2>
            </div>
            <div class="tfng-passage-body">
              ${(sec.paragraphs || []).map((p) => {
                if (typeof p === 'string') return `<p>${escapeHtml(p)}</p>`;
                return `<p>${p.label ? `<strong>${escapeHtml(p.label)}</strong> ` : ''}${escapeHtml(p.text || '')}</p>`;
              }).join('')}
            </div>
          </div>

          <div class="tfng-pane tfng-questions-pane">
            ${(sec.groups || []).map((g) => `
              <div class="card card-pad" style="margin-bottom:14px;">
                <h3 style="margin:0 0 6px;font-size:1rem;">${escapeHtml(g.title || '')}</h3>
                ${g.instructions ? `<div class="tfng-instructions" style="margin-bottom:10px;">${escapeHtml(g.instructions)}</div>` : ''}
                ${(g.questions || []).map((q) => {
                  const val = cState.runnerAnswers[q.num] || '';
                  const opts = Array.isArray(q.options) ? q.options : (Array.isArray(g.options) ? g.options : null);
                  return `
                    <div class="tfng-q-card" style="margin-bottom:8px;">
                      <div class="tfng-q-head">
                        <span class="tfng-q-num">${q.num}</span>
                        <p class="tfng-q-text">${escapeHtml(q.prompt || q.statement || '')}</p>
                      </div>
                      ${opts && opts.length ? `
                        <div class="tfng-choice-group" style="grid-template-columns:repeat(auto-fit,minmax(80px,1fr));">
                          ${opts.map((o) => {
                            const key = typeof o === 'object' ? (o.key ?? o.value) : o;
                            const lbl = typeof o === 'object' ? `${key}. ${o.text ?? o.label ?? ''}` : o;
                            return `<button type="button" class="tfng-choice-btn ${val === key ? 'selected' : ''}" data-c21-rq="${q.num}" data-c21-rval="${escapeHtml(key)}">${escapeHtml(lbl)}</button>`;
                          }).join('')}
                        </div>
                      ` : `
                        <input type="text" class="tfng-note-input" data-c21-rinput="${q.num}" placeholder="Nhập đáp án..." value="${escapeHtml(val)}" />
                      `}
                    </div>
                  `;
                }).join('')}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderResult(stats) {
    const attempt = cState.store.attempts.find((a) => a.id === cState.activeResultId) || cState.store.attempts[0];
    if (!attempt) {
      cState.subtab = 'overview';
      return renderOverview(stats);
    }
    const evalInfo = bandEvaluation(attempt.band, attempt.passageStats || []);

    return `
      <div class="container">
        <div class="page-header" style="margin-bottom:14px;">
          <div>
            <h1>Kết quả & Đánh giá — ${escapeHtml(attempt.title)}</h1>
            <p>Người test: <strong>${escapeHtml(attempt.testerName)}</strong> • Thời gian: ${formatTime(attempt.elapsedSeconds)} • Ngày: ${new Date(attempt.date).toLocaleString('vi-VN')}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" data-c21-tab="overview">← Tổng quan</button>
            <button type="button" class="btn btn-sm btn-primary" data-c21-grade-slot="${attempt.slotId}">Chấm lại đề này</button>
          </div>
        </div>

        ${renderSubnav(stats)}

        <div class="tfng-kpi-row">
          <div class="card card-pad tfng-kpi-card">
            <span class="tfng-kpi-label">Điểm Band Academic</span>
            <strong class="tfng-kpi-value" style="color:var(--primary);font-size:2rem;">${attempt.band.toFixed(1)}</strong>
            <span class="tfng-kpi-sub">${escapeHtml(evalInfo.level)}</span>
          </div>
          <div class="card card-pad tfng-kpi-card">
            <span class="tfng-kpi-label">Điểm thô (Raw Score)</span>
            <strong class="tfng-kpi-value">${attempt.rawScore} / ${attempt.gradedTotal}</strong>
            <span class="tfng-kpi-sub">Độ chính xác ${attempt.accuracy}%</span>
          </div>
          <div class="card card-pad tfng-kpi-card">
            <span class="tfng-kpi-label">Sai / Bỏ trống</span>
            <strong class="tfng-kpi-value">${attempt.wrongCount} / ${attempt.skippedCount}</strong>
            <span class="tfng-kpi-sub">${attempt.wrongCount} câu sai, ${attempt.skippedCount} bỏ trống</span>
          </div>
        </div>

        <div class="tfng-callout" style="margin-bottom:18px;">
          <strong>Nhận xét & Gợi ý cải thiện:</strong><br/>
          ${escapeHtml(evalInfo.advice)}
          ${evalInfo.passageTip ? `<div style="margin-top:6px;">${evalInfo.passageTip}</div>` : ''}
        </div>

        <section class="card card-pad" style="margin-bottom:18px;">
          <h2 class="tfng-h2">Phân tích theo Passage</h2>
          <div class="tfng-trap-chart">
            ${(attempt.passageStats || []).map((p) => `
              <div class="bar-chart-row">
                <div class="bar-label"><strong>${escapeHtml(p.label)}</strong></div>
                <div class="bar-track">
                  <div class="bar-fill" style="width:${p.total > 0 ? Math.max(4, p.pct) : 0}%;background:${p.pct >= 75 ? 'var(--success)' : p.pct >= 50 ? 'var(--warning)' : 'var(--danger)'};"></div>
                </div>
                <div class="bar-stats">${p.correct}/${p.total} (${p.pct}%)</div>
              </div>
            `).join('')}
          </div>
        </section>

        ${Array.isArray(attempt.typeBreakdown) && attempt.typeBreakdown.length ? `
          <section class="card card-pad" style="margin-bottom:18px;">
            <h2 class="tfng-h2">Phân tích theo Dạng câu hỏi</h2>
            <div class="tfng-trap-chart">
              ${attempt.typeBreakdown.map((t) => {
                const label = t.type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
                return `
                  <div class="bar-chart-row">
                    <div class="bar-label"><strong>${escapeHtml(label)}</strong></div>
                    <div class="bar-track">
                      <div class="bar-fill" style="width:${t.total > 0 ? Math.max(4, t.pct) : 0}%;background:${t.pct >= 75 ? 'var(--success)' : t.pct >= 50 ? 'var(--warning)' : 'var(--danger)'};"></div>
                    </div>
                    <div class="bar-stats">${t.correct}/${t.total} (${t.pct}%)</div>
                  </div>
                `;
              }).join('')}
            </div>
          </section>
        ` : ''}

        <section class="card card-pad">
          <h2 class="tfng-h2">Bảng so sánh chi tiết từng câu</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Câu</th>
                  <th>Bài làm của bạn</th>
                  <th>Đáp án chuẩn</th>
                  <th>Kết quả</th>
                  ${(attempt.items || []).some((it) => it.explanation) ? '<th>Giải thích</th>' : ''}
                </tr>
              </thead>
              <tbody>
                ${(attempt.items || []).map((it) => `
                  <tr>
                    <td><strong>${it.num}</strong></td>
                    <td>${it.user ? escapeHtml(it.user) : '<span style="color:var(--text-muted);">—</span>'}</td>
                    <td>${escapeHtml(it.key)}</td>
                    <td>
                      <span class="badge ${it.status === 'correct' ? 'badge-success' : it.status === 'skipped' ? 'badge-neutral' : 'badge-danger'}">
                        ${it.status === 'correct' ? 'Đúng' : it.status === 'skipped' ? 'Bỏ trống' : 'Sai'}
                      </span>
                    </td>
                    ${(attempt.items || []).some((x) => x.explanation) ? `<td style="font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(it.explanation || '')}</td>` : ''}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;
  }

  function bindEvents(main) {
    main.querySelectorAll('[data-c21-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.c21Tab !== 'runner') stopTimer();
        cState.subtab = btn.dataset.c21Tab;
        render(main);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    main.querySelectorAll('[data-c21-grade-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cState.activeSlotId = btn.dataset.c21GradeSlot;
        cState.graderKeys = { ...(cState.store.userKeys[cState.activeSlotId] || {}) };
        cState.subtab = 'grader';
        render(main);
      });
    });

    main.querySelectorAll('[data-c21-import-slot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cState.activeSlotId = btn.dataset.c21ImportSlot;
        cState.subtab = 'import';
        render(main);
      });
    });

    main.querySelectorAll('[data-c21-run]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const slotId = btn.dataset.c21Run;
        const test = cState.store.importedTests[slotId];
        if (!test) return;
        cState.activeSlotId = slotId;
        cState.runnerAnswers = {};
        cState.runnerSectionIdx = 0;
        cState.runnerElapsed = 0;
        cState.runnerRemaining = (test.durationMinutes || 60) * 60;
        cState.runnerPaused = false;
        cState.subtab = 'runner';
        startTimer();
        render(main);
      });
    });

    main.querySelectorAll('[data-c21-view-result]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cState.activeResultId = btn.dataset.c21ViewResult;
        cState.subtab = 'result';
        render(main);
      });
    });

    main.querySelectorAll('[data-c21-del-attempt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cState.store.attempts = cState.store.attempts.filter((a) => a.id !== btn.dataset.c21DelAttempt);
        saveStore();
        render(main);
      });
    });

    document.getElementById('cam21-clear-history')?.addEventListener('click', () => {
      if (typeof window.confirm === 'function' && window.confirm('Xóa toàn bộ lịch sử chấm điểm Cambridge 21?')) {
        cState.store.attempts = [];
        saveStore();
        render(main);
      }
    });

    // Grader controls
    document.getElementById('cam21-slot-select')?.addEventListener('change', (e) => {
      cState.activeSlotId = e.target.value;
      cState.graderKeys = { ...(cState.store.userKeys[cState.activeSlotId] || {}) };
      render(main);
    });
    document.getElementById('cam21-tester-name')?.addEventListener('input', (e) => { cState.graderTesterName = e.target.value; });
    document.getElementById('cam21-minutes')?.addEventListener('input', (e) => { cState.graderMinutes = Number(e.target.value) || 60; });

    main.querySelectorAll('[data-c21-u]').forEach((inp) => {
      inp.addEventListener('input', () => { cState.graderAnswers[Number(inp.dataset.c21U)] = inp.value; });
    });
    main.querySelectorAll('[data-c21-k]').forEach((inp) => {
      inp.addEventListener('input', () => { cState.graderKeys[Number(inp.dataset.c21K)] = inp.value; });
    });

    document.getElementById('cam21-apply-user')?.addEventListener('click', () => {
      const parsed = parseBulkList(document.getElementById('cam21-bulk-user')?.value || '');
      Object.assign(cState.graderAnswers, parsed);
      render(main);
    });
    document.getElementById('cam21-apply-key')?.addEventListener('click', () => {
      const parsed = parseBulkList(document.getElementById('cam21-bulk-key')?.value || '');
      Object.assign(cState.graderKeys, parsed);
      render(main);
    });
    document.getElementById('cam21-clear-grid')?.addEventListener('click', () => {
      cState.graderAnswers = {};
      cState.graderKeys = {};
      render(main);
    });
    document.getElementById('cam21-grade-submit')?.addEventListener('click', () => {
      const mergedKeys = { ...(cState.store.userKeys[cState.activeSlotId] || {}), ...cState.graderKeys };
      cState.store.userKeys[cState.activeSlotId] = mergedKeys;
      saveStore();
      const attempt = gradeAndSaveAttempt({
        slotId: cState.activeSlotId,
        source: 'answer_sheet',
        userAnswers: cState.graderAnswers,
        answerKeys: mergedKeys,
        elapsedSeconds: (Number(cState.graderMinutes) || 60) * 60,
        testerName: cState.graderTesterName
      });
      if (!attempt) {
        window.alert('Vui lòng nhập ít nhất 1 đáp án chuẩn ở cột Đáp án để chấm điểm.');
        return;
      }
      cState.activeResultId = attempt.id;
      cState.subtab = 'result';
      render(main);
    });

    // Import controls
    document.getElementById('cam21-import-slot-select')?.addEventListener('change', (e) => {
      cState.activeSlotId = e.target.value;
      render(main);
    });
    document.getElementById('cam21-download-tpl')?.addEventListener('click', () => {
      downloadTemplate(getSlot(cState.activeSlotId));
    });
    document.getElementById('cam21-file-input')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const ta = document.getElementById('cam21-json-text');
        if (ta) ta.value = String(reader.result || '');
      };
      reader.readAsText(file);
    });
    document.getElementById('cam21-import-save')?.addEventListener('click', () => {
      const msg = document.getElementById('cam21-import-msg');
      try {
        const parsed = JSON.parse(document.getElementById('cam21-json-text')?.value || '');
        if (Array.isArray(parsed)) {
          let importedCount = 0;
          for (let i = 0; i < parsed.length && i < TEST_SLOTS.length; i++) {
            const obj = parsed[i];
            const err = validateImportedTest(obj);
            if (err) {
              if (msg) msg.innerHTML = `<span style="color:var(--danger);font-weight:700;">✗ Đề #${i + 1}: ${escapeHtml(err)}</span>`;
              return;
            }
            const num = Number(obj.number);
            const targetSlot = (num >= 1 && num <= 4) ? TEST_SLOTS[num - 1] : TEST_SLOTS[i];
            cState.store.importedTests[targetSlot.id] = obj;
            importedCount++;
          }
          if (importedCount === 0) {
            if (msg) msg.innerHTML = '<span style="color:var(--danger);font-weight:700;">✗ Mảng JSON trống.</span>';
            return;
          }
          saveStore();
          cState.subtab = 'overview';
          render(main);
          return;
        }
        const err = validateImportedTest(parsed);
        if (err) {
          if (msg) msg.innerHTML = `<span style="color:var(--danger);font-weight:700;">✗ ${escapeHtml(err)}</span>`;
          return;
        }
        cState.store.importedTests[cState.activeSlotId] = parsed;
        saveStore();
        if (msg) msg.innerHTML = '<span style="color:var(--success);font-weight:700;">✓ Đã lưu đề thành công vào trình duyệt!</span>';
        render(main);
      } catch (ex) {
        if (msg) msg.innerHTML = `<span style="color:var(--danger);font-weight:700;">✗ Lỗi cú pháp JSON: ${escapeHtml(ex.message)}</span>`;
      }
    });
    document.getElementById('cam21-import-delete')?.addEventListener('click', () => {
      delete cState.store.importedTests[cState.activeSlotId];
      saveStore();
      render(main);
    });

    // Runner controls
    document.getElementById('cam21-exit-runner')?.addEventListener('click', () => {
      stopTimer();
      cState.subtab = 'overview';
      render(main);
    });
    document.getElementById('cam21-pause-btn')?.addEventListener('click', () => {
      cState.runnerPaused = !cState.runnerPaused;
      render(main);
    });
    main.querySelectorAll('[data-c21-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cState.runnerSectionIdx = Number(btn.dataset.c21Sec);
        render(main);
      });
    });
    main.querySelectorAll('[data-c21-rq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cState.runnerAnswers[Number(btn.dataset.c21Rq)] = btn.dataset.c21Rval;
        const grp = btn.closest('.tfng-choice-group');
        if (grp) grp.querySelectorAll('.tfng-choice-btn').forEach((b) => b.classList.toggle('selected', b.dataset.c21Rval === btn.dataset.c21Rval));
      });
    });
    main.querySelectorAll('[data-c21-rinput]').forEach((inp) => {
      inp.addEventListener('input', () => { cState.runnerAnswers[Number(inp.dataset.c21Rinput)] = inp.value; });
    });
    document.getElementById('cam21-runner-submit')?.addEventListener('click', () => {
      stopTimer();
      const test = cState.store.importedTests[cState.activeSlotId];
      if (!test) return;
      const keys = {};
      const explanations = {};
      const typeMap = {};
      for (const s of test.sections) {
        for (const g of s.groups) {
          for (const q of g.questions) {
            keys[q.num] = Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.length
              ? [q.answer, ...q.acceptedAnswers].join(' / ')
              : String(q.answer);
            if (q.explanation) explanations[q.num] = q.explanation;
            if (g.type) typeMap[q.num] = g.type;
          }
        }
      }
      const attempt = gradeAndSaveAttempt({
        slotId: cState.activeSlotId,
        source: 'json_runner',
        userAnswers: cState.runnerAnswers,
        answerKeys: keys,
        elapsedSeconds: cState.runnerElapsed,
        testerName: cState.graderTesterName,
        explanations,
        typeMap
      });
      if (attempt) {
        cState.activeResultId = attempt.id;
        cState.subtab = 'result';
      } else {
        cState.subtab = 'overview';
      }
      render(main);
    });
  }

  function render(main) {
    cState.container = main;
    const stats = computeDashboardStats();
    if (cState.subtab === 'overview') main.innerHTML = renderOverview(stats);
    else if (cState.subtab === 'grader') main.innerHTML = renderGrader(stats);
    else if (cState.subtab === 'import') main.innerHTML = renderImport(stats);
    else if (cState.subtab === 'runner') main.innerHTML = renderRunner();
    else main.innerHTML = renderResult(stats);
    bindEvents(main);
  }

  window.IELTS_CAM21_UI = {
    render,
    stopTimer,
    rawToBand
  };
})();
