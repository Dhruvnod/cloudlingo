// Practice mode: picking questions for one subject, and how strong you are at it.

import type { PracticeQuestion, Progress, Unit } from '../types';

export const SESSION_SIZES = [5, 10, 20];

/** Questions from the subject's finished lessons, or from all of its lessons. */
export function practicePool(unit: Unit, p: Progress, includeUnfinished: boolean): PracticeQuestion[] {
  return unit.lessons.filter((l) => includeUnfinished || p.lessons[l.id]).flatMap((l) => l.practice);
}

/** Missed last time comes up most, then never seen, then ones you got right. */
export function practiceWeight(q: PracticeQuestion, p: Progress): number {
  const rec = p.practice[q.id];
  if (!rec) return 2;
  return rec.lastRight ? 1 : 4;
}

/** A weighted pick without repeats. `random` returns a number in [0, 1). */
export function pickPractice(pool: PracticeQuestion[], p: Progress, count: number, random: () => number = Math.random): PracticeQuestion[] {
  const left = [...pool];
  const out: PracticeQuestion[] = [];
  while (out.length < count && left.length > 0) {
    const weights = left.map((q) => practiceWeight(q, p));
    let r = random() * weights.reduce((s, w) => s + w, 0);
    let i = 0;
    while (i < left.length - 1 && r >= weights[i]) r -= weights[i++];
    out.push(left.splice(i, 1)[0]);
  }
  return out;
}

/**
 * Share of the subject's practice questions whose latest attempt was right,
 * 0..1. Questions never tried count as not yet strong.
 */
export function unitStrength(unit: Unit, p: Progress): number {
  const all = unit.lessons.flatMap((l) => l.practice);
  if (all.length === 0) return 0;
  return all.filter((q) => p.practice[q.id]?.lastRight).length / all.length;
}
