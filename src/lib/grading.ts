import type {
  AnswerMap,
  AnswerValue,
  Attempt,
  CategoryStat,
  CriterionResult,
  Evaluation,
  GradeInfo,
  NextStep,
  OpenRubric,
  PatternRule,
  Question,
  QuestionResult,
  QuestionStatus,
  SkillGroup,
  TestDefinition,
  TestTypeId,
} from '../types';
import { QUESTION_TYPE_LABELS, SKILL_LABELS, TEST_TYPE_MAP } from '../data/levels';

export function normalizeLoose(input: string): string {
  return input.normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '');
}

export function normalizePlain(input: string): string {
  return input.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
}

export function isAnswered(answer: AnswerValue | undefined | null): boolean {
  if (answer === undefined || answer === null) return false;
  if (typeof answer === 'number') return answer >= 0;
  if (typeof answer === 'string') return answer.trim().length > 0;
  return answer.length > 0;
}

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

function round(value: number): number {
  return Math.round(value);
}

function cjkChars(text: string): string[] {
  return text.match(/[\u3400-\u4dbf\u4e00-\u9fff]/g) ?? [];
}

function countSentences(text: string): number {
  return text
    .split(/[。！？!?；;\n]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0).length;
}

function punctuationScore(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const finalCn = /[。！？]$/.test(trimmed);
  const finalLatin = /[.!?]$/.test(trimmed);
  const anyCn = /[，。！？；：、]/.test(trimmed);
  const anyPunct = /[,.!?;:，。！？；：、]/.test(trimmed);
  const finalPart = finalCn ? 1 : finalLatin ? 0.65 : 0;
  const anyPart = anyCn ? 1 : anyPunct ? 0.6 : 0;
  return 0.55 * finalPart + 0.45 * anyPart;
}

function chineseRatio(text: string): number {
  const cjk = cjkChars(text).length;
  const latinLetters = (text.match(/[A-Za-z]/g) ?? []).length;
  if (cjk === 0) return 0;
  return clamp(cjk / (cjk + latinLetters * 1.2), 0, 1);
}

function matchPattern(normalizedText: string, rule: PatternRule): boolean {
  return rule.parts.every((part) => part.some((alt) => normalizedText.includes(normalizeLoose(alt))));
}

function patternStats(normalizedText: string, rules: PatternRule[] | undefined) {
  const all = rules ?? [];
  const hit = all.filter((rule) => matchPattern(normalizedText, rule));
  const missed = all.filter((rule) => !hit.includes(rule));
  return { all, hit, missed, ratio: all.length ? hit.length / all.length : 1 };
}

function keywordStats(normalizedText: string, rubric: OpenRubric) {
  const hit = rubric.keywords.filter((rule) => rule.any.some((alt) => normalizedText.includes(normalizeLoose(alt))));
  const missed = rubric.keywords.filter((rule) => !hit.includes(rule));
  return { hit, missed, ratio: rubric.keywords.length ? hit.length / rubric.keywords.length : 1 };
}

function addCriterion(
  list: CriterionResult[],
  label: string,
  portion: number,
  maxPoints: number,
  ratio: number,
  feedback: string,
): number {
  const max = maxPoints * portion;
  const earned = round(max * clamp(ratio, 0, 1));
  list.push({ label, earned, max: round(max), feedback });
  return earned;
}

