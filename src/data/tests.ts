import type { LevelNumber, Question, TestDefinition, TestTypeId } from '../types';
import { LEVELS, LEVEL_MAP, TEST_TYPE_MAP, TYPE_ORDER } from './levels';
import { buildLevelQuestions } from './questions/types';
import { hsk1Content } from './questions/hsk1';
import { hsk2Content } from './questions/hsk2';
import { hsk3Content } from './questions/hsk3';
import { hsk4Content } from './questions/hsk4';
import { hsk5Content } from './questions/hsk5';
import { hsk6Content } from './questions/hsk6';
import { hsk7Content } from './questions/hsk7';
import { hsk8Content } from './questions/hsk8';
import { hsk9Content } from './questions/hsk9';

const RAW_BY_LEVEL = {
  1: hsk1Content,
  2: hsk2Content,
  3: hsk3Content,
  4: hsk4Content,
  5: hsk5Content,
  6: hsk6Content,
  7: hsk7Content,
  8: hsk8Content,
  9: hsk9Content,
} as const;

export const QUESTIONS_BY_LEVEL: Record<LevelNumber, Question[]> = {
  1: buildLevelQuestions(1, RAW_BY_LEVEL[1]),
  2: buildLevelQuestions(2, RAW_BY_LEVEL[2]),
  3: buildLevelQuestions(3, RAW_BY_LEVEL[3]),
  4: buildLevelQuestions(4, RAW_BY_LEVEL[4]),
  5: buildLevelQuestions(5, RAW_BY_LEVEL[5]),
  6: buildLevelQuestions(6, RAW_BY_LEVEL[6]),
  7: buildLevelQuestions(7, RAW_BY_LEVEL[7]),
  8: buildLevelQuestions(8, RAW_BY_LEVEL[8]),
  9: buildLevelQuestions(9, RAW_BY_LEVEL[9]),
};

export const ALL_QUESTIONS: Question[] = Object.values(QUESTIONS_BY_LEVEL).flat();

function durationsFor(level: LevelNumber, type: TestTypeId): number {
  const band = level <= 3 ? 0 : level <= 6 ? 1 : 2;
  switch (type) {
    case 'vocab':
      return [8, 10, 12][band];
    case 'grammar':
      return [12, 15, 18][band];
    case 'listening':
      return [10, 12, 15][band];
    case 'reading':
      return [15, 20, 25][band];
    case 'writing':
      return [30, 35, 45][band];
    case 'mock':
      return [45, 50, 60][band];
  }
}

function pickMockQuestions(level: LevelNumber): Question[] {
  const bank = QUESTIONS_BY_LEVEL[level];
  const byGroup = (group: Question['group']) => bank.filter((q) => q.group === group);
  const vocab = byGroup('vocab').slice(0, 5);
  const grammar = byGroup('grammar').slice(0, 5);
  const listening = byGroup('listening').slice(0, 4);
  const reading = byGroup('reading').slice(0, 4);
  const writing = byGroup('writing');
  const orderQuestion = writing.find((q) => q.type === 'order');
  const translationQuestion = writing.find((q) => q.type === 'translation');
  const picked = [...vocab, ...grammar, ...listening, ...reading];
  if (orderQuestion) picked.push(orderQuestion);
  if (translationQuestion) picked.push(translationQuestion);
  return picked;
}

function questionsFor(level: LevelNumber, type: TestTypeId): Question[] {
  if (type === 'mock') return pickMockQuestions(level);
  const group = type;
  return QUESTIONS_BY_LEVEL[level].filter((q) => q.group === group);
}

function descriptionFor(level: LevelNumber, type: TestTypeId): string {
  if (type !== 'mock') return TEST_TYPE_MAP[type].description;
  return `Đề thi thử ${LEVEL_MAP[level].code} tổng hợp 20 câu: 5 từ vựng, 5 ngữ pháp, 4 nghe hiểu, 4 đọc hiểu, 1 sắp xếp câu và 1 dịch Việt – Trung. Làm trong một lượt như thi thật để kiểm tra năng lực toàn diện.`;
}

function buildTest(level: LevelNumber, type: TestTypeId): TestDefinition {
  const info = LEVEL_MAP[level];
  const typeMeta = TEST_TYPE_MAP[type];
  const questions = questionsFor(level, type);
  return {
    id: `hsk${level}-${type}`,
    level,
    type,
    title: `${info.code} · ${typeMeta.name}`,
    description: descriptionFor(level, type),
    durationMin: durationsFor(level, type),
    passScore: 60,
    questions,
    focus: type === 'mock' ? 'Tổng hợp 5 kỹ năng' : typeMeta.skills,
  };
}

export const TESTS: TestDefinition[] = LEVELS.flatMap((info) =>
  TYPE_ORDER.map((type) => buildTest(info.level, type)),
);

export const TEST_MAP: Record<string, TestDefinition> = Object.fromEntries(
  TESTS.map((t) => [t.id, t]),
);

export const TESTS_BY_LEVEL: Record<LevelNumber, TestDefinition[]> = Object.fromEntries(
  LEVELS.map((info) => [info.level, TESTS.filter((t) => t.level === info.level)]),
) as Record<LevelNumber, TestDefinition[]>;

export function getTestById(id: string | undefined): TestDefinition | undefined {
  return id ? TEST_MAP[id] : undefined;
}

export function countByType(type: TestTypeId): number {
  return TESTS.filter((t) => t.type === type).length;
}
