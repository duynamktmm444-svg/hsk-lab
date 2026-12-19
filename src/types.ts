export type LevelNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type TestTypeId = 'vocab' | 'grammar' | 'listening' | 'reading' | 'writing' | 'mock';
export type SkillGroup = 'vocab' | 'grammar' | 'listening' | 'reading' | 'writing';
export type QuestionType = 'single' | 'fill' | 'order' | 'translation' | 'writing';
export type AnswerValue = number | string | string[];
export type AnswerMap = Record<string, AnswerValue>;

export interface MatchRule {
  label: string;
  /** Any one of these strings counts as a match. */
  any: string[];
}

export interface PatternRule {
  label: string;
  /** Every part must match; each part matches if any of its alternatives is present. */
  parts: string[][];
}

export interface OpenRubric {
  kind: 'translation' | 'writing';
  minChars: number;
  idealChars: number;
  keywords: MatchRule[];
  patterns?: PatternRule[];
  connectors?: string[];
  minSentences?: number;
}

export interface Question {
  id: string;
  level: LevelNumber;
  group: SkillGroup;
  type: QuestionType;
  points: number;
  prompt: string;
  hint?: string;
  explanation: string;
  /** Reading passage shown above the question. */
  passageTitle?: string;
  passage?: string;
  /** Script read aloud for listening questions. Lines may start with 男：/女：. */
  audioText?: string;
  // single choice
  options?: string[];
  answer?: number;
  // fill in the blank
  accepted?: string[];
  placeholder?: string;
  // sentence ordering — tokens in the correct order
  tokens?: string[];
  // translation / writing
  rubric?: OpenRubric;
  sampleAnswer?: string;
}

export interface CriterionResult {
  label: string;
  earned: number;
  max: number;
  feedback: string;
}

export type QuestionStatus = 'correct' | 'partial' | 'incorrect' | 'blank';

export interface QuestionResult {
  questionId: string;
  status: QuestionStatus;
  earned: number;
  max: number;
  userAnswer: AnswerValue | null;
  correctAnswerText: string;
  explanation: string;
  criteria?: CriterionResult[];
  feedback?: string;
}

export interface CategoryStat {
  key: string;
  label: string;
  earned: number;
  max: number;
  percent: number;
  count: number;
}

export interface NextStep {
  title: string;
  text: string;
  href?: string;
}

export interface Evaluation {
  headline: string;
  summary: string;
  strengths: string[];
  focus: string[];
  timeNote: string;
  nextSteps: NextStep[];
  openNote?: string;
}

export interface GradeInfo {
  label: string;
  tone: 'excellent' | 'good' | 'fair' | 'pass' | 'fail';
  message: string;
}

export interface Attempt {
  id: string;
  testId: string;
  level: LevelNumber;
  testTitle: string;
  testType: TestTypeId;
  startedAt: string;
  submittedAt: string;
  timeSpentSec: number;
  timeLimitSec: number;
  score: number;
  rawEarned: number;
  rawMax: number;
  passed: boolean;
  autoSubmitted: boolean;
  grade: GradeInfo;
  results: QuestionResult[];
  categoryStats: CategoryStat[];
  typeStats: CategoryStat[];
  evaluation: Evaluation;
}

export interface ActiveAttempt {
  testId: string;
  startedAt: number;
  timeLimitSec: number;
  answers: AnswerMap;
  flagged: string[];
  currentIndex: number;
  updatedAt: number;
}

export interface TestDefinition {
  id: string;
  level: LevelNumber;
  type: TestTypeId;
  title: string;
  description: string;
  durationMin: number;
  passScore: number;
  questions: Question[];
  focus: string;
}

export interface LevelInfo {
  level: LevelNumber;
  code: string;
  stage: string;
  title: string;
  description: string;
  vocab: string;
  vocabNote: string;
  cefr: string;
  focusPoints: string[];
  tip: string;
  accent: string;
}
