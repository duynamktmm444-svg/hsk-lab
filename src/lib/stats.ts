import type { Attempt, LevelNumber } from '../types';
import { TESTS_BY_LEVEL } from '../data/tests';

export interface TestStats {
  count: number;
  best: number | null;
  latest: Attempt | null;
}

export function testStats(attempts: Attempt[], testId: string): TestStats {
  const list = attempts.filter((a) => a.testId === testId);
  if (list.length === 0) return { count: 0, best: null, latest: null };
  return {
    count: list.length,
    best: Math.max(...list.map((a) => a.score)),
    latest: list[0],
  };
}

export interface LevelStats {
  attemptCount: number;
  bestScore: number | null;
  avgScore: number | null;
  testsCompleted: number;
  testCount: number;
}

export function levelStats(attempts: Attempt[], level: LevelNumber): LevelStats {
  const list = attempts.filter((a) => a.level === level);
  const tests = TESTS_BY_LEVEL[level];
  const completed = new Set(list.map((a) => a.testId)).size;
  if (list.length === 0) {
    return { attemptCount: 0, bestScore: null, avgScore: null, testsCompleted: 0, testCount: tests.length };
  }
  return {
    attemptCount: list.length,
    bestScore: Math.max(...list.map((a) => a.score)),
    avgScore: Math.round(list.reduce((sum, a) => sum + a.score, 0) / list.length),
    testsCompleted: completed,
    testCount: tests.length,
  };
}

export interface OverallStats {
  attempts: number;
  avgScore: number | null;
  bestScore: number | null;
  totalMinutes: number;
  passRate: number | null;
  levelsTouched: LevelNumber[];
  testsCompleted: number;
}

export function overallStats(attempts: Attempt[]): OverallStats {
  if (attempts.length === 0) {
    return {
      attempts: 0,
      avgScore: null,
      bestScore: null,
      totalMinutes: 0,
      passRate: null,
      levelsTouched: [],
      testsCompleted: 0,
    };
  }
  return {
    attempts: attempts.length,
    avgScore: Math.round(attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length),
    bestScore: Math.max(...attempts.map((a) => a.score)),
    totalMinutes: Math.round(attempts.reduce((sum, a) => sum + a.timeSpentSec, 0) / 60),
    passRate: Math.round((attempts.filter((a) => a.passed).length / attempts.length) * 100),
    levelsTouched: Array.from(new Set<LevelNumber>(attempts.map((a) => a.level))).sort((a, b) => a - b),
    testsCompleted: new Set(attempts.map((a) => a.testId)).size,
  };
}

/** Pick the level the learner should continue with: latest attempt's level, otherwise 1. */
export function recommendedLevel(attempts: Attempt[]): LevelNumber {
  if (attempts.length === 0) return 1;
  return attempts[0].level;
}
