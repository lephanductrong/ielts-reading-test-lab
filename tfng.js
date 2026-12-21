/* =========================================================
   IELTS Reading Test Lab — Band 8 True/False/Not Given Module
   Self-contained section: Strategy Guide + 15 Interactive Tests
   + Trap Analytics (localStorage persisted)
   ========================================================= */
(function () {
  'use strict';

  const STORAGE_KEY = 'ielts_tfng_band8_progress_v1';

  const tfngState = {
    subtab: 'guide', // 'guide' | 'tests' | 'runner'
    levelFilter: 'all', // 'all' | 'basic' | 'medium' | 'hard'
    activeSetId: null,
    answers: {}, // { [qNum]: 'TRUE' | 'FALSE' | 'NOT GIVEN' }
    notes: {}, // { [qNum]: string }
    submitted: false,
    remainingSeconds: 0,
    elapsedSeconds: 0,
    paused: false,
    timerId: null,
    container: null,
    progress: loadProgress()
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            bestBySet: parsed.bestBySet || {},
            lastBySet: parsed.lastBySet || {},
            history: Array.isArray(parsed.history) ? parsed.history : [],
            trapMistakes: parsed.trapMistakes || {}
          };
        }
      }
    } catch (_) {}
    return { bestBySet: {}, lastBySet: {}, history: [], trapMistakes: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tfngState.progress));
    } catch (_) {}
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

  function getData() {
    return window.IELTS_TFNG_BAND8 || null;
  }

  function getTrap(num) {
    const data = getData();
    if (!data || !num) return null;
    return data.guide.traps.find((t) => t.num === Number(num)) || null;
  }

  function stopTimer() {
    if (tfngState.timerId) {
      clearInterval(tfngState.timerId);
      tfngState.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    tfngState.timerId = setInterval(() => {
      if (tfngState.paused || tfngState.submitted || tfngState.subtab !== 'runner') return;
      tfngState.elapsedSeconds++;
      if (tfngState.remainingSeconds > 0) {
        tfngState.remainingSeconds--;
      }
      const el = document.getElementById('tfng-timer-text');
      const wrap = document.getElementById('tfng-timer-pill');
      if (el) el.textContent = formatTime(tfngState.remainingSeconds);
      if (wrap) {
        wrap.classList.toggle('warning', tfngState.remainingSeconds <= 120 && tfngState.remainingSeconds > 30);
        wrap.classList.toggle('danger', tfngState.remainingSeconds <= 30);
      }
    }, 1000);
  }

  function startSet(setId, reviewLast) {
    const data = getData();
    if (!data) return;
    const set = data.sets.find((s) => s.id === setId);
    if (!set) return;

    tfngState.activeSetId = set.id;
    tfngState.subtab = 'runner';
    tfngState.paused = false;

    const last = reviewLast ? tfngState.progress.lastBySet[set.id] : null;
    if (last) {
      tfngState.answers = { ...(last.answers || {}) };
      tfngState.notes = { ...(last.notes || {}) };
      tfngState.submitted = true;
      tfngState.elapsedSeconds = last.elapsedSeconds || 0;
      tfngState.remainingSeconds = Math.max(0, set.suggestedMinutes * 60 - tfngState.elapsedSeconds);
      stopTimer();
    } else {
      tfngState.answers = {};
      tfngState.notes = {};
      tfngState.submitted = false;
      tfngState.elapsedSeconds = 0;
      tfngState.remainingSeconds = set.suggestedMinutes * 60;
      startTimer();
    }

    if (tfngState.container) {
      render(tfngState.container);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function submitCurrentSet() {
    const data = getData();
    const set = data?.sets.find((s) => s.id === tfngState.activeSetId);
    if (!set || tfngState.submitted) return;

    stopTimer();
    tfngState.submitted = true;

    let correct = 0;
    const missedTraps = {};
    for (const q of set.questions) {
      const userAns = tfngState.answers[q.num] || '';
      if (userAns === q.answer) {
        correct++;
      } else if (q.trap) {
        missedTraps[q.trap] = (missedTraps[q.trap] || 0) + 1;
        tfngState.progress.trapMistakes[q.trap] = (tfngState.progress.trapMistakes[q.trap] || 0) + 1;
      }
    }

    const total = set.questions.length;
    const pct = Math.round((correct / total) * 100);
    const attempt = {
      setId: set.id,
      setNum: set.num,
      title: set.title,
      level: set.level,
      correct,
      total,
      pct,
      elapsedSeconds: tfngState.elapsedSeconds,
      answers: { ...tfngState.answers },
      notes: { ...tfngState.notes },
      missedTraps,
      date: new Date().toISOString()
    };

    const prevBest = tfngState.progress.bestBySet[set.id];
    if (!prevBest || correct > prevBest.correct || (correct === prevBest.correct && attempt.elapsedSeconds < prevBest.elapsedSeconds)) {
      tfngState.progress.bestBySet[set.id] = { correct, total, pct, elapsedSeconds: attempt.elapsedSeconds };
    }
    tfngState.progress.lastBySet[set.id] = attempt;
    tfngState.progress.history.unshift(attempt);
    if (tfngState.progress.history.length > 100) {
      tfngState.progress.history = tfngState.progress.history.slice(0, 100);
    }
    saveProgress();

    if (tfngState.container) {
      render(tfngState.container);
    }
  }

  function resetProgress() {
    tfngState.progress = { bestBySet: {}, lastBySet: {}, history: [], trapMistakes: {} };
    saveProgress();
    if (tfngState.container) render(tfngState.container);
  }

  function computeStats(data) {
    const completedCount = Object.keys(tfngState.progress.bestBySet).length;
    let totalCorrect = 0;
    let totalQuestions = 0;
    for (const s of data.sets) {
      const b = tfngState.progress.bestBySet[s.id];
      if (b) {
        totalCorrect += b.correct;
        totalQuestions += b.total;
      }
    }
    const avgPct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    const trapRanking = data.guide.traps.map((t) => ({
      ...t,
      count: Number(tfngState.progress.trapMistakes[t.num] || 0)
    })).sort((a, b) => b.count - a.count);

    const topTrap = trapRanking[0] && trapRanking[0].count > 0 ? trapRanking[0] : null;
    const nextSet = data.sets.find((s) => !tfngState.progress.bestBySet[s.id]) || data.sets[0];

    return { completedCount, totalCorrect, totalQuestions, avgPct, trapRanking, topTrap, nextSet };
  }

  function renderSubnav(data, stats) {
    return `
      <div class="tfng-subnav">
        <button type="button" class="tfng-tab ${tfngState.subtab === 'guide' ? 'active' : ''}" data-tfng-tab="guide">
          📘 Chiến thuật Band 8
        </button>
        <button type="button" class="tfng-tab ${tfngState.subtab === 'tests' ? 'active' : ''}" data-tfng-tab="tests">
          📝 15 đề luyện tập (${stats.completedCount}/${data.sets.length})
        </button>
        ${tfngState.activeSetId ? `
          <button type="button" class="tfng-tab ${tfngState.subtab === 'runner' ? 'active' : ''}" data-tfng-tab="runner">
            ✏️ Đang làm: Đề ${escapeHtml(data.sets.find((s) => s.id === tfngState.activeSetId)?.num || '')}
          </button>
        ` : ''}
      </div>
    `;
  }

  function renderGuideView(data, stats) {
    const g = data.guide;
    return `
      <div class="container">
        <div class="tfng-hero card card-pad">
          <div class="tfng-hero-content">
            <span class="badge badge-primary" style="margin-bottom:10px;">Chuyên đề ôn luyện • True / False / Not Given</span>
            <h1>${escapeHtml(data.title)}</h1>
            <p class="tfng-hero-lead">${escapeHtml(g.intro)}</p>
            <div class="tfng-hero-actions">
              <button type="button" class="btn btn-primary" id="tfng-start-next-btn">
                ${stats.completedCount > 0 ? `Luyện tiếp: Đề ${stats.nextSet.num} (${escapeHtml(stats.nextSet.title)})` : 'Bắt đầu ngay: Đề 1'}
              </button>
              <button type="button" class="btn" id="tfng-go-tests-btn">
                Xem danh sách 15 đề (${stats.completedCount}/15 đã làm)
              </button>
            </div>
          </div>
          <div class="tfng-hero-stats">
            <div class="tfng-mini-stat">
              <span class="tfng-mini-val">15</span>
              <span class="tfng-mini-lbl">Đề luyện tập</span>
            </div>
            <div class="tfng-mini-stat">
              <span class="tfng-mini-val">95</span>
              <span class="tfng-mini-lbl">Câu hỏi TFNG</span>
            </div>
            <div class="tfng-mini-stat">
              <span class="tfng-mini-val">7</span>
              <span class="tfng-mini-lbl">Bẫy hay mắc</span>
            </div>
            <div class="tfng-mini-stat">
              <span class="tfng-mini-val">${stats.completedCount > 0 ? `${stats.avgPct}%` : '—'}</span>
              <span class="tfng-mini-lbl">Độ chính xác</span>
            </div>
          </div>
        </div>

        ${renderSubnav(data, stats)}

        <div class="tfng-section-grid">
          <section class="card card-pad">
            <h2 class="tfng-h2">Hiểu đúng ba đáp án</h2>
            <div class="tfng-def-list">
              ${g.definitions.map((d) => `
                <div class="tfng-def-item tfng-def-${d.color}">
                  <span class="tfng-ans-pill tfng-ans-${d.color}">${escapeHtml(d.label)}</span>
                  <p>${escapeHtml(d.text)}</p>
                </div>
              `).join('')}
            </div>
            <div class="tfng-callout">
              <strong>Câu hỏi vàng cần tự hỏi mỗi lần:</strong><br/>
              ${escapeHtml(g.keyQuestion)}
            </div>
          </section>

          <section class="card card-pad">
            <h2 class="tfng-h2">Quy trình 5 bước cho mỗi câu</h2>
            <ol class="tfng-steps-list">
              ${g.steps.map((st, idx) => `
                <li>
                  <span class="tfng-step-num">${idx + 1}</span>
                  <span>${escapeHtml(st)}</span>
                </li>
              `).join('')}
            </ol>
          </section>
        </div>

        <section class="card card-pad" style="margin-top:20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
            <h2 class="tfng-h2" style="margin:0;">Bảy bẫy học sinh hay mắc</h2>
            ${stats.topTrap ? `<span class="badge badge-danger">Bẫy bạn hay sai nhất: #${stats.topTrap.num} (${stats.topTrap.count} lần)</span>` : `<span class="badge badge-neutral">Làm bài để hệ thống tự thống kê bẫy hay sai</span>`}
          </div>
          <div class="tfng-traps-grid">
            ${g.traps.map((t) => {
              const count = Number(tfngState.progress.trapMistakes[t.num] || 0);
              return `
                <div class="tfng-trap-card ${count > 0 ? 'has-mistake' : ''}">
                  <div class="tfng-trap-head">
                    <span class="tfng-trap-num">Bẫy ${t.num}</span>
                    ${count > 0 ? `<span class="tfng-trap-count">Sai ${count} lần</span>` : ''}
                  </div>
                  <h3>${escapeHtml(t.title)}</h3>
                  <p>${escapeHtml(t.detail)}</p>
                </div>
              `;
            }).join('')}
          </div>
        </section>

        <section class="card card-pad" style="margin-top:20px;">
          <h2 class="tfng-h2">Cách dùng 15 đề trong tài liệu</h2>
          <ul class="tfng-usage-list">
            ${g.usage.map((u) => `<li>${escapeHtml(u)}</li>`).join('')}
          </ul>
          <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-tfng-start="tfng-1">Bắt đầu Đề 1 (Cơ bản)</button>
            <button type="button" class="btn" data-tfng-start="tfng-6">Thử Đề 6 (Trung bình)</button>
            <button type="button" class="btn" data-tfng-start="tfng-11">Thử Đề 11 (Khó)</button>
          </div>
        </section>
      </div>
    `;
  }

  function renderTestsView(data, stats) {
    const filtered = data.sets.filter((s) => tfngState.levelFilter === 'all' || s.level === tfngState.levelFilter);
    const maxTrapCount = Math.max(1, ...stats.trapRanking.map((t) => t.count));

    return `
      <div class="container">
        <div class="page-header" style="margin-bottom:14px;">
          <div>
            <h1>Luyện tập 15 đề True/False/Not Given</h1>
            <p>Cơ bản (Đề 1–5) • Trung bình (Đề 6–10) • Khó (Đề 11–15) — Có chấm điểm, giải thích & phân tích 7 bẫy.</p>
          </div>
          ${stats.completedCount > 0 ? `
            <button type="button" class="btn btn-sm btn-ghost" id="tfng-reset-progress-btn" style="color:var(--danger);">
              Xóa tiến độ TFNG
            </button>
          ` : ''}
        </div>

        ${renderSubnav(data, stats)}

        <div class="tfng-kpi-row">
          <div class="card card-pad tfng-kpi-card">
            <span class="tfng-kpi-label">Tiến độ hoàn thành</span>
            <strong class="tfng-kpi-value">${stats.completedCount} / ${data.sets.length}</strong>
            <span class="tfng-kpi-sub">đề đã nộp bài</span>
          </div>
          <div class="card card-pad tfng-kpi-card">
            <span class="tfng-kpi-label">Độ chính xác (tốt nhất)</span>
            <strong class="tfng-kpi-value">${stats.totalQuestions > 0 ? `${stats.avgPct}%` : '—'}</strong>
            <span class="tfng-kpi-sub">${stats.totalCorrect}/${stats.totalQuestions} câu đúng</span>
          </div>
          <div class="card card-pad tfng-kpi-card">
            <span class="tfng-kpi-label">Bẫy hay mắc nhất</span>
            <strong class="tfng-kpi-value" style="font-size:1.15rem;">${stats.topTrap ? `Bẫy #${stats.topTrap.num}: ${escapeHtml(stats.topTrap.title)}` : 'Chưa có'}</strong>
            <span class="tfng-kpi-sub">${stats.topTrap ? `Đã sai ${stats.topTrap.count} lần` : 'Hoàn thành bài để phân tích'}</span>
          </div>
        </div>

        <div class="tfng-filter-bar">
          <button type="button" class="filter-chip ${tfngState.levelFilter === 'all' ? 'active' : ''}" data-tfng-level="all">Tất cả (15)</button>
          <button type="button" class="filter-chip ${tfngState.levelFilter === 'basic' ? 'active' : ''}" data-tfng-level="basic">Cơ bản (Đề 1–5)</button>
          <button type="button" class="filter-chip ${tfngState.levelFilter === 'medium' ? 'active' : ''}" data-tfng-level="medium">Trung bình (Đề 6–10)</button>
          <button type="button" class="filter-chip ${tfngState.levelFilter === 'hard' ? 'active' : ''}" data-tfng-level="hard">Khó (Đề 11–15)</button>
        </div>

        <div class="tests-grid">
          ${filtered.map((s) => {
            const best = tfngState.progress.bestBySet[s.id];
            const levelClass = s.level === 'basic' ? 'badge-success' : s.level === 'medium' ? 'badge-warning' : 'badge-danger';
            return `
              <div class="card card-pad tfng-set-card">
                <div class="tfng-set-top">
                  <span class="badge ${levelClass}">${escapeHtml(s.levelLabel)}</span>
                  <span class="tfng-set-meta">${s.questions.length} câu • ~${s.suggestedMinutes} phút</span>
                </div>
                <h3 class="tfng-set-title">Đề ${s.num}. ${escapeHtml(s.title)}</h3>
                ${best ? `
                  <div class="tfng-set-score">
                    <span>Điểm cao nhất: <strong>${best.correct}/${best.total}</strong> (${best.pct}%)</span>
                    <span class="tfng-mini-time">⏱ ${formatTime(best.elapsedSeconds)}</span>
                  </div>
                ` : `
                  <p class="tfng-set-unstarted">Chưa làm bài này</p>
                `}
                <div class="tfng-set-actions">
                  <button type="button" class="btn btn-sm btn-primary" data-tfng-start="${escapeHtml(s.id)}">
                    ${best ? 'Làm lại' : 'Bắt đầu làm'}
                  </button>
                  ${best ? `
                    <button type="button" class="btn btn-sm" data-tfng-review="${escapeHtml(s.id)}">
                      Xem lại đáp án
                    </button>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <section class="card card-pad" style="margin-top:24px;">
          <h2 class="tfng-h2">Thống kê 7 bẫy hay mắc</h2>
          <p style="color:var(--text-secondary);margin-top:-6px;margin-bottom:14px;">
            Mỗi câu trả lời sai hoặc bỏ trống có gắn bẫy sẽ được tự động cộng dồn vào đây để bạn biết mình cần sửa đúng điểm nào.
          </p>
          <div class="tfng-trap-chart">
            ${stats.trapRanking.map((t) => {
              const width = t.count > 0 ? Math.max(6, Math.round((t.count / maxTrapCount) * 100)) : 0;
              return `
                <div class="bar-chart-row">
                  <div class="bar-label"><strong>Bẫy ${t.num}.</strong> ${escapeHtml(t.title)}</div>
                  <div class="bar-track">
                    <div class="bar-fill ${t.count > 0 ? 'fill-danger' : ''}" style="width:${width}%;"></div>
                  </div>
                  <div class="bar-stats">${t.count} lần sai</div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderRunnerView(data, stats) {
    const set = data.sets.find((s) => s.id === tfngState.activeSetId);
    if (!set) {
      tfngState.subtab = 'tests';
      return renderTestsView(data, stats);
    }

    const idx = data.sets.findIndex((s) => s.id === set.id);
    const prevSet = idx > 0 ? data.sets[idx - 1] : null;
    const nextSet = idx < data.sets.length - 1 ? data.sets[idx + 1] : null;
    const answeredCount = set.questions.filter((q) => tfngState.answers[q.num]).length;

    let correctCount = 0;
    if (tfngState.submitted) {
      for (const q of set.questions) {
        if (tfngState.answers[q.num] === q.answer) correctCount++;
      }
    }
    const levelClass = set.level === 'basic' ? 'badge-success' : set.level === 'medium' ? 'badge-warning' : 'badge-danger';

    return `
      <div class="tfng-runner-shell">
        <div class="tfng-runner-bar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="tfng-back-tests-btn">← Danh sách 15 đề</button>
            <span class="badge ${levelClass}">${escapeHtml(set.levelLabel)}</span>
            <strong>Đề ${set.num}. ${escapeHtml(set.title)}</strong>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            ${!tfngState.submitted ? `
              <div class="runner-timer-pill ${tfngState.paused ? 'paused' : ''}" id="tfng-timer-pill" title="Thời gian gợi ý">
                <span class="timer-dot"></span>
                <span id="tfng-timer-text">${formatTime(tfngState.remainingSeconds)}</span>
                <button type="button" class="icon-mini-btn" id="tfng-pause-btn" title="Tạm dừng / Tiếp tục">${tfngState.paused ? '▶' : '⏸'}</button>
              </div>
              <span class="tfng-progress-pill">${answeredCount}/${set.questions.length} câu</span>
              <button type="button" class="btn btn-sm btn-primary" id="tfng-submit-btn">Nộp bài & Chấm điểm</button>
            ` : `
              <span class="badge ${correctCount === set.questions.length ? 'badge-success' : 'badge-primary'}" style="font-size:0.9rem;">
                Kết quả: ${correctCount}/${set.questions.length} (${Math.round((correctCount / set.questions.length) * 100)}%) • ${formatTime(tfngState.elapsedSeconds)}
              </span>
              <button type="button" class="btn btn-sm" id="tfng-retry-btn">Làm lại đề này</button>
              ${nextSet ? `<button type="button" class="btn btn-sm btn-primary" data-tfng-start="${escapeHtml(nextSet.id)}">Đề tiếp theo →</button>` : ''}
            `}
          </div>
        </div>

        <div class="tfng-split">
          <div class="tfng-pane tfng-passage-pane">
            <div class="tfng-passage-head">
              <span class="tfng-passage-kicker">READING PASSAGE • ĐỀ ${set.num} / ${data.sets.length}</span>
              <h2>${escapeHtml(set.title)}</h2>
            </div>
            <div class="tfng-passage-body">
              ${set.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
            </div>
          </div>

          <div class="tfng-pane tfng-questions-pane">
            <div class="tfng-instructions">
              ${escapeHtml(data.generalInstructions)}
            </div>

            ${tfngState.submitted ? `
              <div class="tfng-result-banner ${correctCount >= set.questions.length - 1 ? 'good' : 'needs-work'}">
                <div>
                  <strong>Điểm số: ${correctCount} / ${set.questions.length} câu đúng (${Math.round((correctCount / set.questions.length) * 100)}%)</strong>
                  <div style="font-size:0.88rem;opacity:0.9;margin-top:2px;">
                    Thời gian làm bài: ${formatTime(tfngState.elapsedSeconds)} (Gợi ý: ${set.suggestedMinutes} phút)
                  </div>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  ${prevSet ? `<button type="button" class="btn btn-sm" data-tfng-start="${escapeHtml(prevSet.id)}">← Đề ${prevSet.num}</button>` : ''}
                  ${nextSet ? `<button type="button" class="btn btn-sm btn-primary" data-tfng-start="${escapeHtml(nextSet.id)}">Đề ${nextSet.num} →</button>` : ''}
                </div>
              </div>
            ` : ''}

            <div class="tfng-q-list">
              ${set.questions.map((q) => {
                const userAns = tfngState.answers[q.num] || '';
                const isCorrect = tfngState.submitted && userAns === q.answer;
                const isWrong = tfngState.submitted && userAns !== q.answer;
                const trap = getTrap(q.trap);
                const opts = ['TRUE', 'FALSE', 'NOT GIVEN'];
                return `
                  <div class="tfng-q-card ${isCorrect ? 'is-correct' : isWrong ? 'is-wrong' : ''}">
                    <div class="tfng-q-head">
                      <span class="tfng-q-num">${q.num}</span>
                      <p class="tfng-q-text">${escapeHtml(q.statement)}</p>
                    </div>
                    <div class="tfng-choice-group" role="radiogroup" aria-label="Câu ${q.num}">
                      ${opts.map((opt) => {
                        const selected = userAns === opt;
                        const isRightOpt = tfngState.submitted && opt === q.answer;
                        let cls = 'tfng-choice-btn';
                        if (selected) cls += ' selected';
                        if (tfngState.submitted && isRightOpt) cls += ' correct-opt';
                        if (tfngState.submitted && selected && !isRightOpt) cls += ' wrong-opt';
                        return `
                          <button type="button" class="${cls}" data-tfng-q="${q.num}" data-tfng-val="${opt}" ${tfngState.submitted ? 'disabled' : ''}>
                            ${opt}
                          </button>
                        `;
                      }).join('')}
                    </div>

                    <div class="tfng-note-wrap">
                      <input
                        type="text"
                        class="tfng-note-input"
                        data-tfng-note="${q.num}"
                        placeholder="Ghi bằng chứng trong bài (tùy chọn, hoặc với NG: bài chỉ nói..., không nói...)"
                        value="${escapeHtml(tfngState.notes[q.num] || '')}"
                        ${tfngState.submitted ? 'disabled' : ''}
                      />
                    </div>

                    ${tfngState.submitted ? `
                      <div class="tfng-feedback">
                        <div class="tfng-feedback-head">
                          <span class="${isCorrect ? 'fb-ok' : 'fb-err'}">
                            ${isCorrect ? '✓ Chính xác' : userAns ? `✗ Sai (bạn chọn ${userAns})` : '○ Bỏ trống'}
                            — Đáp án: <strong>${q.answer}</strong>
                          </span>
                          ${trap ? `<span class="tfng-trap-badge" title="${escapeHtml(trap.detail)}">Bẫy ${trap.num}: ${escapeHtml(trap.title)}</span>` : ''}
                        </div>
                        <p class="tfng-feedback-text">${escapeHtml(q.explanation)}</p>
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>

            ${!tfngState.submitted ? `
              <div style="margin-top:18px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
                <span style="color:var(--text-muted);font-size:0.88rem;">Đã trả lời ${answeredCount}/${set.questions.length} câu</span>
                <button type="button" class="btn btn-primary" id="tfng-submit-bottom-btn">Nộp bài & Chấm điểm</button>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  function bindEvents(main) {
    main.querySelectorAll('[data-tfng-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.tfngTab;
        if (nextTab !== 'runner') stopTimer();
        else if (!tfngState.submitted && tfngState.activeSetId) startTimer();
        tfngState.subtab = nextTab;
        render(main);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    main.querySelectorAll('[data-tfng-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tfngState.levelFilter = btn.dataset.tfngLevel;
        render(main);
      });
    });

    main.querySelectorAll('[data-tfng-start]').forEach((btn) => {
      btn.addEventListener('click', () => startSet(btn.dataset.tfngStart, false));
    });

    main.querySelectorAll('[data-tfng-review]').forEach((btn) => {
      btn.addEventListener('click', () => startSet(btn.dataset.tfngReview, true));
    });

    document.getElementById('tfng-start-next-btn')?.addEventListener('click', () => {
      const data = getData();
      if (!data) return;
      const stats = computeStats(data);
      startSet(stats.nextSet.id, false);
    });

    document.getElementById('tfng-go-tests-btn')?.addEventListener('click', () => {
      tfngState.subtab = 'tests';
      render(main);
    });

    document.getElementById('tfng-back-tests-btn')?.addEventListener('click', () => {
      stopTimer();
      tfngState.subtab = 'tests';
      render(main);
    });

    document.getElementById('tfng-pause-btn')?.addEventListener('click', () => {
      tfngState.paused = !tfngState.paused;
      render(main);
    });

    document.getElementById('tfng-submit-btn')?.addEventListener('click', submitCurrentSet);
    document.getElementById('tfng-submit-bottom-btn')?.addEventListener('click', submitCurrentSet);

    document.getElementById('tfng-retry-btn')?.addEventListener('click', () => {
      if (tfngState.activeSetId) startSet(tfngState.activeSetId, false);
    });

    document.getElementById('tfng-reset-progress-btn')?.addEventListener('click', () => {
      if (typeof window.confirm === 'function' && window.confirm('Bạn có chắc muốn xóa toàn bộ tiến độ và thống kê bẫy TFNG?')) {
        resetProgress();
      }
    });

    main.querySelectorAll('[data-tfng-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (tfngState.submitted) return;
        const qNum = Number(btn.dataset.tfngQ);
        const val = btn.dataset.tfngVal;
        tfngState.answers[qNum] = val;
        // Update UI in-place for snappy feel without losing input focus
        const group = btn.closest('.tfng-choice-group');
        if (group) {
          group.querySelectorAll('.tfng-choice-btn').forEach((b) => {
            b.classList.toggle('selected', b.dataset.tfngVal === val);
          });
        }
        const data = getData();
        const set = data?.sets.find((s) => s.id === tfngState.activeSetId);
        if (set) {
          const answeredCount = set.questions.filter((q) => tfngState.answers[q.num]).length;
          const pill = main.querySelector('.tfng-progress-pill');
          if (pill) pill.textContent = `${answeredCount}/${set.questions.length} câu`;
        }
      });
    });

    main.querySelectorAll('[data-tfng-note]').forEach((input) => {
      input.addEventListener('input', () => {
        tfngState.notes[Number(input.dataset.tfngNote)] = input.value;
      });
    });
  }

  function render(main) {
    tfngState.container = main;
    const data = getData();
    if (!data) {
      main.innerHTML = '<div class="container"><div class="card card-pad"><p>Chưa tải được dữ liệu chuyên đề TFNG.</p></div></div>';
      return;
    }

    const stats = computeStats(data);
    if (tfngState.subtab === 'guide') {
      main.innerHTML = renderGuideView(data, stats);
    } else if (tfngState.subtab === 'tests') {
      main.innerHTML = renderTestsView(data, stats);
    } else {
      main.innerHTML = renderRunnerView(data, stats);
    }
    bindEvents(main);
  }

  window.IELTS_TFNG_UI = {
    render,
    stopTimer
  };
})();