function blankOpenResult(question: Question, rubric: OpenRubric): QuestionResult {
  const criteria: CriterionResult[] = [];
  const maxPoints = question.points;
  if (rubric.kind === 'translation') {
    addCriterion(criteria, 'Nội dung & ý nghĩa', 0.4, maxPoints, 0, 'Chưa làm câu này.');
    addCriterion(criteria, 'Ngữ pháp & cấu trúc', 0.3, maxPoints, 0, 'Chưa làm câu này.');
    addCriterion(criteria, 'Từ vựng', 0.2, maxPoints, 0, 'Chưa làm câu này.');
    addCriterion(criteria, 'Dấu câu & chữ Hán', 0.1, maxPoints, 0, 'Chưa làm câu này.');
  } else {
    addCriterion(criteria, 'Nội dung & đủ ý', 0.35, maxPoints, 0, 'Chưa làm câu này.');
    addCriterion(criteria, 'Ngữ pháp & cấu trúc câu', 0.25, maxPoints, 0, 'Chưa làm câu này.');
    addCriterion(criteria, 'Từ vựng', 0.2, maxPoints, 0, 'Chưa làm câu này.');
    addCriterion(criteria, 'Liên kết & mạch lạc', 0.1, maxPoints, 0, 'Chưa làm câu này.');
    addCriterion(criteria, 'Dấu câu & chữ Hán', 0.1, maxPoints, 0, 'Chưa làm câu này.');
  }
  return {
    questionId: question.id,
    status: 'blank',
    earned: 0,
    max: maxPoints,
    userAnswer: null,
    correctAnswerText: question.sampleAnswer ?? '',
    explanation: question.explanation,
    criteria,
    feedback: 'Bạn chưa trả lời câu này.',
  };
}

