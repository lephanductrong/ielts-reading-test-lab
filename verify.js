/* Node.js integrity & unit test script for IELTS Reading Test Lab */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = __dirname;
const ctx = {
  window: { IELTS_TESTS: [] },
  console,
  Date,
  Math,
  Set,
  Map,
  RegExp,
  JSON,
  Array,
  Object,
  String,
  Number,
  Boolean
};
vm.createContext(ctx);

const files = [
  'data/question-types.js',
  ...Array.from({ length: 35 }, (_, i) => `data/test${i + 1}.js`),
  'app.js'
];

for (const rel of files) {
  const full = path.join(root, rel);
  const code = fs.readFileSync(full, 'utf8');
  vm.runInContext(code, ctx, { filename: rel });
}

const { IELTS_QUESTION_TYPES, IELTS_TESTS, IELTS_CORE } = ctx.window;
assert(IELTS_QUESTION_TYPES && Object.keys(IELTS_QUESTION_TYPES).length >= 15, 'Expected >=15 question types');
assert(Array.isArray(IELTS_TESTS) && IELTS_TESTS.length === 35, `Expected 35 built-in tests, got ${IELTS_TESTS.length}`);
assert(IELTS_CORE, 'Expected IELTS_CORE exported');

let totalQuestionsVerified = 0;

for (const test of IELTS_TESTS) {
  // Schema validation
  const errs = IELTS_CORE.validateTestObject(test);
  assert.strictEqual(errs.length, 0, `Schema errors in ${test.id}: ${errs.join('; ')}`);
  assert.strictEqual(test.sections.length, 3, `${test.id} must have 3 sections`);

  const allNums = [];
  for (const sec of test.sections) {
    assert(sec.paragraphs.length > 0, `${sec.id} has no paragraphs`);
    for (const g of sec.groups) {
      assert(IELTS_QUESTION_TYPES[g.type], `Unknown type ${g.type} in ${g.id}`);
      const qNumsInGroup = new Set(g.questions.map((q) => q.num));

      // Verify {{N}} placeholders match questions in this group
      const placeholderTexts = [];
      if (g.summaryTemplate) placeholderTexts.push(g.summaryTemplate);
      if (Array.isArray(g.tableRows)) {
        for (const r of g.tableRows) for (const c of r) placeholderTexts.push(c);
      }
      if (Array.isArray(g.steps)) {
        for (const st of g.steps) placeholderTexts.push(st);
      }
      if (placeholderTexts.length) {
        const seenInTpl = new Set();
        for (const txt of placeholderTexts) {
          let m;
          const re = /\{\{(\d+)\}\}/g;
          while ((m = re.exec(txt)) !== null) {
            const n = Number(m[1]);
            assert(qNumsInGroup.has(n), `Placeholder {{${n}}} in ${g.id} has no matching question`);
            seenInTpl.add(n);
          }
        }
        assert.strictEqual(seenInTpl.size, qNumsInGroup.size, `Mismatch between placeholders and questions in ${g.id}`);
      }

      // Verify option keys for select/radio
      for (const q of g.questions) {
        allNums.push(q.num);
        totalQuestionsVerified++;
        assert(String(q.answer).trim().length > 0, `Empty answer in Q${q.num} (${test.id})`);
        if (g.inputKind === 'select' || g.inputKind === 'radio') {
          const opts = q.options || g.options || [];
          const keys = opts.map((o) => (typeof o === 'object' ? o.key : o));
          assert(
            keys.includes(q.answer),
            `Answer "${q.answer}" for Q${q.num} (${test.id}) not in options [${keys.join(', ')}]`
          );
        }
      }
    }
  }

  allNums.sort((a, b) => a - b);
  const expectedCount = test.totalQuestions || 40;
  assert.strictEqual(allNums.length, expectedCount, `${test.id} must have ${expectedCount} questions, got ${allNums.length}`);
  assert(expectedCount === 40 || expectedCount === 38, `${test.id} unexpected totalQuestions ${expectedCount}`);
  for (let i = 0; i < allNums.length; i++) {
    assert.strictEqual(allNums[i], i + 1, `${test.id} missing/out-of-order Q${i + 1}`);
  }
}

