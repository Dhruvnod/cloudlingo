import { describe, expect, it } from 'vitest';
import type { PracticeQuestion, Progress, Unit } from '../types';
import { isLessonUnlocked, unitStatus } from './course';
import { pickPractice, practicePool, practiceWeight, unitStrength } from './practice';
import { completePractice, emptyProgress, XP } from './progress';

const q = (id: string): PracticeQuestion => ({ id, kind: 'choice', prompt: id, options: ['a', 'b'], answer: 0, hint: '', explain: '' });

const unit: Unit = {
  id: 'u',
  title: 'U',
  description: '',
  kind: 'lessons',
  lessons: [
    { id: 'l1', title: 'L1', summary: '', skills: {}, steps: [], cards: [], practice: [q('l1-p1'), q('l1-p2')] },
    { id: 'l2', title: 'L2', summary: '', skills: {}, steps: [], cards: [], practice: [q('l2-p1'), q('l2-p2')] },
  ],
};

const finishedL1: Progress = { ...emptyProgress(), lessons: { l1: { completedAt: '2026-11-16', bestAccuracy: 1, times: 1 } } };

describe('open subjects', () => {
  it('opens every lesson in the course without finishing anything', () => {
    expect(isLessonUnlocked(emptyProgress(), 'u1l1')).toBe(true);
    expect(isLessonUnlocked(emptyProgress(), 'u1l7')).toBe(true);
    expect(isLessonUnlocked(emptyProgress(), 'nope')).toBe(false);
  });

  it('never reports a subject as locked', () => {
    expect(unitStatus(emptyProgress(), unit)).toBe('new');
    expect(unitStatus(finishedL1, unit)).toBe('active');
  });
});

describe('practice pool', () => {
  it('draws from finished lessons only, unless asked for everything', () => {
    expect(practicePool(unit, finishedL1, false).map((x) => x.id)).toEqual(['l1-p1', 'l1-p2']);
    expect(practicePool(unit, finishedL1, true)).toHaveLength(4);
    expect(practicePool(unit, emptyProgress(), false)).toHaveLength(0);
  });
});

describe('picking questions', () => {
  it('weights missed questions above new ones, and new above right ones', () => {
    const p = completePractice(emptyProgress(), [{ id: 'a', right: false }, { id: 'b', right: true }], '2026-11-16');
    expect(practiceWeight(q('a'), p)).toBeGreaterThan(practiceWeight(q('new'), p));
    expect(practiceWeight(q('new'), p)).toBeGreaterThan(practiceWeight(q('b'), p));
  });

  it('never repeats a question and stops when the pool runs out', () => {
    const pool = [q('a'), q('b'), q('c')];
    const picked = pickPractice(pool, emptyProgress(), 10, () => 0.5);
    expect(picked).toHaveLength(3);
    expect(new Set(picked.map((x) => x.id)).size).toBe(3);
  });

  it('puts a missed question first when the dice favour it', () => {
    const p = completePractice(emptyProgress(), [{ id: 'b', right: false }, { id: 'a', right: true }], '2026-11-16');
    // Weights: a = 1, b = 4. A roll just past a's share must land on b.
    const picked = pickPractice([q('a'), q('b')], p, 1, () => 0.25);
    expect(picked[0].id).toBe('b');
  });
});

describe('recording practice', () => {
  it('stores each result, adds XP and keeps the streak going', () => {
    const p = completePractice(emptyProgress(), [{ id: 'l1-p1', right: true }, { id: 'l1-p2', right: false }], '2026-11-16');
    expect(p.practice['l1-p1']).toEqual({ seen: 1, right: 1, lastRight: true });
    expect(p.practice['l1-p2']).toEqual({ seen: 1, right: 0, lastRight: false });
    expect(p.xp).toBe(XP.practiceRight + XP.practiceBonus);
    expect(p.streak).toBe(1);
  });

  it('measures strength as the share right last time, across the whole subject', () => {
    let p = completePractice(emptyProgress(), [{ id: 'l1-p1', right: true }, { id: 'l1-p2', right: true }], '2026-11-16');
    expect(unitStrength(unit, p)).toBe(0.5);
    p = completePractice(p, [{ id: 'l1-p1', right: false }], '2026-11-17');
    expect(unitStrength(unit, p)).toBe(0.25);
  });
});