function gradeTranslation(question: Question, response: string, rubric: OpenRubric): QuestionResult {
  const maxPoints = question.points;
  const raw = response.trim();
  if (!raw) return blankOpenResult(question, rubric);

  const normalized = normalizeLoose(raw);
  const chars = cjkChars(raw);
  const cjk = chars.length;
  const unique = new Set(chars).size;
  const sentences = countSentences(raw);
  const kw = keywordStats(normalized, rubric);
  const pat = patternStats(normalized, rubric.patterns);
  const lenRatio = clamp(cjk / Math.max(1, rubric.idealChars));
  const lengthGate = clamp(cjk / Math.max(1, rubric.minChars * 0.6));
  const punctuation = punctuationScore(raw);
  const cnRatio = chineseRatio(raw);
  const diversity = cjk > 0 ? unique / cjk : 0;
  const diversityRatio = clamp(diversity / 0.52) * lengthGate;
  const latinLetters = (raw.match(/[A-Za-z]/g) ?? []).length;

  const criteria: CriterionResult[] = [];
  const missingLabels = kw.missed.map((m) => m.label).join(', ');

  // 1. Content — 40%
  const contentRatio = 0.8 * kw.ratio + 0.2 * lenRatio;
  let contentFeedback: string;
  if (kw.ratio === 1) contentFeedback = 'Đã truyền đạt đủ các ý chính.';
  else if (kw.hit.length === 0) contentFeedback = `Chưa thể hiện được các ý chính. Cần có: ${missingLabels}.`;
  else contentFeedback = `Đã thể hiện ${kw.hit.length}/${rubric.keywords.length} ý chính. Còn thiếu: ${missingLabels}.`;
  contentFeedback +=
    cjk >= rubric.minChars
      ? ` Độ dài đạt yêu cầu (${cjk} chữ Hán).`
      : ` Câu hơi ngắn (${cjk}/${rubric.minChars} chữ Hán tối thiểu).`;
  addCriterion(criteria, 'Nội dung & ý nghĩa', 0.4, maxPoints, contentRatio, contentFeedback);

  // 2. Grammar — 30%
  let grammarRatio: number;
  let grammarFeedback: string;
  if (pat.all.length > 0) {
    grammarRatio = 0.75 * pat.ratio + 0.25 * (sentences > 0 ? 1 : 0);
    if (pat.missed.length === 0) grammarFeedback = `Đã dùng đúng cấu trúc trọng tâm: ${pat.hit.map((p) => p.label).join('; ')}.`;
    else if (pat.hit.length === 0) grammarFeedback = `Chưa thể hiện cấu trúc trọng tâm: ${pat.missed.map((p) => p.label).join('; ')}.`;
    else grammarFeedback = `Đã dùng: ${pat.hit.map((p) => p.label).join('; ')}. Còn thiếu: ${pat.missed.map((p) => p.label).join('; ')}.`;
  } else {
    grammarRatio = 0.5 * lenRatio + 0.5 * clamp(sentences / 1);
    grammarFeedback = sentences > 0 ? 'Câu đã có động từ/vị ngữ cơ bản; hãy kiểm tra lại trật tự từ.' : 'Chưa nhận diện được câu hoàn chỉnh.';
  }
  addCriterion(criteria, 'Ngữ pháp & cấu trúc', 0.3, maxPoints, grammarRatio, grammarFeedback);

  // 3. Vocabulary — 20%
  const vocabRatio = 0.6 * kw.ratio + 0.4 * diversityRatio;
  const vocabFeedback =
    kw.ratio === 1
      ? 'Từ vựng bám sát các từ khóa quan trọng và khá đa dạng.'
      : `Nên bổ sung các từ khóa còn thiếu: ${missingLabels || 'các ý chính'}.`;
  addCriterion(criteria, 'Từ vựng', 0.2, maxPoints, vocabRatio, vocabFeedback);

  // 4. Mechanics — 10%
  const mechanicsRatio = 0.6 * punctuation + 0.4 * cnRatio;
  let mechanicsFeedback: string;
  if (/[。！？]$/.test(raw) && /[，。！？；：、]/.test(raw)) mechanicsFeedback = 'Dấu câu tiếng Trung được dùng đúng.';
  else if (!/[。！？.!?]$/.test(raw)) mechanicsFeedback = 'Câu chưa có dấu kết thúc; hãy thêm 。 / ！ / ？.';
  else mechanicsFeedback = 'Nên dùng dấu câu tiếng Trung (，。！？) thay cho dấu câu tiếng Anh.';
  if (latinLetters > 0) mechanicsFeedback += ' Bài còn chứa chữ Latin; hãy kiểm tra xem đã dịch hết sang chữ Hán chưa.';
  addCriterion(criteria, 'Dấu câu & chữ Hán', 0.1, maxPoints, mechanicsRatio, mechanicsFeedback);

  const earned = criteria.reduce((sum, c) => sum + c.earned, 0);
  const ratio = earned / maxPoints;
  const status: QuestionStatus = ratio >= 0.8 ? 'correct' : ratio >= 0.5 ? 'partial' : 'incorrect';
  const feedback =
    kw.ratio === 1 && pat.ratio === 1
      ? 'Bản dịch truyền đạt đủ ý và dùng đúng cấu trúc trọng tâm. Hãy đối chiếu với bài mẫu để học thêm cách diễn đạt.'
      : 'Bản dịch đã đi đúng hướng nhưng còn thiếu ý hoặc cấu trúc. Hãy đối chiếu bài mẫu và bổ sung những phần được nhắc trong từng tiêu chí.';

  return {
    questionId: question.id,
    status,
    earned,
    max: maxPoints,
    userAnswer: response,
    correctAnswerText: question.sampleAnswer ?? '',
    explanation: question.explanation,
    criteria,
    feedback,
  };
}

