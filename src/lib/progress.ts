// Pure progress updates: XP, streaks, lesson records and flashcard scheduling.
// Every function takes `today` so it can be tested without a real clock.

import type { CardState, Lesson, Progress } from '../types';
import { addDays, daysBetween } from './dates';

export const XP = {
  firstTry: 10,
  afterHint: 5,
  lessonBonus: 20,
  review: 2,
  practice: 1,
  /** Practice mode: per question right first time, plus a bonus for finishing. */
  practiceRight: 3,
  practiceBonus: 5,
} as const;

/** Days until the next review for each Leitner box. */
export const REVIEW_INTERVALS = [1, 3, 7, 14, 30];

export const DAILY_GOALS = [
  { xp: 20, label: 'Casual' },
  { xp: 50, label: 'Regular' },
  { xp: 100, label: 'Serious' },
  { xp: 150, label: 'Intense' },
];

export function emptyProgress(): Progress {
  return {
    version: 1,
    xp: 0,
    xpByDay: {},
    streak: 0,
    longestStreak: 0,
    lastActiveDay: null,
    dailyGoal: 50,
    lessons: {},
    cards: {},
    practice: {},
  };
}

/** The streak as it stands today: it survives until the end of the day after the last activity. */
export function currentStreak(p: Progress, today: string): number {
  if (!p.lastActiveDay) return 0;
  return daysBetween(p.lastActiveDay, today) <= 1 ? p.streak : 0;
}

export function xpToday(p: Progress, today: string): number {
  return p.xpByDay[today] ?? 0;
}

export function addXp(p: Progress, today: string, amount: number): Progress {
  let streak = p.streak;
  if (p.lastActiveDay !== today) {
    const continues = p.lastActiveDay !== null && daysBetween(p.lastActiveDay, today) === 1;
    streak = continues ? p.streak + 1 : 1;
  }
  return {
    ...p,
    xp: p.xp + amount,
    xpByDay: { ...p.xpByDay, [today]: xpToday(p, today) + amount },
    streak,
    longestStreak: Math.max(p.longestStreak, streak),
    lastActiveDay: today,
  };
}

export interface LessonResult {
  /** XP from the exercises, before the completion bonus. */
  xp: number;
  /** Share of graded steps answered right first time, 0..1. */
  accuracy: number;
}

/** Records a finished lesson and adds its flashcards to the review queue (first due tomorrow). */
export function completeLesson(p: Progress, lesson: Lesson, result: LessonResult, today: string): Progress {
  const prev = p.lessons[lesson.id];
  const cards = { ...p.cards };
  for (const card of lesson.cards) {
    if (!cards[card.id]) cards[card.id] = { box: 0, due: addDays(today, REVIEW_INTERVALS[0]) };
  }
  const next: Progress = {
    ...p,
    cards,
    lessons: {
      ...p.lessons,
      [lesson.id]: {
        completedAt: prev?.completedAt ?? today,
        bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, result.accuracy),
        times: (prev?.times ?? 0) + 1,
      },
    },
  };
  return addXp(next, today, result.xp + XP.lessonBonus);
}

/** Moves a card up a box when known, back to the first box when missed. */
export function scheduleCard(card: CardState, knew: boolean, today: string): CardState {
  const box = knew ? Math.min(card.box + 1, REVIEW_INTERVALS.length - 1) : 0;
  return { box, due: addDays(today, REVIEW_INTERVALS[box]) };
}

export function reviewCard(p: Progress, cardId: string, knew: boolean, today: string): Progress {
  const card = p.cards[cardId];
  if (!card) return p;
  const next = { ...p, cards: { ...p.cards, [cardId]: scheduleCard(card, knew, today) } };
  return addXp(next, today, XP.review);
}

/** Practice outside the schedule: earns a little XP and leaves due dates alone. */
export function practiceCard(p: Progress, today: string): Progress {
  return addXp(p, today, XP.practice);
}

/** Records a finished practice session: right = answered right first time. */
export function completePractice(p: Progress, results: { id: string; right: boolean }[], today: string): Progress {
  const practice = { ...p.practice };
  for (const { id, right } of results) {
    const prev = practice[id];
    practice[id] = { seen: (prev?.seen ?? 0) + 1, right: (prev?.right ?? 0) + (right ? 1 : 0), lastRight: right };
  }
  return addXp({ ...p, practice }, today, practiceXp(results));
}

export function practiceXp(results: { right: boolean }[]): number {
  return results.filter((r) => r.right).length * XP.practiceRight + XP.practiceBonus;
}

export function dueCardIds(p: Progress, today: string): string[] {
  return Object.entries(p.cards)
    .filter(([, c]) => daysBetween(c.due, today) >= 0)
    .map(([id]) => id);
}

/** The earliest upcoming due day, or null if there are no cards. */
export function nextDueDay(p: Progress): string | null {
  const days = Object.values(p.cards).map((c) => c.due).sort();
  return days[0] ?? null;
}
