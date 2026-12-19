import { ALL_QUESTIONS, TESTS, TESTS_BY_LEVEL } from '../src/data/tests';
import { LEVELS as LEVEL_META } from '../src/data/levels';
import { gradeQuestion, normalizeLoose } from '../src/lib/grading';

const errors: string[] = [];
const warnings: string[] = [];
const fail = (msg: string) => errors.push(msg);
const warn = (msg: string) => warnings.push(msg);

// 1. Structure
if (LEVEL_META.length !== 9) fail(`Expected 9 levels, got ${LEVEL_META.length}`);
if (TESTS.length !== 54) fail(`Expected 54 tests, got ${TESTS.length}`);
if (ALL_QUESTIONS.length !== 288) fail(`Expected 288 questions, got ${ALL_QUESTIONS.length}`);

const ids = new Set<string>();
for (const q of ALL_QUESTIONS) {
  if (ids.has(q.id)) fail(`Duplicate question id ${q.id}`);
  ids.add(q.id);
  if (!q.prompt || !q.explanation) fail(`${q.id}: missing prompt or explanation`);
  if (q.points <= 0) fail(`${q.id}: points must be positive`);
  if (q.type === 'single') {
    if (!q.options || q.options.length !== 4) fail(`${q.id}: expected 4 options`);
    if (new Set(q.options).size !== q.options?.length) fail(`${q.id}: duplicate options`);
    if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) fail(`${q.id}: invalid answer index`);
    if (q.options?.some((o) => !o.trim())) fail(`${q.id}: empty option`);
  }
  if (q.type === 'fill') {
    if (!q.accepted || q.accepted.length === 0) fail(`${q.id}: fill needs accepted answers`);
    if (q.accepted?.some((a) => !a.trim())) fail(`${q.id}: empty accepted answer`);
  }
  if (q.type === 'order') {
    if (!q.tokens || q.tokens.length < 3) fail(`${q.id}: order needs tokens`);
    if (q.tokens?.some((t) => !t.trim())) fail(`${q.id}: empty token`);
  }
  if (q.group === 'listening' && !q.audioText) fail(`${q.id}: missing audioText`);
  if (q.group === 'reading' && (!q.passage || !q.passageTitle)) fail(`${q.id}: missing passage`);
  if ((q.group === 'vocab' || q.group === 'grammar' || q.group === 'listening' || q.group === 'reading') && q.type === 'single') {
    const count = q.options?.filter((o) => o.trim().length > 0).length ?? 0;
    if (count !== 4) fail(`${q.id}: expected 4 non-empty options`);
  }
}

// 2. Per-level counts & per-test counts
for (const level of LEVEL_META) {
  const bank = ALL_QUESTIONS.filter((q) => q.level === level.level);
  const counts: Record<string, number> = {};
  bank.forEach((q) => (counts[q.group] = (counts[q.group] ?? 0) + 1));
  const expected: Record<string, number> = { vocab: 8, grammar: 8, listening: 6, reading: 6, writing: 4 };
  for (const [group, n] of Object.entries(expected)) {
    if (counts[group] !== n) fail(`HSK${level.level}: group ${group} has ${counts[group]} questions, expected ${n}`);
  }
  const levelTests = TESTS_BY_LEVEL[level.level];
  if (levelTests.length !== 6) fail(`HSK${level.level}: expected 6 tests, got ${levelTests.length}`);
  for (const test of levelTests) {
    if (test.questions.length === 0) fail(`${test.id}: no questions`);
    const max = test.questions.reduce((s, q) => s + q.points, 0);
    if (max <= 0) fail(`${test.id}: zero max points`);
  }
  const mock = levelTests.find((t) => t.type === 'mock');
  if (!mock || mock.questions.length !== 20) fail(`HSK${level.level}: mock must have 20 questions (got ${mock?.questions.length})`);
}

