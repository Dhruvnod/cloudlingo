// Job readiness: skill coverage from completed lessons, weighted by how often
// real ML/AI Engineer postings ask for each skill.

import { SKILLS } from '../content/skills';
import type { Progress, SkillId } from '../types';
import { findLesson } from './course';

/** Points per skill that count as fully covered. */
export const FULL = 100;

export function skillPoints(p: Progress): Partial<Record<SkillId, number>> {
  const points: Partial<Record<SkillId, number>> = {};
  for (const id of Object.keys(p.lessons)) {
    const lesson = findLesson(id);
    if (!lesson) continue;
    for (const [skill, pts] of Object.entries(lesson.skills) as [SkillId, number][]) {
      points[skill] = (points[skill] ?? 0) + pts;
    }
  }
  return points;
}

/** Coverage of one skill, 0..1. */
export function coverage(points: Partial<Record<SkillId, number>>, skill: SkillId): number {
  return Math.min(1, (points[skill] ?? 0) / FULL);
}

/** Overall readiness, 0..1. */
export function readiness(p: Progress): number {
  const points = skillPoints(p);
  const total = SKILLS.reduce((s, k) => s + k.share, 0);
  const covered = SKILLS.reduce((s, k) => s + k.share * coverage(points, k.id), 0);
  return total === 0 ? 0 : covered / total;
}

/** Formats readiness as a percent, keeping one decimal below 10%. */
export function formatPercent(fraction: number): string {
  const pct = fraction * 100;
  if (pct > 0 && pct < 10) return `${pct.toFixed(1)}%`;
  return `${Math.round(pct)}%`;
}
