import type { ActiveAttempt, Attempt } from '../types';

const ATTEMPTS_KEY = 'hsklab.attempts.v1';
const ACTIVE_KEY = 'hsklab.active.v1';
const MAX_ATTEMPTS = 80;

function hasStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function loadAttempts(): Attempt[] {
  if (!hasStorage()) return [];
  try {
    const raw = window.localStorage.getItem(ATTEMPTS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is Attempt => Boolean(item && typeof item === 'object' && 'id' in item && 'results' in item));
  } catch {
    return [];
  }
}

export function saveAttempt(attempt: Attempt): Attempt[] {
  const next = [attempt, ...loadAttempts().filter((a) => a.id !== attempt.id)].slice(0, MAX_ATTEMPTS);
  if (hasStorage()) {
    try {
      window.localStorage.setItem(ATTEMPTS_KEY, JSON.stringify(next));
    } catch {
      // Storage might be full or unavailable; the result page still works for the current attempt.
    }
  }
  return next;
}

export function clearAttempts(): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.removeItem(ATTEMPTS_KEY);
  } catch {
    // ignore
  }
}

export function loadActive(): ActiveAttempt | null {
  if (!hasStorage()) return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveAttempt>;
    if (!parsed || typeof parsed.testId !== 'string' || typeof parsed.startedAt !== 'number') return null;
    return {
      testId: parsed.testId,
      startedAt: parsed.startedAt,
      timeLimitSec: typeof parsed.timeLimitSec === 'number' ? parsed.timeLimitSec : 0,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: Array.isArray(parsed.flagged) ? parsed.flagged : [],
      currentIndex: typeof parsed.currentIndex === 'number' ? parsed.currentIndex : 0,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function saveActive(active: ActiveAttempt): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(ACTIVE_KEY, JSON.stringify(active));
  } catch {
    // ignore
  }
}

export function clearActive(): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.removeItem(ACTIVE_KEY);
  } catch {
    // ignore
  }
}

export function getRemainingSec(active: Pick<ActiveAttempt, 'startedAt' | 'timeLimitSec'>, now = Date.now()): number {
  const deadline = active.startedAt + active.timeLimitSec * 1000;
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}
