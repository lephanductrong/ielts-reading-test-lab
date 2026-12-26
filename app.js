/* =========================================================
   IELTS Reading Test Lab — Main Application (Zero-dependency)
   ========================================================= */
(function () {
  'use strict';

  const STORAGE_KEYS = {
    history: 'ielts_reading_history_v1',
    draft: 'ielts_reading_draft_v1',
    customTests: 'ielts_reading_custom_tests_v1',
    theme: 'ielts_reading_theme_v1',
    fontSize: 'ielts_reading_font_size_v1',
    testerName: 'ielts_reading_tester_name_v1'
  };

  // Public Supabase scoreboard config (publishable key only — RLS enforced)
  const SUPABASE_CONFIG = {
    url: 'https://jhbeemhklnwnwshnhuyz.supabase.co',
    publishableKey: 'sb_publishable_G0-i6tEaQnNDziKTwk22Vw_osL8zMTf',
    table: 'test_attempts',
    testsTable: 'custom_tests'
  };

  // Official IELTS Academic Reading Band Score Conversion (raw / 40)
  const BAND_TABLE = [
    { min: 39, max: 40, band: 9.0 },
    { min: 37, max: 38, band: 8.5 },
    { min: 35, max: 36, band: 8.0 },
    { min: 33, max: 34, band: 7.5 },
    { min: 30, max: 32, band: 7.0 },
    { min: 27, max: 29, band: 6.5 },
    { min: 23, max: 26, band: 6.0 },
    { min: 19, max: 22, band: 5.5 },
    { min: 15, max: 18, band: 5.0 },
    { min: 13, max: 14, band: 4.5 },
    { min: 10, max: 12, band: 4.0 },
    { min: 8, max: 9, band: 3.5 },
    { min: 6, max: 7, band: 3.0 },
    { min: 4, max: 5, band: 2.5 },
    { min: 2, max: 3, band: 2.0 },
    { min: 1, max: 1, band: 1.0 },
    { min: 0, max: 0, band: 0.0 }
  ];

  // =========================================================
  // Core Pure Logic (exported for Node.js verification)
  // =========================================================
  function getBandScore(rawScore, totalQuestions) {
    const total = Number(totalQuestions) || 40;
    const raw = Math.max(0, Number(rawScore) || 0);
    // For single-section practice, scale proportionally to 40
    const scaled = total === 40 ? raw : Math.round((raw / total) * 40);
    for (const row of BAND_TABLE) {
      if (scaled >= row.min && scaled <= row.max) return row.band;
    }
    return 0.0;
  }

  function normalizeAnswer(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .toLowerCase()
      .replace(/[\u2018\u2019\u201A\u201B`]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2010-\u2015]/g, '-')
      .replace(/[.,;:!?()"']/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function countWords(str) {
    const cleaned = String(str || '').trim();
    if (!cleaned) return 0;
    return cleaned.split(/\s+/).filter(Boolean).length;
  }

  function parseMaxWords(wordLimitText) {
    if (!wordLimitText) return null;
    const t = String(wordLimitText).toUpperCase();
    if (t.includes('ONE WORD')) return 1;
    if (t.includes('TWO WORDS')) return 2;
    if (t.includes('THREE WORDS')) return 3;
    if (t.includes('FOUR WORDS')) return 4;
    const m = t.match(/\b(\d+)\s+WORDS?\b/);
    return m ? Number(m[1]) : null;
  }

  function getActiveSections(test, sectionNum) {
    if (!test) return [];
    if (sectionNum === null || sectionNum === undefined) return test.sections;
    return test.sections.filter((s) => s.number === Number(sectionNum));
  }

  // Extract clean option key & display text from { key, text }, "B: Text", "A. Text", or plain "TRUE"
  function parseOptionItem(opt) {
    if (opt && typeof opt === 'object') {
      const k = String(opt.key ?? opt.value ?? '').trim();
      const t = String(opt.text ?? opt.label ?? '').trim();
      return {
        key: k,
        text: t,
        isObject: true
      };
    }
    const raw = String(opt ?? '').trim();
    const m = raw.match(/^([A-Za-z]|(?:i{1,3}|iv|vi{0,3}|ix|x{1,2}))\s*[:.)\u2013\u2014-]\s+(.+)$/i);
    if (m) {
      return {
        key: m[1].trim(),
        text: m[2].trim(),
        raw,
        isObject: false
      };
    }
    return {
      key: raw,
      text: '',
      raw,
      isObject: false
    };
  }

  function extractOptionKeyFromValue(raw) {
    const s = String(raw ?? '').trim();
    const m = s.match(/^([A-Za-z]|(?:i{1,3}|iv|vi{0,3}|ix|x{1,2}))\s*[:.)\u2013\u2014-]\s+.+$/i);
    return m ? m[1].toLowerCase() : null;
  }

  function parseKeyList(str) {
    const s = String(str ?? '').trim().toLowerCase();
    if (!s) return null;
    // Match comma-separated single letters or roman numerals like "a,d,e" or "a, d, e"
    if (/^[a-z](?:\s*[,;/]\s*[a-z])+$/.test(s)) {
      return Array.from(new Set(s.split(/\s*[,;/]\s*/).filter(Boolean))).sort().join(',');
    }
    return null;
  }

  function checkAnswerMatch(userRaw, question) {
    const normUser = normalizeAnswer(userRaw);
    if (!normUser) return false;
    const accepted = Array.isArray(question.acceptedAnswers) && question.acceptedAnswers.length
      ? question.acceptedAnswers
      : [question.answer];
    // Always include primary answer as well
    const allAccepted = new Set(accepted.map(normalizeAnswer));
    allAccepted.add(normalizeAnswer(question.answer));
    if (allAccepted.has(normUser)) return true;

    // If user value is a prefixed option string (e.g. "B: Why AI may not..."), compare its leading key ("b")
    const extractedKey = extractOptionKeyFromValue(userRaw);
    if (extractedKey && allAccepted.has(extractedKey)) return true;

    // Also handle reversed case where accepted answer is prefixed ("B: ...") and user answered "B"
    for (const rawAcc of [...accepted, question.answer]) {
      const accKey = extractOptionKeyFromValue(rawAcc);
      if (accKey && accKey === normUser) return true;
    }

    // Order-independent comparison for multi-letter answers (e.g. "A,D,E" vs "E, A, D")
    const userList = parseKeyList(userRaw);
    if (userList) {
      for (const rawAcc of [...accepted, question.answer]) {
        const accList = parseKeyList(rawAcc);
        if (accList && accList === userList) return true;
      }
    }

    // Lenient hyphen/space equivalence for text answers (e.g. "one-month" vs "one month")
    const dehyphen = normUser.replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
    for (const acc of allAccepted) {
      if (acc.replace(/-/g, ' ').replace(/\s+/g, ' ').trim() === dehyphen) {
        return true;
      }
    }
    return false;
  }

  function gradeAttempt(test, answersMap, flagsMap, elapsedSeconds, mode, sectionNum, testerName) {
    const sections = getActiveSections(test, sectionNum);
    const items = [];
    const sectionStats = [];

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;
    let totalCount = 0;

    for (const sec of sections) {
      let secCorrect = 0;
      let secTotal = 0;
      for (const group of sec.groups) {
        const maxWords = group.inputKind === 'text' ? parseMaxWords(group.wordLimit) : null;

        // Detect "in either order" checkbox groups where each Q expects a single distinct letter
        const singleKeyAnswers = group.questions.map((q) => {
          const k = normalizeAnswer(q.answer);
          return /^[a-z]$/.test(k) ? k : null;
        });
        const isEitherOrderGroup = group.inputKind === 'checkbox'
          && group.questions.length > 1
          && singleKeyAnswers.every(Boolean)
          && new Set(singleKeyAnswers).size === singleKeyAnswers.length;
        const remainingPool = isEitherOrderGroup ? new Set(singleKeyAnswers) : null;

        for (const q of group.questions) {
          totalCount++;
          secTotal++;
          const rawVal = answersMap && answersMap[q.num] !== undefined ? String(answersMap[q.num]).trim() : '';
          const isSkipped = rawVal === '';
          let isCorrect = false;
          if (!isSkipped) {
            if (remainingPool) {
              const userKey = extractOptionKeyFromValue(rawVal) || normalizeAnswer(rawVal);
              if (remainingPool.has(userKey)) {
                isCorrect = true;
                remainingPool.delete(userKey);
              }
            } else {
              isCorrect = checkAnswerMatch(rawVal, q);
            }
          }
          const isFlagged = Boolean(flagsMap && flagsMap[q.num]);
          const wordExceeded = Boolean(!isSkipped && maxWords && countWords(rawVal) > maxWords);

          if (isSkipped) skippedCount++;
          else if (isCorrect) {
            correctCount++;
            secCorrect++;
          } else {
            wrongCount++;
          }

          items.push({
            num: q.num,
            sectionNum: sec.number,
            sectionTitle: sec.title,
            groupId: group.id,
            groupTitle: group.title,
            type: group.type,
            inputKind: group.inputKind,
            wordLimit: group.wordLimit || null,
            wordExceeded,
            prompt: q.prompt,
            userAnswer: rawVal,
            correctAnswer: q.answer,
            acceptedAnswers: q.acceptedAnswers || [q.answer],
            explanation: q.explanation || '',
            isCorrect,
            isSkipped,
            isFlagged,
            options: q.options || null,
            wordBank: group.wordBank || null
          });
        }
      }
      sectionStats.push({
        sectionNum: sec.number,
        title: sec.title,
        correct: secCorrect,
        total: secTotal,
        accuracy: secTotal ? Math.round((secCorrect / secTotal) * 100) : 0
      });
    }

    const band = getBandScore(correctCount, totalCount);
    const accuracy = totalCount ? Math.round((correctCount / totalCount) * 100) : 0;
    const cleanName = String(testerName || '').trim() || 'Ẩn danh';

    return {
      id: 'att-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      testerName: cleanName,
      testId: test.id,
      testTitle: test.title,
      mode: mode || (sectionNum ? 'section' : 'full'),
      sectionNum: sectionNum || null,
      submittedAt: new Date().toISOString(),
      elapsedSeconds: Number(elapsedSeconds) || 0,
      rawScore: correctCount,
      wrongCount,
      skippedCount,
      totalQuestions: totalCount,
      accuracy,
      band,
      sectionStats,
      items
    };
  }

  function aggregateAnalytics(historyList, filterTestId, filterTesterName) {
    const filtered = (historyList || []).filter((att) => {
      const okTest = !filterTestId || filterTestId === 'all' || att.testId === filterTestId;
      const attName = String(att.testerName || 'Ẩn danh').trim() || 'Ẩn danh';
      const okTester = !filterTesterName || filterTesterName === 'all' || attName === filterTesterName;
      return okTest && okTester;
    });

    const byType = {};
    const bySection = {
      1: { sectionNum: 1, correct: 0, total: 0, attempts: 0 },
      2: { sectionNum: 2, correct: 0, total: 0, attempts: 0 },
      3: { sectionNum: 3, correct: 0, total: 0, attempts: 0 }
    };

    let totalQuestions = 0;
    let totalCorrect = 0;
    let bestBand = 0;
    let bandSum = 0;

    for (const att of filtered) {
      totalQuestions += att.totalQuestions || 0;
      totalCorrect += att.rawScore || 0;
      bandSum += Number(att.band) || 0;
      if ((Number(att.band) || 0) > bestBand) bestBand = Number(att.band) || 0;

      for (const s of att.sectionStats || []) {
        if (!bySection[s.sectionNum]) {
          bySection[s.sectionNum] = { sectionNum: s.sectionNum, correct: 0, total: 0, attempts: 0 };
        }
        bySection[s.sectionNum].correct += s.correct || 0;
        bySection[s.sectionNum].total += s.total || 0;
        bySection[s.sectionNum].attempts += 1;
      }

      for (const item of att.items || []) {
        if (!byType[item.type]) {
          byType[item.type] = {
            type: item.type,
            attempted: 0,
            correct: 0,
            wrong: 0,
            skipped: 0
          };
        }
        const entry = byType[item.type];
        entry.attempted += 1;
        if (item.isSkipped) entry.skipped += 1;
        else if (item.isCorrect) entry.correct += 1;
        else entry.wrong += 1;
      }
    }

    const typeRanking = Object.values(byType).map((e) => {
      const missCount = e.wrong + e.skipped;
      const accuracy = e.attempted ? Math.round((e.correct / e.attempted) * 100) : 0;
      const errorRate = e.attempted ? Math.round((missCount / e.attempted) * 100) : 0;
      let status = 'stable';
      if (accuracy < 55) status = 'priority';
      else if (accuracy < 75) status = 'review';
      return Object.assign({}, e, { missCount, accuracy, errorRate, status });
    });

    // Sort highest error rate first, then most missed questions
    typeRanking.sort((a, b) => (b.errorRate - a.errorRate) || (b.missCount - a.missCount));

    const sectionSummary = Object.values(bySection).map((s) => ({
      sectionNum: s.sectionNum,
      correct: s.correct,
      total: s.total,
      attempts: s.attempts,
      accuracy: s.total ? Math.round((s.correct / s.total) * 100) : 0
    }));

    return {
      attemptsCount: filtered.length,
      totalQuestions,
      totalCorrect,
      overallAccuracy: totalQuestions ? Math.round((totalCorrect / totalQuestions) * 100) : 0,
      avgBand: filtered.length ? Math.round((bandSum / filtered.length) * 10) / 10 : 0,
      bestBand,
      typeRanking,
      weakestTypes: typeRanking.filter((t) => t.missCount > 0).slice(0, 4),
      sectionSummary,
      trend: filtered
        .slice()
        .sort((a, b) => new Date(a.submittedAt) - new Date(b.submittedAt))
        .map((att, idx) => ({
          idx: idx + 1,
          label: 'L' + (idx + 1),
          testTitle: att.testTitle,
          mode: att.mode,
          sectionNum: att.sectionNum,
          band: att.band,
          rawScore: att.rawScore,
          totalQuestions: att.totalQuestions,
          date: att.submittedAt
        }))
    };
  }

  const QUESTION_TYPE_ALIASES = {
    note_completion: 'summary_completion',
    notes_completion: 'summary_completion',
    summary_completion_list: 'summary_completion_bank',
    summary_completion_box: 'summary_completion_bank',
    multiple_choice_two: 'multiple_choice_multi',
    multiple_choice_multiple: 'multiple_choice_multi',
    choose_two: 'multiple_choice_multi'
  };

  function normalizeImportedTest(obj) {
    if (!obj || typeof obj !== 'object' || !Array.isArray(obj.sections)) return obj;
    for (const sec of obj.sections) {
      if (!sec || !Array.isArray(sec.groups)) continue;
      for (const g of sec.groups) {
        if (!g) continue;
        if (g.type && QUESTION_TYPE_ALIASES[g.type]) {
          g.type = QUESTION_TYPE_ALIASES[g.type];
        }
      }
    }
    return obj;
  }

  function validateTestObject(obj) {
    const errors = [];
    if (!obj || typeof obj !== 'object') return ['Dữ liệu không phải JSON object hợp lệ.'];
    normalizeImportedTest(obj);
    if (!obj.id || typeof obj.id !== 'string') errors.push('Thiếu trường "id" (chuỗi).');
    if (!obj.title || typeof obj.title !== 'string') errors.push('Thiếu trường "title" (chuỗi).');
    if (!Array.isArray(obj.sections) || obj.sections.length === 0) {
      errors.push('Thiếu mảng "sections" hoặc rỗng.');
      return errors;
    }
    const qtMap = (typeof window !== 'undefined' && window.IELTS_QUESTION_TYPES) || {};
    const seenNums = new Set();
    for (const sec of obj.sections) {
      if (!sec.title || !Array.isArray(sec.paragraphs) || !Array.isArray(sec.groups)) {
        errors.push(`Section ${sec.number || '?'} thiếu title, paragraphs hoặc groups.`);
        continue;
      }
      for (const g of sec.groups) {
        if (!g.type || (Object.keys(qtMap).length && !qtMap[g.type])) {
          errors.push(`Group "${g.id || g.title}" có "type" không hợp lệ: "${g.type}".`);
        }
        if (!Array.isArray(g.questions) || g.questions.length === 0) {
          errors.push(`Group "${g.id || g.title}" không có câu hỏi.`);
          continue;
        }
        for (const q of g.questions) {
          if (typeof q.num !== 'number') errors.push(`Câu hỏi thiếu "num" dạng số trong ${g.id}.`);
          else if (seenNums.has(q.num)) errors.push(`Trùng số câu hỏi Q${q.num}.`);
          else seenNums.add(q.num);
          if (q.answer === undefined || q.answer === null || String(q.answer).trim() === '') {
            errors.push(`Câu Q${q.num} thiếu "answer".`);
          }
        }
      }
    }
    return errors;
  }

  // Export core for Node.js tests
  if (typeof window !== 'undefined') {
    window.IELTS_CORE = {
      BAND_TABLE,
      getBandScore,
      normalizeAnswer,
      parseOptionItem,
      extractOptionKeyFromValue,
      countWords,
      parseMaxWords,
      checkAnswerMatch,
      gradeAttempt,
      aggregateAnalytics,
      validateTestObject
    };
  }

  // If running in Node.js without DOM, stop here.
  if (typeof document === 'undefined') return;

  // =========================================================
  // App State & Persistence
  // =========================================================
  const state = {
    view: 'home', // 'home' | 'runner' | 'results' | 'analytics' | 'manage'
    theme: localStorage.getItem(STORAGE_KEYS.theme) || 'light',
    passageFontSize: Number(localStorage.getItem(STORAGE_KEYS.fontSize)) || 15.5,
    testerName: localStorage.getItem(STORAGE_KEYS.testerName) || '',
    serverAvailable: false,
    syncMode: 'local', // 'supabase' | 'server' | 'local'
    history: loadJSON(STORAGE_KEYS.history, []),
    customTests: loadJSON(STORAGE_KEYS.customTests, []),
    draft: loadJSON(STORAGE_KEYS.draft, null),
    currentResult: null,
    resultsFilter: 'all', // 'all' | 'wrong' | 'skipped' | 'flagged' | 'correct'
    analyticsFilter: 'all',
    analyticsTesterFilter: 'all',
    runnerMobilePane: 'passage', // 'passage' | 'questions'
    timerInterval: null,
    focusedQuestion: null
  };

  function setTesterName(name) {
    const clean = String(name || '').trim();
    state.testerName = clean;
    try {
      localStorage.setItem(STORAGE_KEYS.testerName, clean);
    } catch (_) {}
  }

  function getUniqueTesters() {
    const names = new Set();
    for (const h of state.history || []) {
      names.add(String(h.testerName || 'Ẩn danh').trim() || 'Ẩn danh');
    }
    return Array.from(names).sort((a, b) => a.localeCompare(b, 'vi'));
  }

  function supabaseHeaders(extra) {
    return Object.assign({
      'apikey': SUPABASE_CONFIG.publishableKey,
      'Authorization': 'Bearer ' + SUPABASE_CONFIG.publishableKey,
      'Content-Type': 'application/json'
    }, extra || {});
  }

  function toSupabaseRow(record) {
    return {
      id: String(record.id),
      tester_name: String(record.testerName || 'Ẩn danh').trim().slice(0, 80) || 'Ẩn danh',
      test_id: String(record.testId),
      test_title: String(record.testTitle || record.testId).slice(0, 200),
      mode: record.mode === 'section' ? 'section' : 'full',
      section_num: record.sectionNum ? Number(record.sectionNum) : null,
      raw_score: Number(record.rawScore) || 0,
      wrong_count: Number(record.wrongCount) || 0,
      skipped_count: Number(record.skippedCount) || 0,
      total_questions: Number(record.totalQuestions) || 1,
      accuracy: Number(record.accuracy) || 0,
      band: Number(record.band) || 0,
      elapsed_seconds: Number(record.elapsedSeconds) || 0,
      submitted_at: record.submittedAt || new Date().toISOString(),
      section_stats: Array.isArray(record.sectionStats) ? record.sectionStats : [],
      items: Array.isArray(record.items) ? record.items : []
    };
  }

  function fromSupabaseRow(row) {
    return {
      id: row.id,
      testerName: row.tester_name || 'Ẩn danh',
      testId: row.test_id,
      testTitle: row.test_title,
      mode: row.mode || (row.section_num ? 'section' : 'full'),
      sectionNum: row.section_num || null,
      rawScore: Number(row.raw_score) || 0,
      wrongCount: Number(row.wrong_count) || 0,
      skippedCount: Number(row.skipped_count) || 0,
      totalQuestions: Number(row.total_questions) || 40,
      accuracy: Number(row.accuracy) || 0,
      band: Number(row.band) || 0,
      elapsedSeconds: Number(row.elapsed_seconds) || 0,
      submittedAt: row.submitted_at,
      sectionStats: Array.isArray(row.section_stats) ? row.section_stats : [],
      items: Array.isArray(row.items) ? row.items : []
    };
  }

  function isServerScoreApiDisabled() {
    return (
      typeof fetch !== 'function' ||
      window.location.protocol === 'file:' ||
      window.location.hostname.endsWith('github.io')
    );
  }

  async function syncScoresFromServer() {
    if (typeof fetch !== 'function') return;

    // 1. Primary: public Supabase cloud scoreboard (works on GitHub Pages & localhost)
    try {
      const url = `${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.table}?select=*&order=submitted_at.desc&limit=500`;
      const res = await fetch(url, {
        headers: supabaseHeaders(),
        cache: 'no-store'
      });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) {
          const remoteScores = rows.map(fromSupabaseRow);
          state.serverAvailable = true;
          state.syncMode = 'supabase';
          const byId = new Map();
          for (const item of state.history || []) byId.set(item.id, item);
          for (const item of remoteScores) byId.set(item.id, item);
          state.history = Array.from(byId.values()).sort(
            (a, b) => new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0)
          );
          saveJSON(STORAGE_KEYS.history, state.history);
          if (state.view === 'home' || state.view === 'analytics') render();
          return;
        }
      }
    } catch (_) {}

    // 2. Fallback: local Node.js /api/scores server (port 6868)
    if (isServerScoreApiDisabled()) return;
    try {
      const res = await fetch('/api/scores', { cache: 'no-store' });
      if (!res.ok) return;
      const serverScores = await res.json();
      if (!Array.isArray(serverScores)) return;
      state.serverAvailable = true;
      state.syncMode = 'server';

      const byId = new Map();
      for (const item of state.history || []) byId.set(item.id, item);
      for (const item of serverScores) byId.set(item.id, item);
      state.history = Array.from(byId.values()).sort(
        (a, b) => new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0)
      );
      saveJSON(STORAGE_KEYS.history, state.history);
      if (state.view === 'home' || state.view === 'analytics') render();
    } catch (_) {
      state.serverAvailable = false;
      state.syncMode = 'local';
    }
  }

  async function saveScoreToServer(record) {
    if (typeof fetch !== 'function') return false;
    let savedCloud = false;

    // 1. Save to Supabase public scoreboard
    try {
      const url = `${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.table}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: supabaseHeaders({ 'Prefer': 'return=minimal' }),
        body: JSON.stringify(toSupabaseRow(record))
      });
      if (res.ok) {
        savedCloud = true;
        state.serverAvailable = true;
        state.syncMode = 'supabase';
      }
    } catch (_) {}

    // 2. Also backup to local /api/scores when running on localhost:6868
    if (!isServerScoreApiDisabled()) {
      try {
        const res = await fetch('/api/scores', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record)
        });
        if (res.ok && !savedCloud) {
          state.serverAvailable = true;
          state.syncMode = 'server';
          return true;
        }
      } catch (_) {}
    }

    return savedCloud;
  }

  async function updateScoreNameOnServer(id, testerName) {
    if (isServerScoreApiDisabled()) return false;
    try {
      const res = await fetch('/api/scores/' + encodeURIComponent(id), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ testerName })
      });
      return res.ok;
    } catch (_) {
      return false;
    }
  }

  async function clearScoresOnServer() {
    if (isServerScoreApiDisabled()) return false;
    try {
      const res = await fetch('/api/scores', { method: 'DELETE' });
      return res.ok;
    } catch (_) {
      return false;
    }
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      showToast('Không thể lưu vào trình duyệt (có thể bộ nhớ đầy).', 'error');
    }
  }

  function getSortedCustomTests() {
    const custom = Array.isArray(state.customTests) ? state.customTests.slice() : [];
    return custom
      .map((t, idx) => ({ t, idx, ts: Number(t.importedAt || 0) }))
      .sort((a, b) => (b.ts !== a.ts ? b.ts - a.ts : b.idx - a.idx))
      .map((x) => x.t);
  }

  function getAllTests() {
    const builtIn = Array.isArray(window.IELTS_TESTS) ? window.IELTS_TESTS : [];
    return getSortedCustomTests().concat(builtIn);
  }

  function matchesTestSearch(t, query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return true;
    if (String(t.title || '').toLowerCase().includes(q)) return true;
    if (String(t.source || '').toLowerCase().includes(q)) return true;
    if (String(t.id || '').toLowerCase().includes(q)) return true;
    if (Array.isArray(t.sections)) {
      for (const s of t.sections) {
        if (String(s.title || '').toLowerCase().includes(q)) return true;
      }
    }
    return false;
  }

  function openAnswerKeyModal(testId) {
    const t = findTest(testId);
    if (!t) return;
    const bodyHtml = (t.sections || []).map((s, si) => {
      const qs = (s.groups || []).flatMap((g) => g.questions || []);
      const rows = qs.map((q) => {
        const accepted = Array.isArray(q.acceptedAnswers)
          ? q.acceptedAnswers.filter((a) => String(a).toLowerCase() !== String(q.answer).toLowerCase())
          : [];
        return `
          <div class="ak-item">
            <span class="ak-num">${q.num}</span>
            <div class="ak-main">
              <strong>${escapeHtml(q.answer)}</strong>
              ${accepted.length ? `<span class="ak-alt">(hoặc: ${escapeHtml(accepted.join(' / '))})</span>` : ''}
              ${q.explanation ? `<div class="ak-exp">${escapeHtml(q.explanation)}</div>` : ''}
            </div>
          </div>
        `;
      }).join('');
      return `
        <div class="ak-section">
          <h4 class="ak-section-title">Passage ${s.number || si + 1}: ${escapeHtml(s.title || '')}</h4>
          <div class="ak-grid">${rows}</div>
        </div>
      `;
    }).join('');

    openModal(
      `🔑 Answer Key — ${t.title}`,
      `<div class="ak-container">${bodyHtml}</div>`,
      [{ label: 'Đóng', className: 'btn-primary' }]
    );
  }

  function findTest(testId) {
    return getAllTests().find((t) => t.id === testId) || null;
  }

  function getQT(typeId) {
    const map = window.IELTS_QUESTION_TYPES || {};
    return map[typeId] || {
      id: typeId,
      code: typeId,
      nameVi: typeId,
      nameEn: typeId,
      category: 'Khác',
      coreSkills: [],
      commonTraps: [],
      tips: [],
      recommendedDrill: ''
    };
  }

  // =========================================================
  // Utility Helpers
  // =========================================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatTime(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (_) {
      return iso;
    }
  }

  function getAccuracyTone(pct) {
    if (pct >= 75) return 'good';
    if (pct >= 55) return 'warn';
    return 'bad';
  }

  async function syncCustomTestsFromSupabase() {
    if (typeof fetch !== 'function') return;
    try {
      const url = `${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.testsTable}?select=id,title,source,total_questions,payload,imported_at&order=imported_at.desc&limit=200`;
      const res = await fetch(url, {
        headers: supabaseHeaders(),
        cache: 'no-store'
      });
      if (!res.ok) return;
      const rows = await res.json();
      if (!Array.isArray(rows)) return;

      const byId = new Map();
      for (const localT of state.customTests || []) {
        if (localT && localT.id) byId.set(localT.id, localT);
      }
      for (const row of rows) {
        if (!row || !row.payload || typeof row.payload !== 'object') continue;
        const testObj = {
          ...row.payload,
          id: row.id,
          title: row.payload.title || row.title,
          importedAt: row.imported_at ? new Date(row.imported_at).getTime() : (row.payload.importedAt || 0)
        };
        byId.set(row.id, testObj);
      }
      state.customTests = Array.from(byId.values()).sort(
        (a, b) => Number(b.importedAt || 0) - Number(a.importedAt || 0)
      );
      saveJSON(STORAGE_KEYS.customTests, state.customTests);
      if (state.view === 'home' || state.view === 'manage') render();
    } catch (_) {}
  }

  async function saveCustomTestsToSupabase(tests) {
    if (typeof fetch !== 'function' || !Array.isArray(tests) || !tests.length) return false;
    try {
      const rows = tests.map((t) => {
        const qCount = (t.sections || []).reduce(
          (acc, s) => acc + (s.groups || []).reduce((a, g) => a + (g.questions || []).length, 0),
          0
        );
        return {
          id: String(t.id),
          title: String(t.title || t.id),
          source: String(t.source || 'Imported JSON'),
          total_questions: Number(t.totalQuestions || qCount || 0),
          payload: t,
          imported_at: t.importedAt ? new Date(t.importedAt).toISOString() : new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
      });
      const url = `${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.testsTable}?on_conflict=id`;
      const res = await fetch(url, {
        method: 'POST',
        headers: supabaseHeaders({ 'Prefer': 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify(rows)
      });
      return res.ok;
    } catch (_) {
      return false;
    }
  }

  async function deleteCustomTestFromSupabase(testId) {
    if (typeof fetch !== 'function' || !testId) return false;
    try {
      const url = `${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.testsTable}?id=eq.${encodeURIComponent(testId)}`;
      const res = await fetch(url, {
        method: 'DELETE',
        headers: supabaseHeaders({ 'Prefer': 'return=minimal' })
      });
      return res.ok;
    } catch (_) {
      return false;
    }
  }

  function showToast(message, type) {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type ? ' ' + type : '');
    el.textContent = message;
    box.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function openModal(title, bodyHtml, buttons) {
    const overlay = document.getElementById('modal-overlay');
    const titleEl = document.getElementById('modal-title');
    const bodyEl = document.getElementById('modal-body');
    const footerEl = document.getElementById('modal-footer');
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    footerEl.innerHTML = '';

    for (const btn of buttons) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn ' + (btn.className || '');
      b.textContent = btn.label;
      b.addEventListener('click', () => {
        if (btn.close !== false) closeModal();
        if (typeof btn.onClick === 'function') btn.onClick();
      });
      footerEl.appendChild(b);
    }

    overlay.classList.remove('hidden');
  }

  function closeModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem(STORAGE_KEYS.theme, state.theme);
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  // =========================================================
  // Timer Engine
  // =========================================================
  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function startTimer() {
    stopTimer();
    updateTimerPill();
    state.timerInterval = setInterval(() => {
      if (!state.draft || state.draft.paused) return;
      state.draft.elapsedSeconds = (state.draft.elapsedSeconds || 0) + 1;
      state.draft.remainingSeconds = Math.max(0, (state.draft.remainingSeconds || 0) - 1);
      saveJSON(STORAGE_KEYS.draft, state.draft);
      updateTimerPill();

      if (state.draft.remainingSeconds === 0) {
        stopTimer();
        showToast('Hết thời gian làm bài! Hệ thống đang tự động chấm điểm...', 'warning');
        submitCurrentDraft(true);
      }
    }, 1000);
  }

  function updateTimerPill() {
    const pill = document.getElementById('header-timer-pill');
    const text = document.getElementById('header-timer-text');
    const pauseBtn = document.getElementById('header-pause-btn');
    if (!pill || !text || !pauseBtn) return;

    if (state.view !== 'runner' || !state.draft) {
      pill.classList.add('hidden');
      return;
    }

    pill.classList.remove('hidden');
    text.textContent = formatTime(state.draft.remainingSeconds);
    pauseBtn.textContent = state.draft.paused ? '▶' : '⏸';
    pauseBtn.title = state.draft.paused ? 'Tiếp tục làm bài' : 'Tạm dừng';

    pill.classList.remove('warning', 'danger', 'paused');
    if (state.draft.paused) {
      pill.classList.add('paused');
    } else if (state.draft.remainingSeconds <= 300) {
      pill.classList.add('danger');
    } else if (state.draft.remainingSeconds <= 600) {
      pill.classList.add('warning');
    }
  }

  // =========================================================
  // Navigation & Rendering Router
  // =========================================================
  function switchView(viewName) {
    state.view = viewName;
    if (viewName !== 'runner') {
      stopTimer();
    } else if (state.draft && !state.draft.paused) {
      startTimer();
    }
    if (viewName !== 'tfng' && window.IELTS_TFNG_UI && typeof window.IELTS_TFNG_UI.stopTimer === 'function') {
      window.IELTS_TFNG_UI.stopTimer();
    }
    if (viewName !== 'cam21' && window.IELTS_CAM21_UI && typeof window.IELTS_CAM21_UI.stopTimer === 'function') {
      window.IELTS_CAM21_UI.stopTimer();
    }
    updateNavHighlight();
    updateTimerPill();
    render();
    if (viewName !== 'runner') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function updateNavHighlight() {
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === state.view);
    });
  }

  function render() {
    const main = document.getElementById('main-content');
    if (!main) return;
    if (state.view === 'home') renderHome(main);
    else if (state.view === 'runner') renderRunner(main);
    else if (state.view === 'results') renderResults(main);
    else if (state.view === 'analytics') renderAnalytics(main);
    else if (state.view === 'tfng' && window.IELTS_TFNG_UI) window.IELTS_TFNG_UI.render(main);
    else if (state.view === 'cam21' && window.IELTS_CAM21_UI) window.IELTS_CAM21_UI.render(main);
    else if (state.view === 'manage') renderManage(main);
  }

  // =========================================================
  // Draft / Test Lifecycle
  // =========================================================
  function beginTest(testId, sectionNum) {
    const test = findTest(testId);
    if (!test) return showToast('Không tìm thấy đề thi.', 'error');

    const isFull = sectionNum === null || sectionNum === undefined;
    const startSec = isFull ? test.sections[0].number : Number(sectionNum);
    const durationMin = isFull
      ? (test.durationMinutes || 60)
      : (test.sections.find((s) => s.number === startSec)?.recommendedMinutes || 20);

    const doStart = (chosenName) => {
      if (chosenName !== undefined) setTesterName(chosenName);
      state.draft = {
        testId: test.id,
        testerName: state.testerName || 'Ẩn danh',
        mode: isFull ? 'full' : 'section',
        sectionNum: isFull ? null : startSec,
        activeSectionNum: startSec,
        answers: {},
        flags: {},
        highlights: {}, // sectionId -> saved HTML of para-text if highlighted
        durationSeconds: durationMin * 60,
        remainingSeconds: durationMin * 60,
        elapsedSeconds: 0,
        paused: false,
        startedAt: new Date().toISOString()
      };
      saveJSON(STORAGE_KEYS.draft, state.draft);
      state.runnerMobilePane = 'passage';
      switchView('runner');
    };

    const promptNameThenStart = () => {
      if (state.testerName && state.testerName.trim()) {
        doStart(state.testerName);
        return;
      }
      openModal(
        'Nhập tên người làm bài',
        `
          <p style="margin-top:0;">Tên của bạn sẽ được lưu kèm điểm số và bảng xếp hạng sau khi nộp bài.</p>
          <input id="modal-tester-name-input" class="tester-input" type="text" placeholder="Ví dụ: Nguyễn Minh Anh" style="width:100%;" autofocus />
        `,
        [
          { label: 'Bỏ qua (Ẩn danh)', className: 'btn-ghost', onClick: () => doStart('Ẩn danh') },
          {
            label: 'Bắt đầu làm bài',
            className: 'btn-primary',
            onClick: () => {
              const inp = document.getElementById('modal-tester-name-input');
              const val = inp ? inp.value.trim() : '';
              doStart(val || 'Ẩn danh');
            }
          }
        ]
      );
      setTimeout(() => document.getElementById('modal-tester-name-input')?.focus(), 40);
    };

    if (state.draft) {
      openModal(
        'Đang có bài làm dở',
        `<p>Bạn đang làm dở <strong>${escapeHtml(findTest(state.draft.testId)?.title || state.draft.testId)}</strong>. Bắt đầu đề mới sẽ ghi đè bản nháp hiện tại.</p>`,
        [
          { label: 'Tiếp tục bài cũ', className: 'btn-ghost', onClick: () => switchView('runner') },
          { label: 'Bắt đầu bài mới', className: 'btn-primary', onClick: promptNameThenStart }
        ]
      );
    } else {
      promptNameThenStart();
    }
  }

  function getDraftProgress(draft) {
    const test = findTest(draft?.testId);
    if (!test) return { answered: 0, total: 0, flagged: 0, nums: [] };
    const secs = getActiveSections(test, draft.sectionNum);
    let answered = 0;
    let flagged = 0;
    const nums = [];
    for (const s of secs) {
      for (const g of s.groups) {
        for (const q of g.questions) {
          nums.push({ num: q.num, sectionNum: s.number });
          const v = draft.answers[q.num];
          if (v !== undefined && String(v).trim() !== '') answered++;
          if (draft.flags[q.num]) flagged++;
        }
      }
    }
    return { answered, total: nums.length, flagged, nums };
  }

  function promptSubmitDraft() {
    if (!state.draft) return;
    const prog = getDraftProgress(state.draft);
    const unanswered = prog.total - prog.answered;
    openModal(
      'Xác nhận nộp bài',
      `
        <p>Bạn đã trả lời <strong>${prog.answered}/${prog.total}</strong> câu hỏi.</p>
        ${unanswered > 0
          ? `<p style="color:var(--warning);font-weight:600;">Còn ${unanswered} câu chưa trả lời (sẽ tính là bỏ qua).</p>`
          : `<p style="color:var(--success);font-weight:600;">Bạn đã hoàn thành toàn bộ câu hỏi!</p>`}
        ${prog.flagged > 0 ? `<p>Có <strong>${prog.flagged}</strong> câu đang được đánh dấu xem lại.</p>` : ''}
      `,
      [
        { label: 'Quay lại làm tiếp', className: 'btn-ghost' },
        { label: 'Nộp bài & Chấm điểm', className: 'btn-success', onClick: () => submitCurrentDraft(false) }
      ]
    );
  }

  function submitCurrentDraft(auto) {
    if (!state.draft) return;
    const test = findTest(state.draft.testId);
    if (!test) return;

    stopTimer();
    const result = gradeAttempt(
      test,
      state.draft.answers,
      state.draft.flags,
      state.draft.elapsedSeconds,
      state.draft.mode,
      state.draft.sectionNum,
      state.draft.testerName || state.testerName || 'Ẩn danh'
    );
    state.history.unshift(result);
    saveJSON(STORAGE_KEYS.history, state.history);
    saveScoreToServer(result).then((savedOnServer) => {
      if (savedOnServer) {
        showToast(
          state.syncMode === 'supabase'
            ? `Đã lưu điểm public của "${result.testerName}" lên Supabase!`
            : `Đã lưu điểm của "${result.testerName}" lên server (scores.json).`,
          'success'
        );
      }
    });
    state.currentResult = result;
    state.resultsFilter = 'all';
    state.draft = null;
    localStorage.removeItem(STORAGE_KEYS.draft);

    showToast(
      auto
        ? `Hết giờ! ${result.testerName}: ${result.rawScore}/${result.totalQuestions} (Band ${result.band.toFixed(1)})`
        : `Đã chấm xong! ${result.testerName}: ${result.rawScore}/${result.totalQuestions} (Band ${result.band.toFixed(1)})`,
      'success'
    );
    switchView('results');
  }

  // =========================================================
  // VIEW 1: Home / Dashboard
  // =========================================================
  function renderHome(main) {
    const tests = getAllTests();
    const stats = aggregateAnalytics(state.history, 'all');
    const weakest = stats.weakestTypes[0];
    const draftTest = state.draft ? findTest(state.draft.testId) : null;
    const draftProg = state.draft ? getDraftProgress(state.draft) : null;

    const resumeBanner = state.draft && draftTest ? `
      <div class="card card-pad" style="margin-bottom:20px;border-left:4px solid var(--warning);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
        <div>
          <span class="badge badge-warning">Đang làm dở</span>
          <strong style="margin-left:8px;font-size:15.5px;">${escapeHtml(draftTest.title)}${state.draft.sectionNum ? ' — Passage ' + state.draft.sectionNum : ' (Full Test)'}</strong>
          <div style="font-size:13px;color:var(--text-secondary);margin-top:4px;">
            Đã trả lời ${draftProg.answered}/${draftProg.total} câu • Thời gian còn lại: <strong>${formatTime(state.draft.remainingSeconds)}</strong>
          </div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-primary" id="btn-resume-draft" type="button">Tiếp tục làm bài</button>
          <button class="btn btn-ghost" id="btn-discard-draft" type="button">Hủy bản nháp</button>
        </div>
      </div>
    ` : '';

    const kpisHtml = `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">Số lượt đã làm</div>
          <div class="kpi-value">${stats.attemptsCount}</div>
          <div class="kpi-sub">${stats.totalQuestions} câu hỏi đã chấm</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Band trung bình</div>
          <div class="kpi-value accent">${stats.attemptsCount ? stats.avgBand.toFixed(1) : '—'}</div>
          <div class="kpi-sub">Cao nhất: ${stats.attemptsCount ? stats.bestBand.toFixed(1) : '—'}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Tỉ lệ đúng</div>
          <div class="kpi-value ${stats.attemptsCount ? (stats.overallAccuracy >= 75 ? 'good' : stats.overallAccuracy >= 55 ? '' : 'bad') : ''}">${stats.attemptsCount ? stats.overallAccuracy + '%' : '—'}</div>
          <div class="kpi-sub">${stats.totalCorrect}/${stats.totalQuestions} câu đúng</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Dạng bài hay sai nhất</div>
          <div class="kpi-value bad" style="font-size:16px;line-height:1.3;">${weakest ? escapeHtml(getQT(weakest.type).nameVi) : 'Chưa có dữ liệu'}</div>
          <div class="kpi-sub">${weakest ? `Sai/bỏ qua ${weakest.errorRate}% (${weakest.missCount}/${weakest.attempted} câu)` : 'Làm 1 đề để xem phân tích'}</div>
        </div>
      </div>
    `;

    const customIds = new Set((state.customTests || []).map((x) => x.id));
    const renderTestCards = (list) => {
      if (!list.length) {
        return `
          <div class="empty-state" style="grid-column:1 / -1;">
            <div class="empty-icon">🔍</div>
            <h3>Không tìm thấy đề phù hợp</h3>
            <p>Thử từ khóa khác (tên đề, số đề, nguồn sách hoặc tên passage).</p>
          </div>
        `;
      }
      return list.map((t) => {
        const attForTest = state.history.filter((a) => a.testId === t.id && a.mode === 'full');
        const lastAtt = attForTest[0];
        const totalQ = t.sections.reduce((acc, s) => acc + s.groups.reduce((a, g) => a + g.questions.length, 0), 0);
        const isImported = customIds.has(t.id);

        const sectionsRows = t.sections.map((s) => {
          const sTypes = Array.from(new Set(s.groups.map((g) => getQT(g.type).code))).join(' • ');
          const qCount = s.groups.reduce((a, g) => a + g.questions.length, 0);
          return `
            <div class="test-section-row">
              <div class="test-section-info">
                <strong>Passage ${s.number}: ${escapeHtml(s.title)}</strong>
                <span>Q${s.questionRange || ''} (${qCount} câu) • ${escapeHtml(sTypes)}</span>
              </div>
              <button class="btn btn-sm" data-start-test="${escapeHtml(t.id)}" data-start-section="${s.number}" type="button">Luyện (${s.recommendedMinutes || 20}p)</button>
            </div>
          `;
        }).join('');

        return `
          <div class="test-card">
            <div class="test-card-top">
              <div>
                <h3>${escapeHtml(t.title)}</h3>
                <div class="test-card-meta">
                  ${isImported ? '<span class="badge badge-success" style="margin-right:6px;">Mới import</span>' : ''}
                  ${escapeHtml(t.source || 'IELTS Academic Reading')} • ${totalQ} câu • ${t.durationMinutes || 60} phút
                </div>
              </div>
              ${lastAtt
                ? `<span class="badge ${lastAtt.band >= 7 ? 'badge-success' : lastAtt.band >= 5.5 ? 'badge-primary' : 'badge-warning'}">Band ${lastAtt.band.toFixed(1)}</span>`
                : `<span class="badge badge-neutral">Chưa làm</span>`}
            </div>
            <div class="test-sections-list">
              ${sectionsRows}
            </div>
            <div class="test-card-footer">
              <span style="font-size:12px;color:var(--text-muted);">
                ${lastAtt ? `Lần gần nhất: ${lastAtt.rawScore}/${lastAtt.totalQuestions} (${formatDate(lastAtt.submittedAt)})` : 'Gợi ý: Làm Full Test 60 phút để tính Band chuẩn.'}
              </span>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <button class="btn btn-sm" data-view-answer-key="${escapeHtml(t.id)}" type="button">🔑 Đáp án</button>
                <button class="btn btn-primary btn-sm" data-start-test="${escapeHtml(t.id)}" type="button">Làm Full Test (60p)</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    };

    const searchQuery = state.testSearch || '';
    const filteredTests = tests.filter((t) => matchesTestSearch(t, searchQuery));
    const testCardsHtml = renderTestCards(filteredTests);

    const recentRows = state.history.slice(0, 10).map((att) => `
      <tr>
        <td><button type="button" class="tester-chip" data-view-tester="${escapeHtml(att.testerName || 'Ẩn danh')}" title="Xem thống kê chi tiết của ${escapeHtml(att.testerName || 'Ẩn danh')}">👤 ${escapeHtml(att.testerName || 'Ẩn danh')}</button></td>
        <td><strong>${escapeHtml(att.testTitle)}</strong></td>
        <td><span class="badge badge-neutral">${att.sectionNum ? 'Passage ' + att.sectionNum : 'Full Test'}</span></td>
        <td><strong>${att.rawScore}/${att.totalQuestions}</strong> (${att.accuracy}%)</td>
        <td><span class="badge ${att.band >= 7 ? 'badge-success' : att.band >= 5.5 ? 'badge-primary' : 'badge-warning'}">Band ${att.band.toFixed(1)}</span></td>
        <td>${formatTime(att.elapsedSeconds)}</td>
        <td style="color:var(--text-muted);font-size:12.5px;">${formatDate(att.submittedAt)}</td>
        <td><button class="btn btn-sm" data-open-result="${escapeHtml(att.id)}" type="button">Xem chi tiết</button></td>
      </tr>
    `).join('');

    const testerBarHtml = `
      <div class="card tester-bar">
        <div class="tester-bar-left">
          <label for="home-tester-input">👤 Tên người test:</label>
          <input id="home-tester-input" class="tester-input" type="text" value="${escapeHtml(state.testerName)}" placeholder="Nhập họ tên để lưu điểm..." />
          <button class="btn btn-primary btn-sm" id="btn-save-tester-name" type="button">Lưu tên</button>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${state.syncMode === 'supabase'
            ? '<span class="badge badge-success">● Public Online (Supabase)</span>'
            : state.syncMode === 'server'
              ? '<span class="badge badge-success">● Đã kết nối server — lưu vào scores.json</span>'
              : '<span class="badge badge-neutral">● Lưu trên trình duyệt (localStorage)</span>'}
        </div>
      </div>
    `;

    main.innerHTML = `
      <div class="container">
        <div class="hero-banner">
          <div>
            <h1>Luyện thi IELTS Reading như thi thật</h1>
            <p>
              Trích nguyên văn từ <em>IELTS Reading (Academic) Actual Tests 2021</em>.
              Tích hợp đồng hồ đếm ngược, highlight đoạn văn, chấm điểm chi tiết kèm giải thích tiếng Việt,
              thống kê dạng bài hay sai và lộ trình nâng Band cá nhân hóa.
            </p>
          </div>
          <div class="hero-actions">
            <button class="btn btn-hero" data-start-test="test-1" type="button">Bắt đầu Test 1</button>
            <button class="btn btn-hero-outline" id="hero-go-analytics" type="button">Xem phân tích kĩ năng</button>
          </div>
        </div>

        ${testerBarHtml}
        ${resumeBanner}
        ${kpisHtml}

        <div class="section-title" style="flex-wrap:wrap;gap:10px;">
          <span id="home-tests-count">Bộ đề luyện tập (${filteredTests.length}/${tests.length} đề • ${tests.length * 3} passages)</span>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <div class="test-search-wrap">
              <span class="test-search-icon">🔍</span>
              <input id="home-test-search" class="test-search-input" type="search" placeholder="Tìm tên đề, số đề, passage..." value="${escapeHtml(searchQuery)}" />
              <button id="home-test-search-clear" class="test-search-clear ${searchQuery ? '' : 'hidden'}" type="button" aria-label="Xóa tìm kiếm">×</button>
            </div>
            <button class="btn btn-sm btn-ghost" id="btn-go-manage" type="button">+ Nhập thêm đề JSON</button>
          </div>
        </div>
        <div class="tests-grid" id="home-tests-grid">${testCardsHtml}</div>

        <div class="card card-pad">
          <div class="section-title">
            <span>Lịch sử làm bài & Bảng điểm gần đây</span>
            ${state.history.length ? `<button class="btn btn-sm btn-ghost" id="btn-home-view-analytics" type="button">Xem thống kê đầy đủ →</button>` : ''}
          </div>
          ${state.history.length ? `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Người test</th>
                    <th>Đề thi</th>
                    <th>Chế độ</th>
                    <th>Điểm số</th>
                    <th>Band</th>
                    <th>Thời gian</th>
                    <th>Ngày nộp</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>${recentRows}</tbody>
              </table>
            </div>
          ` : `
            <div class="empty-state">
              <div class="empty-icon">📚</div>
              <h3>Chưa có lượt làm bài nào</h3>
              <p>Chọn một đề Full Test (60 phút) hoặc luyện riêng từng Passage (20 phút) ở phía trên để bắt đầu.</p>
            </div>
          `}
        </div>
      </div>
    `;

    // Bind events
    const saveNameAction = () => {
      const inp = document.getElementById('home-tester-input');
      const val = inp ? inp.value.trim() : '';
      setTesterName(val);
      if (state.draft) {
        state.draft.testerName = val || 'Ẩn danh';
        saveJSON(STORAGE_KEYS.draft, state.draft);
      }
      showToast(val ? `Đã đặt tên người test: "${val}"` : 'Đã xóa tên (mặc định: Ẩn danh).', val ? 'success' : 'neutral');
    };
    document.getElementById('btn-save-tester-name')?.addEventListener('click', saveNameAction);
    document.getElementById('home-tester-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveNameAction();
    });
    document.getElementById('hero-go-analytics')?.addEventListener('click', () => switchView('analytics'));
    document.getElementById('btn-home-view-analytics')?.addEventListener('click', () => switchView('analytics'));
    document.getElementById('btn-go-manage')?.addEventListener('click', () => switchView('manage'));
    document.getElementById('btn-resume-draft')?.addEventListener('click', () => switchView('runner'));
    document.getElementById('btn-discard-draft')?.addEventListener('click', () => {
      state.draft = null;
      localStorage.removeItem(STORAGE_KEYS.draft);
      render();
      showToast('Đã hủy bản nháp.', 'neutral');
    });

    const bindTestCardActions = (scope) => {
      scope.querySelectorAll('[data-start-test]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const testId = btn.dataset.startTest;
          const secNum = btn.dataset.startSection ? Number(btn.dataset.startSection) : null;
          beginTest(testId, secNum);
        });
      });
      scope.querySelectorAll('[data-view-answer-key]').forEach((btn) => {
        btn.addEventListener('click', () => {
          openAnswerKeyModal(btn.dataset.viewAnswerKey);
        });
      });
    };

    bindTestCardActions(main);

    const searchInput = document.getElementById('home-test-search');
    const clearBtn = document.getElementById('home-test-search-clear');
    const applySearch = (val) => {
      state.testSearch = val;
      const nextFiltered = tests.filter((t) => matchesTestSearch(t, val));
      const grid = document.getElementById('home-tests-grid');
      const countEl = document.getElementById('home-tests-count');
      if (grid) {
        grid.innerHTML = renderTestCards(nextFiltered);
        bindTestCardActions(grid);
      }
      if (countEl) {
        countEl.textContent = `Bộ đề luyện tập (${nextFiltered.length}/${tests.length} đề • ${tests.length * 3} passages)`;
      }
      if (clearBtn) {
        clearBtn.classList.toggle('hidden', !val.trim());
      }
    };
    searchInput?.addEventListener('input', (e) => applySearch(e.target.value));
    clearBtn?.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      applySearch('');
    });

    main.querySelectorAll('[data-open-result]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const att = state.history.find((h) => h.id === btn.dataset.openResult);
        if (att) {
          state.currentResult = att;
          state.resultsFilter = 'all';
          switchView('results');
        }
      });
    });

    main.querySelectorAll('[data-view-tester]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openTesterProfile(btn.dataset.viewTester);
      });
    });
  }

  function openTesterProfile(testerName) {
    state.analyticsTesterFilter = testerName || 'all';
    state.analyticsFilter = 'all';
    updateTesterUrlParam(state.analyticsTesterFilter);
    switchView('analytics');
  }

  function updateTesterUrlParam(testerName) {
    if (typeof window === 'undefined' || !window.history || !window.location) return;
    try {
      const url = new URL(window.location.href);
      if (testerName && testerName !== 'all') url.searchParams.set('tester', testerName);
      else url.searchParams.delete('tester');
      window.history.replaceState({}, '', url.toString());
    } catch (_) {}
  }

  function copyTesterShareLink(testerName) {
    try {
      const url = new URL(window.location.href);
      if (testerName && testerName !== 'all') url.searchParams.set('tester', testerName);
      else url.searchParams.delete('tester');
      const link = url.toString();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(
          () => showToast('Đã sao chép link kết quả công khai!', 'success'),
          () => showToast('Link: ' + link, 'neutral')
        );
      } else {
        showToast('Link: ' + link, 'neutral');
      }
    } catch (_) {
      showToast('Không thể tạo link chia sẻ.', 'warning');
    }
  }

  // =========================================================
  // VIEW 2: Test Runner (Split-Pane)
  // =========================================================
  function renderParagraphText(text) {
    const lines = String(text || '').split('\n');
    return lines.map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      return `<p>${escapeHtml(trimmed)}</p>`;
    }).join('');
  }

  function renderInlinePlaceholder(templateStr, group, questionMap) {
    const safe = escapeHtml(templateStr).replace(/\n/g, '<br>');
    return safe.replace(/\{\{(\d+)\}\}/g, (_, numStr) => {
      const num = Number(numStr);
      const q = questionMap[num];
      if (!q) return `[Q${num}]`;
      const val = state.draft.answers[num] || '';
      const isFlagged = Boolean(state.draft.flags[num]);
      const isAns = String(val).trim() !== '';

      if (group.inputKind === 'select') {
        const opts = (group.options || []).map((opt) => {
          const parsed = parseOptionItem(opt);
          const label = parsed.text ? `${parsed.key} — ${parsed.text}` : parsed.key;
          const isSelected = String(val) === String(parsed.key) || extractOptionKeyFromValue(val) === String(parsed.key).toLowerCase();
          return `<option value="${escapeHtml(parsed.key)}" ${isSelected ? 'selected' : ''}>${escapeHtml(label)}</option>`;
        }).join('');
        return `
          <span class="q-inline-wrap" id="q-wrap-${num}">
            <span class="q-inline-num ${isFlagged ? 'flagged' : isAns ? 'answered' : ''}" data-qbadge="${num}">${num}</span>
            <select class="q-select inline" data-qnum="${num}" aria-label="Question ${num}">
              <option value="">--</option>
              ${opts}
            </select>
            <button type="button" class="q-flag-chip ${isFlagged ? 'flagged' : ''}" data-flag="${num}" title="Đánh dấu xem lại">⚑</button>
          </span>
        `;
      }

      return `
        <span class="q-inline-wrap" id="q-wrap-${num}">
          <span class="q-inline-num ${isFlagged ? 'flagged' : isAns ? 'answered' : ''}" data-qbadge="${num}">${num}</span>
          <input type="text" class="q-input inline" data-qnum="${num}" value="${escapeHtml(val)}" placeholder="Nhập đáp án..." autocomplete="off" spellcheck="false" aria-label="Question ${num}" />
          <button type="button" class="q-flag-chip ${isFlagged ? 'flagged' : ''}" data-flag="${num}" title="Đánh dấu xem lại">⚑</button>
        </span>
      `;
    });
  }

  function renderGroupBody(group) {
    const qMap = {};
    for (const q of group.questions) qMap[q.num] = q;

    const wordBankHtml = Array.isArray(group.wordBank) && group.wordBank.length ? `
      <div class="word-bank-box">
        <div class="word-bank-title">Danh sách lựa chọn / Word Bank</div>
        <div class="word-bank-grid">
          ${group.wordBank.map((item) => `
            <div class="word-bank-item">
              <span class="word-bank-key">${escapeHtml(item.key)}</span>
              <span>${escapeHtml(item.text)}</span>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    const diagramHtml = group.diagramSvg ? `<div class="diagram-box">${group.diagramSvg}</div>` : '';

    // 1. Summary Completion template
    if (group.summaryTemplate) {
      return `
        ${wordBankHtml}
        <div class="summary-box">${renderInlinePlaceholder(group.summaryTemplate, group, qMap)}</div>
        <div id="warn-container-${escapeHtml(group.id)}"></div>
      `;
    }

    // 2. Table Completion
    if (Array.isArray(group.tableRows) && group.tableRows.length) {
      const headers = Array.isArray(group.tableHeaders)
        ? `<thead><tr>${group.tableHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`
        : '';
      const rows = group.tableRows.map((row) => `
        <tr>${row.map((cell) => `<td>${renderInlinePlaceholder(cell, group, qMap)}</td>`).join('')}</tr>
      `).join('');
      return `
        ${group.tableCaption ? `<div class="completion-table-caption">${escapeHtml(group.tableCaption)}</div>` : ''}
        <div class="table-wrap">
          <table class="completion-table">${headers}<tbody>${rows}</tbody></table>
        </div>
      `;
    }

    // 3. Flowchart Completion
    if (Array.isArray(group.steps) && group.steps.length) {
      return `
        ${group.flowchartTitle ? `<div class="flowchart-title">${escapeHtml(group.flowchartTitle)}</div>` : ''}
        <div class="flowchart-wrap">
          ${group.steps.map((step, i) => `
            <div class="flowchart-step">${renderInlinePlaceholder(step, group, qMap)}</div>
            ${i < group.steps.length - 1 ? '<div class="flowchart-arrow">↓</div>' : ''}
          `).join('')}
        </div>
      `;
    }

    // 4. Standard per-question list (MI, TFNG, MCQ, SC, MSE, MF, Diagram Labelling)
    const itemsHtml = group.questions.map((q) => {
      const val = state.draft.answers[q.num] || '';
      const isFlagged = Boolean(state.draft.flags[q.num]);
      const isAns = String(val).trim() !== '';
      const maxWords = group.inputKind === 'text' ? parseMaxWords(group.wordLimit) : null;
      const wordWarn = maxWords && isAns && countWords(val) > maxWords
        ? `Vượt quá giới hạn (${countWords(val)}/${maxWords} từ)`
        : '';

      let controlHtml = '';
      if (group.inputKind === 'select') {
        const opts = (q.options || group.options || []).map((opt) => {
          const parsed = parseOptionItem(opt);
          const label = parsed.text ? `${parsed.key} — ${parsed.text}` : parsed.key;
          const isSelected = String(val) === String(parsed.key) || extractOptionKeyFromValue(val) === String(parsed.key).toLowerCase();
          return `<option value="${escapeHtml(parsed.key)}" ${isSelected ? 'selected' : ''}>${escapeHtml(label)}</option>`;
        }).join('');
        controlHtml = `
          <select class="q-select" data-qnum="${q.num}" aria-label="Question ${q.num}">
            <option value="">Chọn đáp án...</option>
            ${opts}
          </select>
        `;
      } else if (group.inputKind === 'radio') {
        const opts = q.options || group.options || [];
        const isInline = opts.length <= 3 && opts.every((o) => typeof o === 'string' && o.length <= 12);
        controlHtml = `
          <div class="radio-options ${isInline ? 'inline' : ''}">
            ${opts.map((opt) => {
              const parsed = parseOptionItem(opt);
              const text = parsed.text
                ? `<strong>${escapeHtml(parsed.key)}.</strong> ${escapeHtml(parsed.text)}`
                : escapeHtml(parsed.key);
              const selected = String(val) === String(parsed.key)
                || (extractOptionKeyFromValue(val) !== null && extractOptionKeyFromValue(val) === String(parsed.key).toLowerCase());
              return `
                <label class="radio-pill ${selected ? 'selected' : ''}">
                  <input type="radio" name="q-radio-${q.num}" data-qnum="${q.num}" value="${escapeHtml(parsed.key)}" ${selected ? 'checked' : ''} />
                  <span>${text}</span>
                </label>
              `;
            }).join('')}
          </div>
        `;
      } else if (group.inputKind === 'checkbox') {
        const opts = q.options || group.options || [];
        const isSingleKeyAnswer = /^[a-z]$/i.test(String(q.answer || '').trim());
        const selectedKeys = new Set(
          String(val || '')
            .split(/\s*[,;/]\s*/)
            .map((x) => (extractOptionKeyFromValue(x) || x.trim().toLowerCase()))
            .filter(Boolean)
        );
        if (isSingleKeyAnswer) {
          controlHtml = `
            <div class="radio-options">
              ${opts.map((opt) => {
                const parsed = parseOptionItem(opt);
                const text = parsed.text
                  ? `<strong>${escapeHtml(parsed.key)}.</strong> ${escapeHtml(parsed.text)}`
                  : escapeHtml(parsed.key);
                const selected = selectedKeys.has(String(parsed.key).toLowerCase());
                return `
                  <label class="radio-pill ${selected ? 'selected' : ''}">
                    <input type="radio" name="q-radio-${q.num}" data-qnum="${q.num}" value="${escapeHtml(parsed.key)}" ${selected ? 'checked' : ''} />
                    <span>${text}</span>
                  </label>
                `;
              }).join('')}
            </div>
          `;
        } else {
          controlHtml = `
            <div class="radio-options">
              ${opts.map((opt) => {
                const parsed = parseOptionItem(opt);
                const text = parsed.text
                  ? `<strong>${escapeHtml(parsed.key)}.</strong> ${escapeHtml(parsed.text)}`
                  : escapeHtml(parsed.key);
                const selected = selectedKeys.has(String(parsed.key).toLowerCase());
                return `
                  <label class="radio-pill ${selected ? 'selected' : ''}">
                    <input type="checkbox" name="q-check-${q.num}" data-qnum="${q.num}" value="${escapeHtml(parsed.key)}" ${selected ? 'checked' : ''} />
                    <span>${text}</span>
                  </label>
                `;
              }).join('')}
            </div>
          `;
        }
      } else {
        controlHtml = `
          <input type="text" class="q-input" data-qnum="${q.num}" value="${escapeHtml(val)}" placeholder="Nhập đáp án..." autocomplete="off" spellcheck="false" aria-label="Question ${q.num}" />
          <div class="word-limit-warn ${wordWarn ? '' : 'hidden'}" data-warn="${q.num}">${escapeHtml(wordWarn)}</div>
        `;
      }

      return `
        <div class="q-item ${isFlagged ? 'flagged' : ''}" id="q-wrap-${q.num}">
          <div class="q-item-row">
            <span class="q-num-badge ${isFlagged ? 'flagged' : isAns ? 'answered' : ''}" data-qbadge="${q.num}">${q.num}</span>
            <div class="q-content">
              <p class="q-prompt">${escapeHtml(q.prompt)}</p>
              ${controlHtml}
            </div>
            <button type="button" class="flag-btn ${isFlagged ? 'flagged' : ''}" data-flag="${q.num}" title="Đánh dấu xem lại">⚑</button>
          </div>
        </div>
      `;
    }).join('');

    return `${diagramHtml}${wordBankHtml}${itemsHtml}`;
  }

  function renderRunner(main) {
    if (!state.draft) {
      main.innerHTML = `
        <div class="container">
          <div class="card card-pad empty-state">
            <div class="empty-icon">✎</div>
            <h3>Chưa có đề thi đang mở</h3>
            <p>Hãy chọn một đề Full Test hoặc luyện từng Passage ở trang chủ để bắt đầu làm bài.</p>
            <button class="btn btn-primary" id="btn-back-home-empty" type="button">Chọn đề thi</button>
          </div>
        </div>
      `;
      document.getElementById('btn-back-home-empty')?.addEventListener('click', () => switchView('home'));
      return;
    }

    const test = findTest(state.draft.testId);
    if (!test) return;

    const activeSections = getActiveSections(test, state.draft.sectionNum);
    const currentSec = activeSections.find((s) => s.number === state.draft.activeSectionNum) || activeSections[0];
    state.draft.activeSectionNum = currentSec.number;
    const prog = getDraftProgress(state.draft);

    const tabsHtml = activeSections.map((s) => {
      const sNums = [];
      for (const g of s.groups) for (const q of g.questions) sNums.push(q.num);
      const sAns = sNums.filter((n) => state.draft.answers[n] && String(state.draft.answers[n]).trim() !== '').length;
      return `
        <button class="section-tab ${s.number === currentSec.number ? 'active' : ''}" data-sec-tab="${s.number}" type="button">
          <span>Passage ${s.number}</span>
          <span class="tab-count">${sAns}/${sNums.length}</span>
        </button>
      `;
    }).join('');

    const paragraphsHtml = currentSec.paragraphs.map((p) => {
      const savedHtml = state.draft.highlights && state.draft.highlights[currentSec.id + ':' + p.label];
      return `
        <div class="passage-paragraph">
          <span class="para-label">${escapeHtml(p.label)}</span>
          <div class="para-text" data-para-key="${escapeHtml(currentSec.id + ':' + p.label)}" style="--passage-font-size:${state.passageFontSize}px;">
            ${savedHtml || renderParagraphText(p.text)}
          </div>
        </div>
      `;
    }).join('');

    const groupsHtml = currentSec.groups.map((g) => {
      const qt = getQT(g.type);
      return `
        <section class="q-group">
          <div class="q-group-header">
            <div class="q-group-meta">
              <span class="badge badge-primary">Questions ${escapeHtml(g.range)}</span>
              <span class="badge badge-neutral">${escapeHtml(qt.nameVi)}</span>
              ${g.wordLimit ? `<span class="badge badge-warning">${escapeHtml(g.wordLimit)}</span>` : ''}
            </div>
            <h3>${escapeHtml(g.title)}</h3>
            <p class="q-group-instructions">${escapeHtml(g.instructions || '')}</p>
          </div>
          ${renderGroupBody(g)}
        </section>
      `;
    }).join('');

    const paletteHtml = prog.nums.map((item) => {
      const isAns = state.draft.answers[item.num] && String(state.draft.answers[item.num]).trim() !== '';
      const isFlag = Boolean(state.draft.flags[item.num]);
      const isCur = item.sectionNum === currentSec.number;
      return `
        <button type="button" class="palette-btn ${isFlag ? 'flagged' : isAns ? 'answered' : ''} ${isCur ? 'current-sec' : ''}" data-jump-q="${item.num}" data-jump-sec="${item.sectionNum}" title="Câu ${item.num}">
          ${item.num}
        </button>
      `;
    }).join('');

    main.innerHTML = `
      <div class="runner-wrapper">
        <div class="runner-subbar">
          <div class="section-tabs">
            <strong style="margin-right:6px;font-size:13.5px;">${escapeHtml(test.title)}</strong>
            ${tabsHtml}
          </div>
          <div class="runner-tools">
            <span class="tester-chip" title="Người đang làm bài">👤 ${escapeHtml(state.draft.testerName || state.testerName || 'Ẩn danh')}</span>
            <button class="btn btn-sm btn-ghost" id="btn-save-exit" type="button">Lưu & Thoát</button>
            <button class="btn btn-sm btn-success" id="btn-submit-top" type="button">Nộp bài</button>
          </div>
        </div>

        <div class="mobile-pane-switch">
          <button class="btn btn-sm ${state.runnerMobilePane === 'passage' ? 'btn-primary' : ''}" data-mobile-pane="passage" type="button" style="flex:1;">Đoạn văn</button>
          <button class="btn btn-sm ${state.runnerMobilePane === 'questions' ? 'btn-primary' : ''}" data-mobile-pane="questions" type="button" style="flex:1;">Câu hỏi (${prog.answered}/${prog.total})</button>
        </div>

        <div class="runner-split ${state.runnerMobilePane === 'passage' ? 'show-passage' : 'show-questions'}" id="runner-split">
          <div class="pane passage-pane" id="passage-pane">
            <div class="passage-header">
              <div class="passage-kicker">Reading Passage ${currentSec.number} • Questions ${escapeHtml(currentSec.questionRange || '')}</div>
              <h2>${escapeHtml(currentSec.title)}</h2>
              ${currentSec.subtitle ? `<p class="passage-subtitle">${escapeHtml(currentSec.subtitle)}</p>` : ''}
            </div>

            <div class="passage-toolbar">
              <div class="passage-toolbar-group">
                <button class="btn btn-sm" id="btn-highlight-sel" type="button" title="Bôi đen đoạn text rồi bấm để đánh dấu">🖍 Highlight</button>
                <button class="btn btn-sm btn-ghost" id="btn-clear-hl" type="button">Xóa highlight</button>
              </div>
              <div class="passage-toolbar-group">
                <button class="btn btn-sm" id="btn-font-dec" type="button" title="Giảm cỡ chữ">A-</button>
                <span style="font-size:11.5px;color:var(--text-muted);">${Math.round(state.passageFontSize)}px</span>
                <button class="btn btn-sm" id="btn-font-inc" type="button" title="Tăng cỡ chữ">A+</button>
              </div>
            </div>

            <div id="passage-body">
              ${paragraphsHtml}
            </div>
          </div>

          <div class="pane-divider" id="pane-divider" title="Kéo để thay đổi độ rộng"></div>

          <div class="pane questions-pane" id="questions-pane">
            ${groupsHtml}
          </div>
        </div>

        <div class="runner-footer">
          <div class="palette-scroll" id="palette-scroll">
            ${paletteHtml}
          </div>
          <div class="runner-footer-right">
            <span class="progress-mini-text" id="progress-mini-text">${prog.answered}/${prog.total} đã làm</span>
            <button class="btn btn-sm btn-success" id="btn-submit-bottom" type="button">Nộp bài</button>
          </div>
        </div>
      </div>
    `;

    bindRunnerEvents(currentSec, test);
    updateTimerPill();
  }

  function refreshQuestionIndicators(qNum) {
    const val = state.draft.answers[qNum] || '';
    const isAns = String(val).trim() !== '';
    const isFlag = Boolean(state.draft.flags[qNum]);

    // Update badge
    const badge = document.querySelector(`[data-qbadge="${qNum}"]`);
    if (badge) {
      badge.classList.toggle('answered', isAns && !isFlag);
      badge.classList.toggle('flagged', isFlag);
    }

    // Update item wrap & flag button
    const wrap = document.getElementById(`q-wrap-${qNum}`);
    if (wrap && wrap.classList.contains('q-item')) {
      wrap.classList.toggle('flagged', isFlag);
    }
    const flagBtn = document.querySelector(`[data-flag="${qNum}"]`);
    if (flagBtn) flagBtn.classList.toggle('flagged', isFlag);

    // Update palette button
    const pBtn = document.querySelector(`[data-jump-q="${qNum}"]`);
    if (pBtn) {
      pBtn.classList.toggle('answered', isAns && !isFlag);
      pBtn.classList.toggle('flagged', isFlag);
    }

    // Update progress counter & tab counts
    const prog = getDraftProgress(state.draft);
    const progEl = document.getElementById('progress-mini-text');
    if (progEl) progEl.textContent = `${prog.answered}/${prog.total} đã làm`;

    const test = findTest(state.draft.testId);
    if (test) {
      const secs = getActiveSections(test, state.draft.sectionNum);
      for (const s of secs) {
        const sNums = [];
        for (const g of s.groups) for (const q of g.questions) sNums.push(q.num);
        const sAns = sNums.filter((n) => state.draft.answers[n] && String(state.draft.answers[n]).trim() !== '').length;
        const tab = document.querySelector(`[data-sec-tab="${s.number}"] .tab-count`);
        if (tab) tab.textContent = `${sAns}/${sNums.length}`;
      }
    }
  }

  function bindRunnerEvents(currentSec, test) {
    // Section tabs
    document.querySelectorAll('[data-sec-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.draft.activeSectionNum = Number(btn.dataset.secTab);
        saveJSON(STORAGE_KEYS.draft, state.draft);
        render();
      });
    });

    // Mobile pane switch
    document.querySelectorAll('[data-mobile-pane]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.runnerMobilePane = btn.dataset.mobilePane;
        const split = document.getElementById('runner-split');
        if (split) {
          split.classList.toggle('show-passage', state.runnerMobilePane === 'passage');
          split.classList.toggle('show-questions', state.runnerMobilePane === 'questions');
        }
        document.querySelectorAll('[data-mobile-pane]').forEach((b) => {
          b.classList.toggle('btn-primary', b.dataset.mobilePane === state.runnerMobilePane);
        });
      });
    });

    // Font size
    document.getElementById('btn-font-dec')?.addEventListener('click', () => {
      state.passageFontSize = Math.max(13, state.passageFontSize - 1);
      localStorage.setItem(STORAGE_KEYS.fontSize, state.passageFontSize);
      render();
    });
    document.getElementById('btn-font-inc')?.addEventListener('click', () => {
      state.passageFontSize = Math.min(21, state.passageFontSize + 1);
      localStorage.setItem(STORAGE_KEYS.fontSize, state.passageFontSize);
      render();
    });

    // Highlight selected text inside passage
    document.getElementById('btn-highlight-sel')?.addEventListener('click', () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) {
        showToast('Hãy bôi đen một cụm từ trong đoạn văn trước.', 'warning');
        return;
      }
      const range = sel.getRangeAt(0);
      const passageBody = document.getElementById('passage-body');
      if (!passageBody || !passageBody.contains(range.commonAncestorContainer)) {
        showToast('Chỉ hỗ trợ highlight trong nội dung đoạn văn.', 'warning');
        return;
      }
      try {
        const mark = document.createElement('mark');
        mark.className = 'user-hl';
        mark.title = 'Click để bỏ highlight';
        range.surroundContents(mark);
        sel.removeAllRanges();
        persistPassageHighlights();
      } catch (_) {
        showToast('Hãy chọn text trong cùng một đoạn văn để highlight.', 'warning');
      }
    });

    // Click existing highlight to remove it
    document.getElementById('passage-body')?.addEventListener('click', (e) => {
      if (e.target && e.target.tagName === 'MARK' && e.target.classList.contains('user-hl')) {
        const mark = e.target;
        const parent = mark.parentNode;
        while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
        parent.removeChild(mark);
        parent.normalize();
        persistPassageHighlights();
      }
    });

    document.getElementById('btn-clear-hl')?.addEventListener('click', () => {
      if (!state.draft.highlights) state.draft.highlights = {};
      for (const p of currentSec.paragraphs) {
        delete state.draft.highlights[currentSec.id + ':' + p.label];
      }
      saveJSON(STORAGE_KEYS.draft, state.draft);
      render();
      showToast('Đã xóa highlight của đoạn văn này.', 'neutral');
    });

    // Save & Exit
    document.getElementById('btn-save-exit')?.addEventListener('click', () => {
      saveJSON(STORAGE_KEYS.draft, state.draft);
      showToast('Đã lưu bài làm. Bạn có thể tiếp tục bất cứ lúc nào.', 'success');
      switchView('home');
    });

    // Submit buttons
    document.getElementById('btn-submit-top')?.addEventListener('click', promptSubmitDraft);
    document.getElementById('btn-submit-bottom')?.addEventListener('click', promptSubmitDraft);

    // Answer inputs
    document.querySelectorAll('select[data-qnum]').forEach((el) => {
      el.addEventListener('change', () => {
        const num = Number(el.dataset.qnum);
        state.draft.answers[num] = el.value;
        saveJSON(STORAGE_KEYS.draft, state.draft);
        refreshQuestionIndicators(num);
      });
    });

    document.querySelectorAll('input[type="radio"][data-qnum]').forEach((el) => {
      el.addEventListener('change', () => {
        const num = Number(el.dataset.qnum);
        state.draft.answers[num] = el.value;
        saveJSON(STORAGE_KEYS.draft, state.draft);
        // Update selected styling on pills in same radio group
        const group = el.closest('.radio-options');
        if (group) {
          group.querySelectorAll('.radio-pill').forEach((pill) => {
            const input = pill.querySelector('input');
            pill.classList.toggle('selected', Boolean(input && input.checked));
          });
        }
        refreshQuestionIndicators(num);
      });
    });

    document.querySelectorAll('input[type="checkbox"][data-qnum]').forEach((el) => {
      el.addEventListener('change', () => {
        const num = Number(el.dataset.qnum);
        const group = el.closest('.radio-options');
        const checkedVals = [];
        if (group) {
          group.querySelectorAll('input[type="checkbox"][data-qnum]').forEach((inp) => {
            const pill = inp.closest('.radio-pill');
            if (pill) pill.classList.toggle('selected', inp.checked);
            if (inp.checked) checkedVals.push(String(inp.value).trim());
          });
        }
        state.draft.answers[num] = checkedVals.sort().join(',');
        saveJSON(STORAGE_KEYS.draft, state.draft);
        refreshQuestionIndicators(num);
      });
    });

    document.querySelectorAll('input[type="text"][data-qnum]').forEach((el) => {
      el.addEventListener('input', () => {
        const num = Number(el.dataset.qnum);
        state.draft.answers[num] = el.value;
        saveJSON(STORAGE_KEYS.draft, state.draft);
        refreshQuestionIndicators(num);

        // Live word count warning
        const warnEl = document.querySelector(`[data-warn="${num}"]`);
        if (warnEl) {
          const maxW = findMaxWordsForQuestion(test, num);
          const wc = countWords(el.value);
          if (maxW && wc > maxW) {
            warnEl.textContent = `Vượt quá giới hạn (${wc}/${maxW} từ)`;
            warnEl.classList.remove('hidden');
          } else {
            warnEl.classList.add('hidden');
          }
        }
      });
    });

    // Flag buttons
    document.querySelectorAll('[data-flag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const num = Number(btn.dataset.flag);
        state.draft.flags[num] = !state.draft.flags[num];
        saveJSON(STORAGE_KEYS.draft, state.draft);
        refreshQuestionIndicators(num);
      });
    });

    // Palette jump
    document.querySelectorAll('[data-jump-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qNum = Number(btn.dataset.jumpQ);
        const targetSec = Number(btn.dataset.jumpSec);
        const scrollToQ = () => {
          const el = document.getElementById(`q-wrap-${qNum}`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            el.classList.add('active-focus');
            setTimeout(() => el.classList.remove('active-focus'), 1400);
          }
        };
        if (state.draft.activeSectionNum !== targetSec) {
          state.draft.activeSectionNum = targetSec;
          state.runnerMobilePane = 'questions';
          saveJSON(STORAGE_KEYS.draft, state.draft);
          render();
          setTimeout(scrollToQ, 80);
        } else {
          if (window.innerWidth <= 960 && state.runnerMobilePane !== 'questions') {
            state.runnerMobilePane = 'questions';
            const split = document.getElementById('runner-split');
            if (split) {
              split.classList.remove('show-passage');
              split.classList.add('show-questions');
            }
          }
          scrollToQ();
        }
      });
    });

    // Resizable split-pane divider
    const divider = document.getElementById('pane-divider');
    const split = document.getElementById('runner-split');
    if (divider && split) {
      let dragging = false;
      divider.addEventListener('mousedown', (e) => {
        dragging = true;
        divider.classList.add('dragging');
        e.preventDefault();
      });
      const onMove = (e) => {
        if (!dragging) return;
        const rect = split.getBoundingClientRect();
        const pct = Math.min(72, Math.max(28, ((e.clientX - rect.left) / rect.width) * 100));
        split.style.gridTemplateColumns = `${pct}% 6px ${100 - pct}%`;
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        divider.classList.remove('dragging');
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    }
  }

  function findMaxWordsForQuestion(test, qNum) {
    for (const s of test.sections) {
      for (const g of s.groups) {
        if (g.questions.some((q) => q.num === qNum)) {
          return g.inputKind === 'text' ? parseMaxWords(g.wordLimit) : null;
        }
      }
    }
    return null;
  }

  function persistPassageHighlights() {
    if (!state.draft) return;
    if (!state.draft.highlights) state.draft.highlights = {};
    document.querySelectorAll('[data-para-key]').forEach((el) => {
      const key = el.dataset.paraKey;
      if (el.querySelector('mark.user-hl')) {
        state.draft.highlights[key] = el.innerHTML;
      } else {
        delete state.draft.highlights[key];
      }
    });
    saveJSON(STORAGE_KEYS.draft, state.draft);
  }

  // =========================================================
  // VIEW 3: Detailed Results & Review
  // =========================================================
  function renderResults(main) {
    const res = state.currentResult || state.history[0];
    if (!res) {
      main.innerHTML = `
        <div class="container">
          <div class="card card-pad empty-state">
            <div class="empty-icon">📊</div>
            <h3>Chưa có kết quả bài thi</h3>
            <p>Hoàn thành một đề thi hoặc một Passage để xem bảng điểm chi tiết và giải thích từng câu.</p>
            <button class="btn btn-primary" id="btn-res-home" type="button">Về trang chọn đề</button>
          </div>
        </div>
      `;
      document.getElementById('btn-res-home')?.addEventListener('click', () => switchView('home'));
      return;
    }

    // Per-type breakdown for this attempt
    const typeMap = {};
    for (const item of res.items) {
      if (!typeMap[item.type]) typeMap[item.type] = { type: item.type, correct: 0, wrong: 0, skipped: 0, total: 0 };
      const t = typeMap[item.type];
      t.total++;
      if (item.isSkipped) t.skipped++;
      else if (item.isCorrect) t.correct++;
      else t.wrong++;
    }
    const typeRows = Object.values(typeMap)
      .map((t) => Object.assign({}, t, { accuracy: t.total ? Math.round((t.correct / t.total) * 100) : 0 }))
      .sort((a, b) => a.accuracy - b.accuracy);

    const sectionCards = res.sectionStats.map((s) => {
      const tone = getAccuracyTone(s.accuracy);
      return `
        <div class="card card-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>Passage ${s.sectionNum}</strong>
            <span class="badge badge-${tone === 'good' ? 'success' : tone === 'warn' ? 'warning' : 'danger'}">${s.accuracy}%</span>
          </div>
          <div style="font-size:13px;color:var(--text-secondary);margin-bottom:10px;">${escapeHtml(s.title)}</div>
          <div style="font-size:20px;font-weight:800;margin-bottom:8px;">${s.correct}/${s.total} <span style="font-size:12.5px;font-weight:500;color:var(--text-muted);">câu đúng</span></div>
          <div class="progress-bar-track"><div class="progress-bar-fill ${tone}" style="width:${s.accuracy}%;"></div></div>
        </div>
      `;
    }).join('');

    const bandGridHtml = BAND_TABLE.map((row) => {
      const active = row.band === res.band;
      return `
        <div class="band-cell ${active ? 'active' : ''}">
          <div class="b-score">${row.band.toFixed(1)}</div>
          <div class="b-raw">${row.min === row.max ? row.min : row.min + '–' + row.max}/40</div>
        </div>
      `;
    }).join('');

    const filter = state.resultsFilter || 'all';
    const filteredItems = res.items.filter((it) => {
      if (filter === 'wrong') return !it.isCorrect && !it.isSkipped;
      if (filter === 'skipped') return it.isSkipped;
      if (filter === 'flagged') return it.isFlagged;
      if (filter === 'correct') return it.isCorrect;
      return true;
    });

    const reviewHtml = filteredItems.length ? filteredItems.map((it) => {
      const qt = getQT(it.type);
      const statusCls = it.isSkipped ? 'skipped' : it.isCorrect ? 'correct' : 'wrong';
      const statusBadge = it.isSkipped
        ? '<span class="badge badge-warning">Bỏ qua</span>'
        : it.isCorrect
          ? '<span class="badge badge-success">Đúng</span>'
          : '<span class="badge badge-danger">Sai</span>';

      const altList = (it.acceptedAnswers || []).filter((a) => normalizeAnswer(a) !== normalizeAnswer(it.correctAnswer));

      return `
        <div class="review-item ${statusCls}">
          <div class="review-top">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
              <span class="q-num-badge" style="background:${it.isCorrect ? 'var(--success)' : it.isSkipped ? 'var(--warning)' : 'var(--danger)'};">Q${it.num}</span>
              ${statusBadge}
              <span class="badge badge-neutral">Passage ${it.sectionNum}</span>
              <span class="badge badge-primary">${escapeHtml(qt.nameVi)}</span>
              ${it.isFlagged ? '<span class="badge badge-flag">⚑ Đã đánh dấu</span>' : ''}
              ${it.wordExceeded ? '<span class="badge badge-warning">⚠ Quá số từ</span>' : ''}
            </div>
          </div>
          <div style="font-size:14px;font-weight:600;margin-bottom:6px;">${escapeHtml(it.prompt)}</div>
          <div class="review-answers">
            <div class="ans-box">
              <strong>Đáp án của bạn</strong>
              <span style="color:${it.isCorrect ? 'var(--success)' : it.isSkipped ? 'var(--warning)' : 'var(--danger)'};font-weight:700;">
                ${it.isSkipped ? '(Không trả lời)' : escapeHtml(it.userAnswer)}
              </span>
            </div>
            <div class="ans-box">
              <strong>Đáp án đúng</strong>
              <span style="color:var(--success);font-weight:700;">${escapeHtml(it.correctAnswer)}</span>
              ${altList.length ? `<div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">Biến thể chấp nhận: ${escapeHtml(altList.join(', '))}</div>` : ''}
            </div>
          </div>
          ${it.explanation ? `<div class="review-explanation"><strong>Giải thích:</strong> ${escapeHtml(it.explanation)}</div>` : ''}
        </div>
      `;
    }).join('') : `<div class="empty-state"><p>Không có câu hỏi nào khớp bộ lọc này.</p></div>`;

    const wrongCount = res.items.filter((i) => !i.isCorrect && !i.isSkipped).length;
    const flaggedCount = res.items.filter((i) => i.isFlagged).length;

    main.innerHTML = `
      <div class="container">
        <div class="score-hero">
          <div class="band-circle">
            <span>Band Score</span>
            <strong>${res.band.toFixed(1)}</strong>
          </div>
          <div class="score-hero-info">
            <h1>${escapeHtml(res.testTitle)}${res.sectionNum ? ' — Passage ' + res.sectionNum : ''}</h1>
            <p>
              Người test: <strong>${escapeHtml(res.testerName || 'Ẩn danh')}</strong>
              <button class="btn btn-sm" id="btn-edit-result-name" type="button" style="margin-left:6px;padding:2px 8px;font-size:11.5px;background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.35);">Đổi tên</button>
              • Nộp lúc ${formatDate(res.submittedAt)} • Thời gian: ${formatTime(res.elapsedSeconds)}${res.sectionNum ? ' • Band ước tính quy đổi sang thang 40 câu' : ''}
            </p>
            <div class="score-stats-row">
              <span class="score-stat-chip">✓ Đúng: <strong>${res.rawScore}/${res.totalQuestions}</strong> (${res.accuracy}%)</span>
              <span class="score-stat-chip">✕ Sai: <strong>${wrongCount}</strong></span>
              <span class="score-stat-chip">− Bỏ qua: <strong>${res.skippedCount}</strong></span>
            </div>
          </div>
          <div class="score-hero-actions">
            <button class="btn" id="btn-retake-test" type="button" style="background:#fff;color:#1e3a8a;border:none;">Làm lại đề này</button>
            <button class="btn" id="btn-res-analytics" type="button" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.35);">Thống kê của ${escapeHtml(res.testerName || 'bạn')}</button>
          </div>
        </div>

        <div class="grid-3">${sectionCards}</div>

        <div class="grid-2">
          <div class="card card-pad">
            <div class="section-title"><span>Phân tích theo dạng câu hỏi (lượt này)</span></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Dạng bài</th>
                    <th>Đúng/Tổng</th>
                    <th>Sai / Bỏ</th>
                    <th>Tỉ lệ</th>
                  </tr>
                </thead>
                <tbody>
                  ${typeRows.map((t) => {
                    const tone = getAccuracyTone(t.accuracy);
                    return `
                      <tr>
                        <td><strong>${escapeHtml(getQT(t.type).nameVi)}</strong></td>
                        <td>${t.correct}/${t.total}</td>
                        <td>${t.wrong} / ${t.skipped}</td>
                        <td><span class="badge badge-${tone === 'good' ? 'success' : tone === 'warn' ? 'warning' : 'danger'}">${t.accuracy}%</span></td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card card-pad">
            <div class="section-title"><span>Bảng quy đổi Band IELTS Academic Reading</span></div>
            <div class="band-grid">${bandGridHtml}</div>
          </div>
        </div>

        <div class="card card-pad">
          <div class="section-title" style="flex-wrap:wrap;">
            <span>Đáp án chi tiết & Giải thích (${filteredItems.length} câu)</span>
            <div class="filter-pills">
              <button class="filter-pill ${filter === 'all' ? 'active' : ''}" data-res-filter="all" type="button">Tất cả (${res.totalQuestions})</button>
              <button class="filter-pill ${filter === 'wrong' ? 'active' : ''}" data-res-filter="wrong" type="button">Sai (${wrongCount})</button>
              <button class="filter-pill ${filter === 'skipped' ? 'active' : ''}" data-res-filter="skipped" type="button">Bỏ qua (${res.skippedCount})</button>
              <button class="filter-pill ${filter === 'flagged' ? 'active' : ''}" data-res-filter="flagged" type="button">Đánh dấu (${flaggedCount})</button>
              <button class="filter-pill ${filter === 'correct' ? 'active' : ''}" data-res-filter="correct" type="button">Đúng (${res.rawScore})</button>
            </div>
          </div>
          ${reviewHtml}
        </div>
      </div>
    `;

    document.getElementById('btn-retake-test')?.addEventListener('click', () => {
      beginTest(res.testId, res.sectionNum);
    });
    document.getElementById('btn-edit-result-name')?.addEventListener('click', () => {
      openModal(
        'Cập nhật tên người test',
        `<input id="modal-edit-name-input" class="tester-input" type="text" value="${escapeHtml(res.testerName || '')}" placeholder="Nhập họ tên..." style="width:100%;" />`,
        [
          { label: 'Hủy', className: 'btn-ghost' },
          {
            label: 'Lưu tên mới',
            className: 'btn-primary',
            onClick: () => {
              const inp = document.getElementById('modal-edit-name-input');
              const newName = inp ? inp.value.trim() : '';
              if (!newName) return showToast('Tên không được để trống.', 'warning');
              res.testerName = newName;
              setTesterName(newName);
              const idx = state.history.findIndex((h) => h.id === res.id);
              if (idx >= 0) state.history[idx].testerName = newName;
              saveJSON(STORAGE_KEYS.history, state.history);
              updateScoreNameOnServer(res.id, newName);
              render();
              showToast(
                state.syncMode === 'supabase'
                  ? `Đã đổi tên hiển thị local thành "${newName}" (bản ghi công khai trên Supabase không cho sửa để bảo mật).`
                  : `Đã cập nhật tên thành "${newName}".`,
                state.syncMode === 'supabase' ? 'warning' : 'success'
              );
            }
          }
        ]
      );
      setTimeout(() => document.getElementById('modal-edit-name-input')?.focus(), 40);
    });
    document.getElementById('btn-res-analytics')?.addEventListener('click', () => {
      openTesterProfile(res.testerName || 'Ẩn danh');
    });
    main.querySelectorAll('[data-res-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.resultsFilter = btn.dataset.resFilter;
        render();
      });
    });
  }

  // =========================================================
  // VIEW 4: Analytics & Skill Recommendations
  // =========================================================
  function buildTrendSvg(trend) {
    if (!trend || trend.length === 0) return '';
    const w = 520;
    const h = 190;
    const padL = 38;
    const padR = 18;
    const padT = 18;
    const padB = 34;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;

    const gridLines = [3, 5, 7, 9].map((b) => {
      const y = padT + chartH - (b / 9) * chartH;
      return `
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="currentColor" opacity="0.55">${b}.0</text>
      `;
    }).join('');

    const pts = trend.map((d, i) => {
      const x = trend.length === 1 ? padL + chartW / 2 : padL + (i / (trend.length - 1)) * chartW;
      const y = padT + chartH - (Math.min(9, Math.max(0, d.band)) / 9) * chartH;
      return { x, y, d };
    });

    const polyline = pts.length > 1
      ? `<polyline fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${pts.map((p) => `${p.x},${p.y}`).join(' ')}" />`
      : '';

    const dots = pts.map((p) => `
      <g>
        <circle cx="${p.x}" cy="${p.y}" r="5" fill="var(--surface)" stroke="var(--primary)" stroke-width="2.5" />
        <text x="${p.x}" y="${p.y - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--primary)">${p.d.band.toFixed(1)}</text>
        <text x="${p.x}" y="${h - 10}" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.65">${escapeHtml(p.d.label)}</text>
      </g>
    `).join('');

    return `
      <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Biểu đồ Band Score qua các lần thi">
        ${gridLines}
        ${polyline}
        ${dots}
      </svg>
    `;
  }

  function renderAnalytics(main) {
    const tests = getAllTests();
    const testers = getUniqueTesters();
    const stats = aggregateAnalytics(state.history, state.analyticsFilter, state.analyticsTesterFilter);

    const filterOptions = [
      `<option value="all" ${state.analyticsFilter === 'all' ? 'selected' : ''}>Tất cả đề đã làm</option>`,
      ...tests.map((t) => `<option value="${escapeHtml(t.id)}" ${state.analyticsFilter === t.id ? 'selected' : ''}>${escapeHtml(t.title)}</option>`)
    ].join('');

    const testerFilterOptions = [
      `<option value="all" ${state.analyticsTesterFilter === 'all' ? 'selected' : ''}>Tất cả người test</option>`,
      ...testers.map((name) => `<option value="${escapeHtml(name)}" ${state.analyticsTesterFilter === name ? 'selected' : ''}>👤 ${escapeHtml(name)}</option>`)
    ].join('');

    // Leaderboard by tester name
    const testerMap = {};
    for (const h of state.history || []) {
      const name = String(h.testerName || 'Ẩn danh').trim() || 'Ẩn danh';
      if (!testerMap[name]) {
        testerMap[name] = { name, attempts: 0, bandSum: 0, bestBand: 0, totalCorrect: 0, totalQ: 0, lastAt: h.submittedAt };
      }
      const e = testerMap[name];
      e.attempts++;
      e.bandSum += Number(h.band) || 0;
      if ((Number(h.band) || 0) > e.bestBand) e.bestBand = Number(h.band) || 0;
      e.totalCorrect += h.rawScore || 0;
      e.totalQ += h.totalQuestions || 0;
      if (new Date(h.submittedAt) > new Date(e.lastAt)) e.lastAt = h.submittedAt;
    }
    const leaderboard = Object.values(testerMap)
      .map((e) => Object.assign({}, e, {
        avgBand: e.attempts ? (e.bandSum / e.attempts).toFixed(1) : '0.0',
        acc: e.totalQ ? Math.round((e.totalCorrect / e.totalQ) * 100) : 0
      }))
      .sort((a, b) => b.bestBand - a.bestBand || b.acc - a.acc);

    const hasData = stats.attemptsCount > 0;
    const isViewingSingleTester = state.analyticsTesterFilter && state.analyticsTesterFilter !== 'all';

    // Filtered attempt history list (for viewing individual tester's full results)
    const filteredHistory = (state.history || []).filter((att) => {
      const okTest = !state.analyticsFilter || state.analyticsFilter === 'all' || att.testId === state.analyticsFilter;
      const attName = String(att.testerName || 'Ẩn danh').trim() || 'Ẩn danh';
      const okTester = !isViewingSingleTester || attName === state.analyticsTesterFilter;
      return okTest && okTester;
    });

    const profileBannerHtml = isViewingSingleTester ? `
      <div class="tester-profile-banner">
        <div>
          <h2>👤 Hồ sơ thống kê: ${escapeHtml(state.analyticsTesterFilter)}</h2>
          <p>
            ${stats.attemptsCount} lượt thi • Band cao nhất: <strong>${stats.bestBand.toFixed(1)}</strong>
            • Band TB: <strong>${stats.avgBand.toFixed(1)}</strong>
            • Tỉ lệ đúng: <strong>${stats.overallAccuracy}%</strong>
            ${state.syncMode === 'supabase' ? ' • Công khai trên Supabase' : state.serverAvailable ? ' • Công khai trên server' : ' • Lưu trên trình duyệt này'}
          </p>
        </div>
        <div class="tester-profile-actions">
          <button class="btn btn-sm btn-white" id="btn-copy-tester-link" type="button">🔗 Sao chép link hồ sơ</button>
          <button class="btn btn-sm" id="btn-show-all-testers" type="button">← Tất cả người test</button>
        </div>
      </div>
    ` : '';

    // Recommendation cards (user's top weak types, or general priority types if no data yet)
    const recList = hasData
      ? (stats.weakestTypes.length ? stats.weakestTypes : stats.typeRanking.slice(0, 2))
      : ['true_false_not_given', 'matching_information', 'summary_completion', 'matching_headings'].map((id) => ({
          type: id,
          isStarter: true,
          accuracy: null,
          errorRate: null,
          missCount: 0,
          attempted: 0
        }));

    const recsHtml = recList.map((entry) => {
      const qt = getQT(entry.type);
      const toneCls = entry.isStarter ? 'info' : entry.status === 'priority' ? '' : entry.status === 'review' ? 'warn' : 'info';
      const statusBadge = entry.isStarter
        ? '<span class="badge badge-primary">Kĩ năng trọng tâm IELTS</span>'
        : `<span class="badge badge-${entry.status === 'priority' ? 'danger' : entry.status === 'review' ? 'warning' : 'success'}">Sai/bỏ qua ${entry.errorRate}% (${entry.missCount}/${entry.attempted} câu)</span>`;

      return `
        <div class="skill-rec-card ${toneCls}">
          <div class="skill-rec-head">
            <div>
              <h3>${escapeHtml(qt.nameVi)} <span style="font-weight:500;color:var(--text-muted);font-size:13.5px;">(${escapeHtml(qt.nameEn)})</span></h3>
              <span style="font-size:12px;color:var(--text-muted);">Nhóm kĩ năng: ${escapeHtml(qt.category || '')}</span>
            </div>
            ${statusBadge}
          </div>
          <div class="skill-rec-cols">
            <div class="skill-subbox">
              <h4>Kĩ năng cần rèn</h4>
              <ul>${(qt.coreSkills || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
            </div>
            <div class="skill-subbox">
              <h4>Bẫy thường gặp</h4>
              <ul>${(qt.commonTraps || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
            </div>
            <div class="skill-subbox">
              <h4>Mẹo làm bài hiệu quả</h4>
              <ul>${(qt.tips || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
            </div>
          </div>
          ${qt.recommendedDrill ? `<div class="skill-drill"><strong>Bài tập gợi ý:</strong> ${escapeHtml(qt.recommendedDrill)}</div>` : ''}
        </div>
      `;
    }).join('');

    main.innerHTML = `
      <div class="container">
        <div class="page-header">
          <div>
            <h1>${isViewingSingleTester ? `Thống kê chi tiết — ${escapeHtml(state.analyticsTesterFilter)}` : 'Bảng kết quả công khai & Phân tích kĩ năng'}</h1>
            <p>
              ${state.serverAvailable
                ? 'Kết quả thi được công khai theo tên người test (lưu chung trên server). Bấm vào tên để xem thống kê chi tiết từng người.'
                : 'Bấm vào tên từng người test để xem thống kê chi tiết, lịch sử bài thi và dạng câu hỏi thường sai.'}
            </p>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <select id="analytics-tester-select" class="q-select" aria-label="Lọc theo người test">${testerFilterOptions}</select>
            <select id="analytics-filter-select" class="q-select" aria-label="Lọc theo đề thi">${filterOptions}</select>
            ${state.history.length ? `<button class="btn btn-sm btn-ghost" id="btn-clear-history" type="button" style="color:var(--danger);">Xóa lịch sử</button>` : ''}
          </div>
        </div>

        ${profileBannerHtml}

        ${hasData ? `
          <div class="kpi-grid">
            <div class="kpi-card">
              <div class="kpi-label">Lượt làm bài</div>
              <div class="kpi-value">${stats.attemptsCount}</div>
              <div class="kpi-sub">${stats.totalQuestions} câu hỏi đã thống kê</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Band trung bình</div>
              <div class="kpi-value accent">${stats.avgBand.toFixed(1)}</div>
              <div class="kpi-sub">Band cao nhất: ${stats.bestBand.toFixed(1)}</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Độ chính xác chung</div>
              <div class="kpi-value ${stats.overallAccuracy >= 75 ? 'good' : stats.overallAccuracy >= 55 ? '' : 'bad'}">${stats.overallAccuracy}%</div>
              <div class="kpi-sub">${stats.totalCorrect}/${stats.totalQuestions} câu đúng</div>
            </div>
            <div class="kpi-card">
              <div class="kpi-label">Dạng bài cần ưu tiên</div>
              <div class="kpi-value bad" style="font-size:15.5px;line-height:1.3;">${stats.weakestTypes[0] ? escapeHtml(getQT(stats.weakestTypes[0].type).nameVi) : 'Rất ổn định!'}</div>
              <div class="kpi-sub">${stats.weakestTypes[0] ? `Tỉ lệ đúng ${stats.weakestTypes[0].accuracy}%` : 'Không có dạng sai nào'}</div>
            </div>
          </div>

          <div class="grid-2">
            <div class="card card-pad">
              <div class="section-title"><span>Xu hướng Band Score</span></div>
              <div class="trend-svg-wrap">${buildTrendSvg(stats.trend)}</div>
            </div>

            <div class="card card-pad">
              <div class="section-title"><span>So sánh Passage 1 / 2 / 3</span></div>
              ${stats.sectionSummary.map((s) => {
                const tone = getAccuracyTone(s.accuracy);
                return `
                  <div style="margin-bottom:14px;">
                    <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:5px;">
                      <strong>Passage ${s.sectionNum}</strong>
                      <span>${s.total ? `${s.correct}/${s.total} (${s.accuracy}%)` : 'Chưa làm'}</span>
                    </div>
                    <div class="progress-bar-track"><div class="progress-bar-fill ${tone}" style="width:${s.accuracy}%;"></div></div>
                  </div>
                `;
              }).join('')}
              <p style="margin:12px 0 0;font-size:12.5px;color:var(--text-muted);">
                Mẹo phân bổ thời gian: <strong>15–17 phút</strong> cho Passage 1, <strong>20 phút</strong> cho Passage 2, <strong>23–25 phút</strong> cho Passage 3.
              </p>
            </div>
          </div>

          <div class="card card-pad" style="margin-bottom:22px;">
            <div class="section-title">
              <span>Bảng điểm công khai theo người test (${leaderboard.length} người)</span>
              <span class="badge ${state.serverAvailable ? 'badge-success' : 'badge-neutral'}">${state.syncMode === 'supabase' ? '● Public Online (Supabase)' : state.syncMode === 'server' ? '● Public trên server' : '● Local trình duyệt'}</span>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Hạng</th>
                    <th>Người test</th>
                    <th>Số lượt</th>
                    <th>Band cao nhất</th>
                    <th>Band TB</th>
                    <th>Tỉ lệ đúng</th>
                    <th>Lần gần nhất</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${leaderboard.map((row, idx) => `
                    <tr>
                      <td><strong>#${idx + 1}</strong></td>
                      <td><button type="button" class="tester-chip" data-view-tester="${escapeHtml(row.name)}">👤 ${escapeHtml(row.name)}</button></td>
                      <td>${row.attempts}</td>
                      <td><span class="badge ${row.bestBand >= 7 ? 'badge-success' : row.bestBand >= 5.5 ? 'badge-primary' : 'badge-warning'}">Band ${row.bestBand.toFixed(1)}</span></td>
                      <td><strong>${row.avgBand}</strong></td>
                      <td>${row.totalCorrect}/${row.totalQ} (${row.acc}%)</td>
                      <td style="color:var(--text-muted);font-size:12.5px;">${formatDate(row.lastAt)}</td>
                      <td><button type="button" class="btn btn-sm ${state.analyticsTesterFilter === row.name ? 'btn-primary' : ''}" data-view-tester="${escapeHtml(row.name)}">Xem thống kê</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card card-pad" style="margin-bottom:22px;">
            <div class="section-title">
              <span>${isViewingSingleTester ? `Lịch sử các lượt thi của ${escapeHtml(state.analyticsTesterFilter)}` : 'Tất cả lượt thi đã lưu'} (${filteredHistory.length})</span>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Người test</th>
                    <th>Đề thi</th>
                    <th>Chế độ</th>
                    <th>Điểm số</th>
                    <th>Band</th>
                    <th>Thời gian</th>
                    <th>Ngày nộp</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${filteredHistory.map((att) => `
                    <tr>
                      <td><button type="button" class="tester-chip" data-view-tester="${escapeHtml(att.testerName || 'Ẩn danh')}">👤 ${escapeHtml(att.testerName || 'Ẩn danh')}</button></td>
                      <td><strong>${escapeHtml(att.testTitle)}</strong></td>
                      <td><span class="badge badge-neutral">${att.sectionNum ? 'Passage ' + att.sectionNum : 'Full Test'}</span></td>
                      <td><strong>${att.rawScore}/${att.totalQuestions}</strong> (${att.accuracy}%)</td>
                      <td><span class="badge ${att.band >= 7 ? 'badge-success' : att.band >= 5.5 ? 'badge-primary' : 'badge-warning'}">Band ${att.band.toFixed(1)}</span></td>
                      <td>${formatTime(att.elapsedSeconds)}</td>
                      <td style="color:var(--text-muted);font-size:12.5px;">${formatDate(att.submittedAt)}</td>
                      <td><button class="btn btn-sm" data-open-result="${escapeHtml(att.id)}" type="button">Xem bài làm</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card card-pad" style="margin-bottom:22px;">
            <div class="section-title"><span>Xếp hạng dạng bài theo tỉ lệ sai (cao → thấp)</span></div>
            ${stats.typeRanking.map((t) => {
              const qt = getQT(t.type);
              const tone = t.errorRate >= 45 ? 'bad' : t.errorRate >= 25 ? 'warn' : 'good';
              return `
                <div class="bar-chart-row">
                  <div class="bar-label">
                    <strong>${escapeHtml(qt.nameVi)}</strong>
                    <span>${escapeHtml(qt.nameEn)}</span>
                  </div>
                  <div class="bar-track">
                    <div class="bar-fill ${tone}" style="width:${Math.max(t.errorRate, 4)}%;"></div>
                  </div>
                  <div class="bar-stats">
                    ${t.errorRate}% sai
                    <small>${t.correct}/${t.attempted} đúng • ${t.wrong} sai • ${t.skipped} bỏ</small>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="card card-pad empty-state" style="margin-bottom:22px;">
            <div class="empty-icon">📈</div>
            <h3>Chưa có dữ liệu làm bài để xếp hạng</h3>
            <p>Hãy hoàn thành ít nhất 1 đề hoặc 1 Passage để hệ thống tự động thống kê các dạng bài bạn hay sai. Dưới đây là hướng dẫn 4 dạng bài trọng tâm nhất của IELTS Reading để bạn tham khảo trước.</p>
            <button class="btn btn-primary" id="btn-ana-start" type="button">Làm thử Test 1 ngay</button>
          </div>
        `}

        <div class="section-title">
          <span>${hasData ? 'Kế hoạch cải thiện kĩ năng cho các dạng hay sai nhất' : 'Cẩm nang 4 dạng bài thường mất điểm nhất'}</span>
        </div>
        ${recsHtml}
      </div>
    `;

    document.getElementById('analytics-tester-select')?.addEventListener('change', (e) => {
      state.analyticsTesterFilter = e.target.value;
      updateTesterUrlParam(state.analyticsTesterFilter);
      render();
    });
    document.getElementById('analytics-filter-select')?.addEventListener('change', (e) => {
      state.analyticsFilter = e.target.value;
      render();
    });
    document.getElementById('btn-show-all-testers')?.addEventListener('click', () => {
      state.analyticsTesterFilter = 'all';
      updateTesterUrlParam('all');
      render();
    });
    document.getElementById('btn-copy-tester-link')?.addEventListener('click', () => {
      copyTesterShareLink(state.analyticsTesterFilter);
    });
    main.querySelectorAll('[data-view-tester]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.analyticsTesterFilter = btn.dataset.viewTester || 'all';
        updateTesterUrlParam(state.analyticsTesterFilter);
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    main.querySelectorAll('[data-open-result]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const att = state.history.find((h) => h.id === btn.dataset.openResult);
        if (att) {
          state.currentResult = att;
          state.resultsFilter = 'all';
          switchView('results');
        }
      });
    });
    document.getElementById('btn-ana-start')?.addEventListener('click', () => beginTest('test-1', null));
    document.getElementById('btn-clear-history')?.addEventListener('click', () => {
      openModal(
        'Xóa lịch sử trên trình duyệt?',
        state.syncMode === 'supabase'
          ? '<p>Thao tác này chỉ xóa bộ nhớ đệm trên trình duyệt này (các bản ghi public trên Supabase được bảo vệ không cho xóa từ bên ngoài).</p>'
          : '<p>Hành động này sẽ xóa vĩnh viễn tất cả lượt làm bài và biểu đồ thống kê trên trình duyệt này.</p>',
        [
          { label: 'Hủy', className: 'btn-ghost' },
          {
            label: 'Xóa lịch sử',
            className: 'btn-danger',
            onClick: () => {
              state.history = [];
              state.currentResult = null;
              saveJSON(STORAGE_KEYS.history, state.history);
              clearScoresOnServer();
              render();
              showToast('Đã xóa toàn bộ lịch sử làm bài.', 'neutral');
            }
          }
        ]
      );
    });
  }

  // =========================================================
  // VIEW 5: Manage / JSON Import & Export
  // =========================================================
  function downloadTextFile(filename, text) {
    const blob = new Blob([text], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function renderManage(main) {
    const builtIn = Array.isArray(window.IELTS_TESTS) ? window.IELTS_TESTS : [];
    const custom = getSortedCustomTests();

    const testRows = custom.map((t) => `
      <tr>
        <td><strong>${escapeHtml(t.title)}</strong></td>
        <td><span class="badge badge-success">Mới import (JSON)</span></td>
        <td>${t.sections.length} passages</td>
        <td>${t.sections.reduce((a, s) => a + s.groups.reduce((x, g) => x + g.questions.length, 0), 0)} câu</td>
        <td style="display:flex;gap:6px;">
          <button class="btn btn-sm" data-view-answer-key="${escapeHtml(t.id)}" type="button">🔑 Đáp án</button>
          <button class="btn btn-sm" data-export-test="${escapeHtml(t.id)}" type="button">Xuất</button>
          <button class="btn btn-sm btn-ghost" data-del-test="${escapeHtml(t.id)}" type="button" style="color:var(--danger);">Xóa</button>
        </td>
      </tr>
    `).join('') + builtIn.map((t) => `
      <tr>
        <td><strong>${escapeHtml(t.title)}</strong></td>
        <td><span class="badge badge-primary">Có sẵn (từ sách)</span></td>
        <td>${t.sections.length} passages</td>
        <td>${t.sections.reduce((a, s) => a + s.groups.reduce((x, g) => x + g.questions.length, 0), 0)} câu</td>
        <td style="display:flex;gap:6px;">
          <button class="btn btn-sm" data-view-answer-key="${escapeHtml(t.id)}" type="button">🔑 Đáp án</button>
          <button class="btn btn-sm" data-export-test="${escapeHtml(t.id)}" type="button">Xuất JSON</button>
        </td>
      </tr>
    `).join('');

    main.innerHTML = `
      <div class="container">
        <div class="page-header">
          <div>
            <h1>Quản lý bộ đề & Nhập thêm đề từ sách</h1>
            <p>
              Hiện đã tích hợp nguyên văn <strong>toàn bộ ${builtIn.length} đề thi (${builtIn.reduce((sum, t) => sum + (t.sections ? t.sections.length : 0), 0)} passages, ${builtIn.reduce((sum, t) => sum + (t.totalQuestions || 40), 0).toLocaleString('en-US')} câu hỏi)</strong> từ sách kèm đáp án chuẩn.
              Bạn có thể nhập thêm đề tùy chỉnh dưới dạng JSON và lưu trực tiếp trong trình duyệt.
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm" id="btn-export-history" type="button">Xuất backup lịch sử</button>
            <button class="btn btn-sm" id="btn-download-template" type="button">Tải JSON mẫu</button>
          </div>
        </div>

        <div class="card card-pad" style="margin-bottom:20px;">
          <div class="section-title"><span>Danh sách đề thi hiện có</span></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Tên đề</th>
                  <th>Nguồn</th>
                  <th>Số phần</th>
                  <th>Số câu</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>${testRows}</tbody>
            </table>
          </div>
        </div>

        <div class="card card-pad">
          <div class="section-title">
            <span>Nhập đề mới (JSON — hỗ trợ 1 hoặc nhiều đề cùng lúc)</span>
            <label class="btn btn-sm" style="cursor:pointer;">
              Chọn file .json
              <input type="file" id="input-json-file" accept=".json,application/json" multiple style="display:none;" />
            </label>
          </div>
          <textarea id="import-json-text" class="code-textarea" placeholder='Dán 1 đối tượng JSON đề thi ({ id, title, sections... }), mảng nhiều đề ([{...}, {...}]), hoặc { "tests": [...] }...'></textarea>
          <div id="import-errors" style="margin-top:10px;color:var(--danger);font-size:13px;"></div>
          <div style="margin-top:12px;display:flex;gap:8px;justify-content:flex-end;">
            <button class="btn btn-primary" id="btn-import-json" type="button">Kiểm tra & Nhập đề</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-export-history')?.addEventListener('click', () => {
      downloadTextFile('ielts-reading-history.json', JSON.stringify(state.history, null, 2));
      showToast('Đã tải xuống file backup lịch sử.', 'success');
    });

    document.getElementById('btn-download-template')?.addEventListener('click', () => {
      const sample = {
        id: 'test-4-custom',
        number: 4,
        title: 'IELTS Reading Test 4 (Mẫu)',
        source: 'IELTS Reading Actual Tests 2021',
        durationMinutes: 60,
        totalQuestions: 40,
        sections: [
          {
            id: 't4-s1',
            number: 1,
            title: 'Sample Passage Title',
            subtitle: 'Optional subtitle',
            questionRange: '1-2',
            recommendedMinutes: 20,
            paragraphs: [
              { label: 'A', text: 'Replace with full paragraph A text.' }
            ],
            groups: [
              {
                id: 't4-s1-g1',
                range: '1-2',
                type: 'true_false_not_given',
                title: 'Questions 1-2',
                instructions: 'Write TRUE, FALSE or NOT GIVEN.',
                inputKind: 'radio',
                questions: [
                  {
                    num: 1,
                    prompt: 'Sample statement 1.',
                    options: ['TRUE', 'FALSE', 'NOT GIVEN'],
                    answer: 'TRUE',
                    explanation: 'Giải thích tiếng Việt...'
                  },
                  {
                    num: 2,
                    prompt: 'Sample statement 2.',
                    options: ['TRUE', 'FALSE', 'NOT GIVEN'],
                    answer: 'NOT GIVEN',
                    explanation: 'Giải thích tiếng Việt...'
                  }
                ]
              }
            ]
          }
        ]
      };
      downloadTextFile('ielts-test-template.json', JSON.stringify(sample, null, 2));
    });

    document.getElementById('input-json-file')?.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      const ta = document.getElementById('import-json-text');
      const errBox = document.getElementById('import-errors');
      if (errBox) errBox.innerHTML = '';

      if (files.length === 1) {
        const reader = new FileReader();
        reader.onload = () => {
          if (ta) ta.value = String(reader.result || '');
        };
        reader.readAsText(files[0], 'utf-8');
        return;
      }

      // Multiple files selected: read all and merge into one JSON array
      Promise.all(files.map((file) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || ''));
            if (Array.isArray(parsed)) resolve(parsed);
            else if (parsed && Array.isArray(parsed.tests)) resolve(parsed.tests);
            else resolve([parsed]);
          } catch (err) {
            reject(new Error(`${file.name}: ${err.message}`));
          }
        };
        reader.onerror = () => reject(new Error(`Không đọc được file ${file.name}`));
        reader.readAsText(file, 'utf-8');
      }))).then((groups) => {
        const merged = groups.flat();
        if (ta) ta.value = JSON.stringify(merged, null, 2);
        showToast(`Đã tải ${merged.length} đề từ ${files.length} file. Bấm "Kiểm tra & Nhập đề" để lưu.`, 'neutral');
      }).catch((err) => {
        if (errBox) errBox.textContent = 'Lỗi đọc file JSON: ' + err.message;
      });
    });

    document.getElementById('btn-import-json')?.addEventListener('click', () => {
      const ta = document.getElementById('import-json-text');
      const errBox = document.getElementById('import-errors');
      errBox.innerHTML = '';
      let parsed;
      try {
        parsed = JSON.parse(ta.value);
      } catch (err) {
        errBox.textContent = 'Lỗi cú pháp JSON: ' + err.message;
        return;
      }

      let testList = [];
      if (Array.isArray(parsed)) {
        testList = parsed;
      } else if (parsed && typeof parsed === 'object' && Array.isArray(parsed.tests)) {
        testList = parsed.tests;
      } else if (parsed && typeof parsed === 'object') {
        testList = [parsed];
      } else {
        errBox.textContent = 'JSON phải là một đối tượng đề thi hoặc mảng nhiều đề thi.';
        return;
      }

      if (testList.length === 0) {
        errBox.textContent = 'Danh sách đề thi trong JSON đang trống.';
        return;
      }

      const allErrors = [];
      const validTests = [];
      testList.forEach((item, idx) => {
        const errs = validateTestObject(item);
        const label = (item && (item.title || item.id)) ? String(item.title || item.id) : `Đề #${idx + 1}`;
        if (errs.length) {
          errs.forEach((msg) => allErrors.push(`[${label}] ${msg}`));
        } else {
          validTests.push(item);
        }
      });

      if (validTests.length === 0) {
        errBox.innerHTML = allErrors.map((e) => `• ${escapeHtml(e)}`).join('<br>');
        return;
      }

      let addedCount = 0;
      let updatedCount = 0;
      const nowBase = Date.now();
      validTests.forEach((t, idx) => {
        // Stamp importedAt so newly imported tests sort to the top (preserving batch order)
        t.importedAt = nowBase + (validTests.length - idx);
        const existsIdx = state.customTests.findIndex((x) => x.id === t.id);
        if (existsIdx >= 0) {
          state.customTests[existsIdx] = t;
          updatedCount++;
        } else {
          state.customTests.push(t);
          addedCount++;
        }
      });
      saveJSON(STORAGE_KEYS.customTests, state.customTests);

      const summary = [];
      if (addedCount > 0) summary.push(`thêm mới ${addedCount} đề`);
      if (updatedCount > 0) summary.push(`cập nhật ${updatedCount} đề`);
      const toastMsg = validTests.length === 1
        ? `Đã nhập "${validTests[0].title}" — đang lưu vào database...`
        : `Đã nhập ${validTests.length}/${testList.length} đề (${summary.join(', ')}) — đang lưu vào database...`;
      showToast(toastMsg, allErrors.length ? 'warning' : 'success');

      saveCustomTestsToSupabase(validTests).then((ok) => {
        if (ok) {
          showToast(`Đã lưu ${validTests.length} đề vào database (Supabase)!`, 'success');
        } else {
          showToast('Đã lưu trên trình duyệt nhưng chưa đồng bộ được database.', 'warning');
        }
      });

      if (allErrors.length) {
        // Keep page state intact so user can inspect which tests failed
        render();
        const nextErrBox = document.getElementById('import-errors');
        if (nextErrBox) {
          nextErrBox.innerHTML = `<strong>Đã nhập ${validTests.length}/${testList.length} đề. Các lỗi còn lại:</strong><br>` +
            allErrors.map((e) => `• ${escapeHtml(e)}`).join('<br>');
        }
      } else {
        render();
      }
    });

    main.querySelectorAll('[data-view-answer-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openAnswerKeyModal(btn.dataset.viewAnswerKey);
      });
    });

    main.querySelectorAll('[data-export-test]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = findTest(btn.dataset.exportTest);
        if (t) downloadTextFile(`${t.id}.json`, JSON.stringify(t, null, 2));
      });
    });

    main.querySelectorAll('[data-del-test]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delTest;
        state.customTests = state.customTests.filter((t) => t.id !== id);
        saveJSON(STORAGE_KEYS.customTests, state.customTests);
        deleteCustomTestFromSupabase(id).then((ok) => {
          showToast(ok ? 'Đã xóa đề khỏi database (Supabase).' : 'Đã xóa đề trên trình duyệt.', 'neutral');
        });
        render();
      });
    });
  }

  // =========================================================
  // App Bootstrap
  // =========================================================
  function init() {
    applyTheme(state.theme);

    document.getElementById('nav-home-brand')?.addEventListener('click', () => switchView('home'));
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('header-pause-btn')?.addEventListener('click', () => {
      if (!state.draft) return;
      state.draft.paused = !state.draft.paused;
      saveJSON(STORAGE_KEYS.draft, state.draft);
      updateTimerPill();
      showToast(state.draft.paused ? 'Đã tạm dừng đồng hồ.' : 'Đã tiếp tục tính giờ.', 'neutral');
    });

    document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
    document.getElementById('modal-overlay')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-overlay') closeModal();
    });

    // Open public tester profile directly if ?tester=<name> is in URL
    try {
      const params = new URLSearchParams(window.location.search);
      const qTester = params.get('tester');
      if (qTester && qTester.trim()) {
        state.analyticsTesterFilter = qTester.trim();
        state.view = 'analytics';
        updateNavHighlight();
      }
    } catch (_) {}

    render();
    syncScoresFromServer();
    syncCustomTestsFromSupabase();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