function gradeWriting(question: Question, response: string, rubric: OpenRubric): QuestionResult {
  const maxPoints = question.points;
  const raw = response.trim();
  if (!raw) return blankOpenResult(question, rubric);

  const normalized = normalizeLoose(raw);
  const chars = cjkChars(raw);
  const cjk = chars.length;
  const unique = new Set(chars).size;
  const sentences = countSentences(raw);
  const minSentences = rubric.minSentences ?? 3;
  const kw = keywordStats(normalized, rubric);
  const pat = patternStats(normalized, rubric.patterns);
  const lenRatio = clamp(cjk / Math.max(1, rubric.idealChars));
  const lengthGate = clamp(cjk / Math.max(1, rubric.minChars * 0.7));
  const sentenceRatio = clamp(sentences / Math.max(1, minSentences)) * lengthGate;
  const punctuation = punctuationScore(raw);
  const cnRatio = chineseRatio(raw);
  const latinLetters = (raw.match(/[A-Za-z]/g) ?? []).length;
  const diversity = cjk > 0 ? unique / cjk : 0;
  const diversityRatio = clamp(diversity / 0.5) * lengthGate;
  const connectors = rubric.connectors ?? [];
  const foundConnectors = connectors.filter((c) => normalized.includes(normalizeLoose(c)));
  const connectorTarget = minSentences >= 5 ? 3 : 2;
  const connectorRatio = connectors.length ? clamp(foundConnectors.length / connectorTarget) : sentenceRatio;

  const criteria: CriterionResult[] = [];
  const missingLabels = kw.missed.map((m) => m.label).join(', ');

  // 1. Content & task fulfilment — 35%
  const contentRatio = 0.7 * kw.ratio + 0.3 * lenRatio;
  let contentFeedback: string;
  if (kw.ratio === 1) contentFeedback = 'Đã bao quát đủ các ý/nội dung yêu cầu.';
  else if (kw.hit.length === 0) contentFeedback = `Chưa thể hiện được nội dung trọng tâm. Cần có: ${missingLabels}.`;
  else contentFeedback = `Đã thể hiện ${kw.hit.length}/${rubric.keywords.length} nhóm nội dung. Còn thiếu: ${missingLabels}.`;
  contentFeedback +=
    cjk >= rubric.minChars
      ? ` Độ dài đạt yêu cầu (${cjk} chữ Hán).`
      : ` Bài còn ngắn (${cjk}/${rubric.minChars} chữ Hán tối thiểu).`;
  addCriterion(criteria, 'Nội dung & đủ ý', 0.35, maxPoints, contentRatio, contentFeedback);

  // 2. Grammar — 25%
  let grammarRatio: number;
  let grammarFeedback: string;
  if (pat.all.length > 0) {
    grammarRatio = 0.65 * pat.ratio + 0.35 * sentenceRatio;
    if (pat.missed.length === 0) grammarFeedback = `Đã vận dụng tốt các cấu trúc: ${pat.hit.map((p) => p.label).join('; ')}.`;
    else if (pat.hit.length === 0) grammarFeedback = `Chưa thấy cấu trúc trọng tâm: ${pat.missed.map((p) => p.label).join('; ')}.`;
    else grammarFeedback = `Đã dùng: ${pat.hit.map((p) => p.label).join('; ')}. Còn thiếu: ${pat.missed.map((p) => p.label).join('; ')}.`;
  } else {
    grammarRatio = 0.5 * sentenceRatio + 0.5 * lengthGate;
    grammarFeedback = 'Hãy kiểm tra kỹ trật tự từ và tính hoàn chỉnh của từng câu.';
  }
  grammarFeedback += ` (${sentences} câu, yêu cầu tối thiểu ${minSentences} câu)`;
  addCriterion(criteria, 'Ngữ pháp & cấu trúc câu', 0.25, maxPoints, grammarRatio, grammarFeedback);

  // 3. Vocabulary — 20%
  const vocabRatio = 0.45 * kw.ratio + 0.55 * diversityRatio;
  const vocabFeedback =
    kw.ratio >= 0.75
      ? 'Vốn từ bám sát chủ đề và có sự đa dạng.'
      : `Cần bổ sung/bám sát hơn các từ khóa: ${missingLabels || 'nội dung chính'}.`;
  addCriterion(criteria, 'Từ vựng', 0.2, maxPoints, vocabRatio, vocabFeedback);

  // 4. Cohesion — 10%
  const cohesionRatio = connectors.length ? 0.7 * connectorRatio + 0.3 * sentenceRatio : sentenceRatio;
  const cohesionFeedback = connectors.length
    ? foundConnectors.length >= connectorTarget
      ? `Đã dùng ${foundConnectors.length} từ nối/liên kết (${foundConnectors.slice(0, 5).join(', ')}…), mạch văn rõ ràng.`
      : `Mới nhận diện ${foundConnectors.length}/${connectorTarget} từ nối/liên kết. Hãy dùng thêm các từ như: ${connectors.slice(0, 6).join(', ')}.`
    : 'Hãy chú ý liên kết câu bằng từ nối phù hợp.';
  addCriterion(criteria, 'Liên kết & mạch lạc', 0.1, maxPoints, cohesionRatio, cohesionFeedback);

  // 5. Mechanics — 10%
  const mechanicsRatio = 0.45 * punctuation + 0.55 * cnRatio;
  let mechanicsFeedback: string;
  if (punctuation >= 0.9) mechanicsFeedback = 'Dấu câu tiếng Trung được dùng đúng và nhất quán.';
  else if (!/[。！？.!?]$/.test(raw)) mechanicsFeedback = 'Cần thêm dấu kết thúc câu (。！？) và ngắt câu rõ ràng.';
  else mechanicsFeedback = 'Nên dùng dấu câu tiếng Trung (，。！？) thay cho dấu câu tiếng Anh.';
  if (latinLetters > 0) mechanicsFeedback += ' Bài còn chứa chữ Latin; hãy kiểm tra xem đã viết hoàn toàn bằng tiếng Trung chưa.';
  addCriterion(criteria, 'Dấu câu & chữ Hán', 0.1, maxPoints, mechanicsRatio, mechanicsFeedback);

  const earned = criteria.reduce((sum, c) => sum + c.earned, 0);
  const ratio = earned / maxPoints;
  const status: QuestionStatus = ratio >= 0.8 ? 'correct' : ratio >= 0.5 ? 'partial' : 'incorrect';
  const feedback =
    ratio >= 0.8
      ? 'Bài viết đáp ứng tốt yêu cầu. Hãy đọc bài mẫu để học thêm cách diễn đạt tự nhiên và trau chuốt hơn.'
      : ratio >= 0.5
        ? 'Bài viết đã có ý tưởng nhưng còn thiếu nội dung, cấu trúc hoặc sự liên kết. Hãy xem từng tiêu chí và bài mẫu để cải thiện.'
        : 'Bài viết chưa đáp ứng yêu cầu. Hãy đọc kỹ đề, lập dàn ý ngắn và cố gắng dùng đủ từ khóa, cấu trúc được gợi ý.';

  return {
    questionId: question.id,
    status,
    earned,
    max: maxPoints,
    userAnswer: response,
    correctAnswerText: question.sampleAnswer ?? '',
    explanation: question.explanation,
    criteria,
    feedback,
  };
}