console.log(`✓ Data integrity OK: ${IELTS_TESTS.length} tests, ${totalQuestionsVerified} questions verified.`);

// Test Band Score conversion edge cases
const bandCases = [
  [40, 40, 9.0],
  [39, 40, 9.0],
  [37, 40, 8.5],
  [35, 40, 8.0],
  [33, 40, 7.5],
  [30, 40, 7.0],
  [27, 40, 6.5],
  [23, 40, 6.0],
  [19, 40, 5.5],
  [15, 40, 5.0],
  [13, 40, 4.5],
  [10, 40, 4.0],
  [1, 40, 1.0],
  [0, 40, 0.0]
];
for (const [raw, total, expected] of bandCases) {
  assert.strictEqual(IELTS_CORE.getBandScore(raw, total), expected, `Band mismatch for ${raw}/${total}`);
}
console.log('✓ Band score table OK.');

// Test answer normalization & acceptedAnswers
const t1 = IELTS_TESTS[0];
const perfectAnswers = {};
for (const s of t1.sections) {
  for (const g of s.groups) {
    for (const q of g.questions) {
      perfectAnswers[q.num] = q.answer;
    }
  }
}
const perfectRes = IELTS_CORE.gradeAttempt(t1, perfectAnswers, {}, 2400, 'full', null);
assert.strictEqual(perfectRes.rawScore, 40);
assert.strictEqual(perfectRes.band, 9.0);
assert.strictEqual(perfectRes.accuracy, 100);
assert.strictEqual(perfectRes.skippedCount, 0);

// Test variant normalization (case, spaces, hyphens)
const t3 = IELTS_TESTS[2];
const q9 = t3.sections[0].groups[1].questions.find((q) => q.num === 9);
assert(IELTS_CORE.checkAnswerMatch('  ONE MONTH. ', q9), 'Should accept "ONE MONTH." for Q9');
assert(IELTS_CORE.checkAnswerMatch('one-month', q9), 'Should accept "one-month" for Q9');

const t2 = IELTS_TESTS[1];
const q38 = t2.sections[2].groups[2].questions.find((q) => q.num === 38);
assert(IELTS_CORE.checkAnswerMatch('AD-36', q38), 'Should accept AD-36 for T2 Q38');

// Test partial grading & analytics aggregation
const partialAnswers = {};
for (let i = 1; i <= 25; i++) partialAnswers[i] = perfectAnswers[i];
partialAnswers[26] = 'wrong answer';
const partialRes = IELTS_CORE.gradeAttempt(t1, partialAnswers, { 26: true }, 1800, 'full', null, 'Nguyễn Minh Anh');
assert.strictEqual(partialRes.testerName, 'Nguyễn Minh Anh');
assert.strictEqual(partialRes.rawScore, 25);
assert.strictEqual(partialRes.wrongCount, 1);
assert.strictEqual(partialRes.skippedCount, 14);
assert.strictEqual(partialRes.band, 6.0);

const analytics = IELTS_CORE.aggregateAnalytics([perfectRes, partialRes], 'all');
assert.strictEqual(analytics.attemptsCount, 2);
assert.strictEqual(analytics.bestBand, 9.0);
assert.strictEqual(analytics.avgBand, 7.5);
assert(analytics.typeRanking.length > 0);
assert(analytics.weakestTypes.length > 0);
assert.strictEqual(analytics.typeRanking[0].errorRate >= analytics.typeRanking[analytics.typeRanking.length - 1].errorRate, true);

const byTester = IELTS_CORE.aggregateAnalytics([perfectRes, partialRes], 'all', 'Nguyễn Minh Anh');
assert.strictEqual(byTester.attemptsCount, 1);
assert.strictEqual(byTester.bestBand, 6.0);

// Test word limit helpers
assert.strictEqual(IELTS_CORE.parseMaxWords('NO MORE THAN TWO WORDS'), 2);
assert.strictEqual(IELTS_CORE.parseMaxWords('ONE WORD ONLY'), 1);
assert.strictEqual(IELTS_CORE.countWords('taste buds'), 2);

console.log('✓ Grading engine, variant normalization & analytics aggregation OK.');
