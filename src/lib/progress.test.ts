import { describe, expect, it } from 'vitest';
import type { Lesson } from '../types';
import {
  addXp,
  completeLesson,
  currentStreak,
  dueCardIds,
  emptyProgress,
  REVIEW_INTERVALS,
  reviewCard,
  scheduleCard,
  XP,
} from './progress';

const lesson: Lesson = {
  id: 'test',
  title: 'Test',
  summary: '',
  skills: {},
  steps: [],
  practice: [],
  cards: [
    { id: 'c1', front: 'Q1', back: 'A1' },
    { id: 'c2', front: 'Q2', back: 'A2' },
  ],
};

describe('streaks', () => {
  it('starts at 1 and grows on consecutive days', () => {
    let p = addXp(emptyProgress(), '2026-10-27', 10);
    expect(p.streak).toBe(1);
    p = addXp(p, '2026-10-27', 10);
    expect(p.streak).toBe(1);
    p = addXp(p, '2026-10-28', 10);
    expect(p.streak).toBe(2);
    expect(p.longestStreak).toBe(2);
  });

  it('resets after a missed day', () => {
    let p = addXp(emptyProgress(), '2026-10-27', 10);
    p = addXp(p, '2026-10-28', 10);
    expect(currentStreak(p, '2026-10-29')).toBe(2);
    expect(currentStreak(p, '2026-10-30')).toBe(0);
    p = addXp(p, '2026-10-30', 10);
    expect(p.streak).toBe(1);
    expect(p.longestStreak).toBe(2);
  });

  it('tracks XP per day', () => {
    let p = addXp(emptyProgress(), '2026-10-27', 10);
    p = addXp(p, '2026-10-27', 5);
    p = addXp(p, '2026-10-28', 7);
    expect(p.xp).toBe(22);
    expect(p.xpByDay).toEqual({ '2026-10-27': 15, '2026-10-28': 7 });
  });
});

describe('completing a lesson', () => {
  it('adds the bonus, records the lesson and queues its cards for tomorrow', () => {
    const p = completeLesson(emptyProgress(), lesson, { xp: 50, accuracy: 0.8 }, '2026-10-27');
    expect(p.xp).toBe(50 + XP.lessonBonus);
    expect(p.lessons.test).toEqual({ completedAt: '2026-10-27', bestAccuracy: 0.8, times: 1 });
    expect(p.cards.c1).toEqual({ box: 0, due: '2026-10-28' });
    expect(dueCardIds(p, '2026-10-27')).toEqual([]);
    expect(dueCardIds(p, '2026-10-28').sort()).toEqual(['c1', 'c2']);
  });

  it('keeps card schedules and best accuracy when repeated', () => {
    let p = completeLesson(emptyProgress(), lesson, { xp: 50, accuracy: 0.9 }, '2026-10-27');
    p = reviewCard(p, 'c1', true, '2026-10-28');
    const c1 = p.cards.c1;
    p = completeLesson(p, lesson, { xp: 40, accuracy: 0.5 }, '2026-10-29');
    expect(p.cards.c1).toEqual(c1);
    expect(p.lessons.test.bestAccuracy).toBe(0.9);
    expect(p.lessons.test.times).toBe(2);
    expect(p.lessons.test.completedAt).toBe('2026-10-27');
  });
});

describe('flashcard scheduling', () => {
  it('moves up a box each time you know it', () => {
    let card = { box: 0, due: '2026-10-28' };
    const days = ['2026-10-28'];
    for (let i = 1; i < REVIEW_INTERVALS.length; i++) {
      card = scheduleCard(card, true, days[days.length - 1]);
      expect(card.box).toBe(i);
      days.push(card.due);
    }
    expect(days).toEqual(['2026-10-28', '2026-10-31', '2026-11-07', '2026-11-21', '2026-12-21']);
  });

  it('stays in the last box', () => {
    const card = scheduleCard({ box: REVIEW_INTERVALS.length - 1, due: '2026-10-28' }, true, '2026-10-28');
    expect(card.box).toBe(REVIEW_INTERVALS.length - 1);
  });

  it('goes back to the first box when missed', () => {
    expect(scheduleCard({ box: 3, due: '2026-10-28' }, false, '2026-10-28')).toEqual({ box: 0, due: '2026-10-29' });
  });

  it('gives XP for a review', () => {
    const p = completeLesson(emptyProgress(), lesson, { xp: 0, accuracy: 1 }, '2026-10-27');
    const after = reviewCard(p, 'c1', false, '2026-10-28');
    expect(after.xp - p.xp).toBe(XP.review);
  });
});
