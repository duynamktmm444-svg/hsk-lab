import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Attempt } from '../types';
import { clearAttempts, loadAttempts, saveAttempt } from '../lib/storage';

interface AttemptsContextValue {
  attempts: Attempt[];
  addAttempt: (attempt: Attempt) => void;
  resetHistory: () => void;
  getAttempt: (id: string | undefined) => Attempt | undefined;
}

const AttemptsContext = createContext<AttemptsContextValue | null>(null);

export function AttemptsProvider({ children }: { children: ReactNode }) {
  const [attempts, setAttempts] = useState<Attempt[]>(() => loadAttempts());

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'hsklab.attempts.v1') setAttempts(loadAttempts());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const addAttempt = useCallback((attempt: Attempt) => {
    setAttempts(saveAttempt(attempt));
  }, []);

  const resetHistory = useCallback(() => {
    clearAttempts();
    setAttempts([]);
  }, []);

  const getAttempt = useCallback((id: string | undefined) => attempts.find((a) => a.id === id), [attempts]);

  const value = useMemo(
    () => ({ attempts, addAttempt, resetHistory, getAttempt }),
    [attempts, addAttempt, resetHistory, getAttempt],
  );

  return <AttemptsContext.Provider value={value}>{children}</AttemptsContext.Provider>;
}

export function useAttempts(): AttemptsContextValue {
  const ctx = useContext(AttemptsContext);
  if (!ctx) throw new Error('useAttempts must be used inside AttemptsProvider');
  return ctx;
}