export function correctAnswerText(question: Question): string {
  if (question.type === 'single') return question.options?.[question.answer ?? 0] ?? '';
  if (question.type === 'fill') return question.accepted?.[0] ?? '';
  if (question.type === 'order') return (question.tokens ?? []).join('');
  return question.sampleAnswer ?? '';
}

export function gradeQuestion(question: Question, answer: AnswerValue | undefined): QuestionResult {
  if (question.type === 'translation' || question.type === 'writing') {
    return question.rubric && typeof answer === 'string'
      ? question.rubric.kind === 'translation'
        ? gradeTranslation(question, answer, question.rubric)
        : gradeWriting(question, answer, question.rubric)
      : blankOpenResult(question, {
          kind: question.type === 'translation' ? 'translation' : 'writing',
          minChars: 0,
          idealChars: 1,
          keywords: [],
        });
  }

  const base = {
    questionId: question.id,
    max: question.points,
    correctAnswerText: correctAnswerText(question),
    explanation: question.explanation,
  };

  if (!isAnswered(answer)) {
    return { ...base, status: 'blank', earned: 0, userAnswer: null };
  }

  if (question.type === 'single') {
    const picked = typeof answer === 'number' ? answer : -1;
    const correct = picked === question.answer;
    return {
      ...base,
      status: correct ? 'correct' : 'incorrect',
      earned: correct ? question.points : 0,
      userAnswer: answer ?? null,
    };
  }

  if (question.type === 'fill') {
    const text = typeof answer === 'string' ? answer : '';
    const accepted = (question.accepted ?? []).map(normalizeLoose);
    const correct = accepted.includes(normalizeLoose(text));
    return {
      ...base,
      status: correct ? 'correct' : 'incorrect',
      earned: correct ? question.points : 0,
      userAnswer: answer ?? null,
    };
  }

  // order
  if (Array.isArray(answer)) {
    const correct = normalizeLoose(answer.join('')) === normalizeLoose((question.tokens ?? []).join(''));
    return {
      ...base,
      status: correct ? 'correct' : 'incorrect',
      earned: correct ? question.points : 0,
      userAnswer: answer,
    };
  }

  return { ...base, status: 'incorrect', earned: 0, userAnswer: answer ?? null };
}