// 3. Rubric / sample-answer verification
for (const q of ALL_QUESTIONS) {
  if (q.type !== 'translation' && q.type !== 'writing') continue;
  if (!q.rubric || !q.sampleAnswer) {
    fail(`${q.id}: missing rubric or sampleAnswer`);
    continue;
  }
  const sample = q.sampleAnswer;
  const norm = normalizeLoose(sample);
  for (const group of q.rubric.keywords) {
    if (!group.any.some((alt) => norm.includes(normalizeLoose(alt)))) {
      fail(`${q.id}: sample answer misses keyword group "${group.label}" (${group.any.join('/')})`);
    }
  }
  for (const pat of q.rubric.patterns ?? []) {
    for (const part of pat.parts) {
      if (!part.some((alt) => norm.includes(normalizeLoose(alt)))) {
        fail(`${q.id}: sample answer misses pattern "${pat.label}" (needs ${part.join('/')})`);
      }
    }
  }
  if (!/[。！？]$/.test(sample.trim())) warn(`${q.id}: sample answer has no Chinese final punctuation`);
  const graded = gradeQuestion(q, sample);
  const pct = Math.round((graded.earned / graded.max) * 100);
  if (pct < 85) {
    fail(`${q.id}: sample answer only scores ${pct}% (${graded.earned}/${graded.max})`);
    graded.criteria?.forEach((c) => {
      if (c.earned < c.max) errors.push(`   - ${c.label}: ${c.earned}/${c.max} — ${c.feedback}`);
    });
  }
  const blank = gradeQuestion(q, '');
  if (blank.status !== 'blank' || blank.earned !== 0) fail(`${q.id}: blank open answer should score 0`);
}

// 4. Other grading sanity checks
for (const test of TESTS) {
  for (const q of test.questions) {
    if (q.type === 'single') {
      const correct = gradeQuestion(q, q.answer);
      if (correct.status !== 'correct' || correct.earned !== q.points) fail(`${q.id}: correct single answer not graded correctly`);
      const wrong = gradeQuestion(q, ((q.answer ?? 0) + 1) % 4);
      if (wrong.status !== 'incorrect' || wrong.earned !== 0) fail(`${q.id}: wrong single answer not graded correctly`);
    }
    if (q.type === 'fill') {
      const correct = gradeQuestion(q, q.accepted?.[0]);
      if (correct.status !== 'correct' || correct.earned !== q.points) fail(`${q.id}: correct fill answer not graded correctly`);
      if (gradeQuestion(q, 'không đúng').status !== 'incorrect') fail(`${q.id}: wrong fill answer not graded correctly`);
    }
    if (q.type === 'order') {
      const correct = gradeQuestion(q, q.tokens);
      if (correct.status !== 'correct' || correct.earned !== q.points) fail(`${q.id}: correct order not graded correctly`);
      const reversed = [...(q.tokens ?? [])].reverse();
      if (gradeQuestion(q, reversed).status === 'correct') fail(`${q.id}: reversed order should not be correct`);
    }
  }
}

// 5. Listening answer distribution report
const dist: Record<number, Record<number, number>> = {};
for (const q of ALL_QUESTIONS.filter((x) => x.group === 'listening' || x.group === 'reading' || x.group === 'vocab' || x.group === 'grammar')) {
  if (q.type !== 'single') continue;
  dist[q.level] ??= {};
  dist[q.level][q.answer ?? -1] = (dist[q.level][q.answer ?? -1] ?? 0) + 1;
}

console.log(`Levels: ${LEVEL_META.length} | Tests: ${TESTS.length} | Unique questions: ${ALL_QUESTIONS.length}`);
console.log('Tests per level:', TESTS_BY_LEVEL[1].map((t) => `${t.type}:${t.questions.length}q/${t.durationMin}m`).join(' | '));
console.log('Warnings:', warnings.length);
warnings.slice(0, 20).forEach((w) => console.log('  ! ' + w));
if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
} else {
  console.log('All validations passed.');
}
