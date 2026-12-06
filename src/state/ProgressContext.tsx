import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { todayKey } from '../lib/dates';
import * as P from '../lib/progress';
import { emptyProgress } from '../lib/progress';
import { loadProgress, saveProgress } from '../lib/storage';
import type { Lesson, Progress } from '../types';

interface ProgressApi {
  progress: Progress;
  today: string;
  completeLesson: (lesson: Lesson, result: P.LessonResult) => void;
  reviewCard: (cardId: string, knew: boolean) => void;
  practiceCard: () => void;
  completePractice: (results: { id: string; right: boolean }[]) => void;
  setDailyGoal: (xp: number) => void;
  reset: () => void;
}

const ProgressContext = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(loadProgress);

  useEffect(() => saveProgress(progress), [progress]);

  // Read the date at call time so a session left open past midnight counts the new day.
  const update = useCallback((fn: (p: Progress, today: string) => Progress) => {
    setProgress((p) => fn(p, todayKey()));
  }, []);

  const api = useMemo<ProgressApi>(
    () => ({
      progress,
      today: todayKey(),
      completeLesson: (lesson, result) => update((p, t) => P.completeLesson(p, lesson, result, t)),
      reviewCard: (cardId, knew) => update((p, t) => P.reviewCard(p, cardId, knew, t)),
      practiceCard: () => update((p, t) => P.practiceCard(p, t)),
      completePractice: (results) => update((p, t) => P.completePractice(p, results, t)),
      setDailyGoal: (xp) => update((p) => ({ ...p, dailyGoal: xp })),
      reset: () => setProgress(emptyProgress()),
    }),
    [progress, update],
  );

  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressApi {
  const api = useContext(ProgressContext);
  if (!api) throw new Error('useProgress must be used inside ProgressProvider');
  return api;
}