function categoryStats(
  questions: Question[],
  results: QuestionResult[],
  keyOf: (q: Question) => string,
  labels: Record<string, string>,
): CategoryStat[] {
  const map = new Map<string, { earned: number; max: number; count: number }>();
  questions.forEach((q, index) => {
    const key = keyOf(q);
    const entry = map.get(key) ?? { earned: 0, max: 0, count: 0 };
    entry.earned += results[index].earned;
    entry.max += results[index].max;
    entry.count += 1;
    map.set(key, entry);
  });
  return Array.from(map.entries()).map(([key, value]) => ({
    key,
    label: labels[key] ?? key,
    earned: value.earned,
    max: value.max,
    percent: value.max > 0 ? Math.round((value.earned / value.max) * 100) : 0,
    count: value.count,
  }));
}

export function getGrade(score: number): GradeInfo {
  if (score >= 90) return { label: 'Xuất sắc', tone: 'excellent', message: 'Bạn đã làm chủ kiến thức ở cấp độ này.' };
  if (score >= 80) return { label: 'Tốt', tone: 'good', message: 'Nền tảng vững vàng, chỉ cần tinh chỉnh vài điểm nhỏ.' };
  if (score >= 70) return { label: 'Khá', tone: 'fair', message: 'Đã nắm được phần lớn nội dung, còn vài lỗ hổng cần lấp.' };
  if (score >= 60) return { label: 'Đạt', tone: 'pass', message: 'Đủ điều kiện đạt, nhưng vẫn còn dư địa để tiến bộ.' };
  return { label: 'Chưa đạt', tone: 'fail', message: 'Cần ôn lại các phần còn yếu trước khi thử lại.' };
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s} giây`;
  if (s === 0) return `${m} phút`;
  return `${m} phút ${s} giây`;
}

const SKILL_TIPS: Record<string, string> = {
  vocab: 'Ôn lại nhóm từ khóa của cấp độ, đặt câu với những từ hay nhầm và chú ý sự kết hợp từ (collocation).',
  grammar: 'Xem lại các cấu trúc trọng tâm, tự đặt 2–3 câu mới cho mỗi cấu trúc và chú ý trật tự từ.',
  listening: 'Nghe lại script, đọc to theo để quen ngữ điệu, rồi nghe lần hai mà không nhìn chữ.',
  reading: 'Đọc kỹ đoạn văn, gạch chân từ khóa trong câu hỏi và tìm câu chứa thông tin tương ứng thay vì suy đoán.',
  writing: 'Đối chiếu bài mẫu, kiểm tra lại từ khóa, cấu trúc và dấu câu; tập viết lại chính câu của bạn cho tự nhiên hơn.',
};

function testTypeForGroup(group: SkillGroup): TestTypeId {
  return group;
}

function buildEvaluation(
  test: TestDefinition,
  score: number,
  grade: GradeInfo,
  timeSpentSec: number,
  autoSubmitted: boolean,
  categoryStatsList: CategoryStat[],
  hasOpenQuestion: boolean,
): Evaluation {
  const strengths = categoryStatsList
    .filter((c) => c.percent >= 80)
    .sort((a, b) => b.percent - a.percent)
    .map((c) => `${c.label}: nắm chắc (${c.percent}%)`);
  if (strengths.length === 0 && categoryStatsList.length > 0) {
    const best = [...categoryStatsList].sort((a, b) => b.percent - a.percent)[0];
    if (best.percent >= 60) strengths.push(`${best.label}: điểm sáng tương đối (${best.percent}%)`);
  }

  const weak = categoryStatsList.filter((c) => c.percent < 70).sort((a, b) => a.percent - b.percent);
  const focus = weak.map((c) => `${c.label} (${c.percent}%): ${SKILL_TIPS[c.key] ?? 'Hãy ôn lại và luyện thêm dạng bài này.'}`);
  if (focus.length === 0) focus.push('Không có kỹ năng nào dưới 70%. Hãy duy trì phong độ bằng cách làm đề tổng hợp định kỳ.');

  const limitSec = test.durationMin * 60;
  const usedRatio = limitSec > 0 ? timeSpentSec / limitSec : 0;
  let timeNote: string;
  if (autoSubmitted) {
    timeNote = `Bạn đã dùng hết ${test.durationMin} phút và hệ thống tự động nộp bài. Hãy luyện thêm tốc độ làm câu hỏi để chủ động thời gian hơn.`;
  } else if (usedRatio < 0.35 && score < 70) {
    timeNote = `Bạn hoàn thành trong ${formatDuration(timeSpentSec)} — khá nhanh so với giới hạn ${test.durationMin} phút. Hãy dành thêm thời gian đọc kỹ câu hỏi và kiểm tra đáp án.`;
  } else if (usedRatio < 0.45 && score >= 80) {
    timeNote = `Bạn hoàn thành sớm trong ${formatDuration(timeSpentSec)} (giới hạn ${test.durationMin} phút) mà vẫn đạt kết quả cao. Nhịp độ xử lý câu hỏi rất tốt.`;
  } else if (usedRatio > 0.9) {
    timeNote = `Bạn đã dùng ${formatDuration(timeSpentSec)} trên tổng ${test.durationMin} phút. Hãy luyện phản xạ để dành thời gian rà soát lại các câu khó.`;
  } else {
    timeNote = `Bạn hoàn thành trong ${formatDuration(timeSpentSec)} / ${test.durationMin} phút — nhịp độ làm bài hợp lý.`;
  }

  const nextSteps: NextStep[] = [];
  if (weak.length > 0) {
    const first = weak[0];
    const recommendedType = test.type === 'mock' || test.type === 'writing' ? testTypeForGroup(first.key as SkillGroup) : test.type;
    const href = `/exam/hsk${test.level}-${recommendedType}`;
    nextSteps.push({
      title: `Luyện lại ${first.label.toLowerCase()}`,
      text: `Làm lại dạng bài này để củng cố phần yếu nhất (${first.percent}%).`,
      href,
    });
  }
  nextSteps.push({
    title: 'Chữa kỹ từng câu sai',
    text: 'Mở phần “Xem lại bài làm” bên dưới, đọc giải thích và ghi lại lỗi sai vào sổ tay cá nhân.',
  });
  if (score >= 80 && test.level < 9) {
    nextSteps.push({
      title: `Thử sức ở cấp độ tiếp theo`,
      text: `Kết quả này cho thấy bạn có thể bắt đầu làm quen với HSK ${test.level + 1}.`,
      href: `/levels/${test.level + 1}`,
    });
  } else if (score < 60) {
    nextSteps.push({
      title: 'Ôn lại lý thuyết trước khi làm lại',
      text: `Xem lại phần trọng tâm của HSK ${test.level} rồi làm lại đề này sau khi đã chữa hết các câu sai.`,
      href: `/levels/${test.level}`,
    });
  } else if (test.type !== 'mock') {
    nextSteps.push({
      title: 'Kiểm tra tổng hợp',
      text: 'Làm một đề thi thử tổng hợp để kiểm tra năng lực toàn diện dưới áp lực thời gian.',
      href: `/exam/hsk${test.level}-mock`,
    });
  }

  const passed = score >= test.passScore;
  const summary = `${test.title}: bạn đạt ${score}/100 (${grade.label}), ${passed ? 'vượt' : 'chưa đạt'} ngưỡng đạt ${test.passScore} điểm. ${grade.message}`;

  return {
    headline:
      score >= 90
        ? 'Xuất sắc! Bạn đang tiến rất gần mục tiêu.'
        : score >= 80
          ? 'Làm tốt lắm — chỉ còn vài điểm nhỏ để hoàn hảo.'
          : score >= 70
            ? 'Khá tốt — xác định đúng điểm yếu để bứt phá.'
            : score >= 60
              ? 'Bạn đã đạt yêu cầu — hãy luyện thêm để vững vàng hơn.'
              : 'Đừng nản lòng — mỗi câu sai là một điểm cần bổ sung.',
    summary,
    strengths: strengths.length > 0 ? strengths : ['Bạn đã hoàn thành bài thi — hãy ghi nhận nỗ lực và tiếp tục luyện tập.'],
    focus,
    timeNote,
    nextSteps,
    openNote: hasOpenQuestion
      ? 'Câu dịch và câu viết được chấm tự động theo bộ tiêu chí: nội dung/từ khóa, ngữ pháp, từ vựng, liên kết và dấu câu. Điểm số mang tính tham khảo để tự học — hãy đối chiếu bài mẫu và nhờ giáo viên chấm lại nếu cần đánh giá chính thức.'
      : undefined,
  };
}

export interface GradeMeta {
  startedAt: string;
  submittedAt: string;
  autoSubmitted?: boolean;
}

export function gradeAttempt(test: TestDefinition, answers: AnswerMap, meta: GradeMeta): Attempt {
  const results = test.questions.map((q) => gradeQuestion(q, answers[q.id]));
  const rawMax = results.reduce((sum, r) => sum + r.max, 0);
  const rawEarned = results.reduce((sum, r) => sum + r.earned, 0);
  const score = rawMax > 0 ? Math.round((rawEarned / rawMax) * 100) : 0;
  const grade = getGrade(score);
  const catStats = categoryStats(test.questions, results, (q) => q.group, SKILL_LABELS);
  const typeStats = categoryStats(test.questions, results, (q) => q.type, QUESTION_TYPE_LABELS);
  const startedMs = new Date(meta.startedAt).getTime();
  const submittedMs = new Date(meta.submittedAt).getTime();
  const rawSpent = Math.max(0, Math.round((submittedMs - startedMs) / 1000));
  const timeSpentSec = Math.min(rawSpent, test.durationMin * 60);
  const hasOpen = test.questions.some((q) => q.type === 'translation' || q.type === 'writing');
  const autoSubmitted = Boolean(meta.autoSubmitted);
  const evaluation = buildEvaluation(test, score, grade, timeSpentSec, autoSubmitted, catStats, hasOpen);
  const id = `att-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    id,
    testId: test.id,
    level: test.level,
    testTitle: test.title,
    testType: test.type,
    startedAt: meta.startedAt,
    submittedAt: meta.submittedAt,
    timeSpentSec,
    timeLimitSec: test.durationMin * 60,
    score,
    rawEarned,
    rawMax,
    passed: score >= test.passScore,
    autoSubmitted,
    grade,
    results,
    categoryStats: catStats,
    typeStats,
    evaluation,
  };
}

export function testTypeName(type: TestTypeId): string {
  return TEST_TYPE_MAP[type].name;
}
