// Lookups and open-access rules over the course content.

import { COURSES } from '../content/course';
import type { Course, Flashcard, Lesson, PracticeQuestion, Progress, Unit } from '../types';

/** Units can appear in more than one course, so keep the first copy of each id. */
function uniqueBy<T extends { id: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((x) => (seen.has(x.id) ? false : (seen.add(x.id), true)));
}

export const unitsOf = (course: Course): Unit[] => course.stages.flatMap((s) => s.units);
export const lessonsOf = (course: Course): Lesson[] => unitsOf(course).flatMap((u) => u.lessons);

export const ALL_UNITS: Unit[] = uniqueBy(COURSES.flatMap(unitsOf));

export const ALL_LESSONS: Lesson[] = uniqueBy(ALL_UNITS.flatMap((u) => u.lessons));

const LESSON_INDEX = new Map(ALL_LESSONS.map((l, i) => [l.id, i]));

export const CARDS = new Map<string, { card: Flashcard; lesson: Lesson }>(
  ALL_LESSONS.flatMap((lesson) => lesson.cards.map((card) => [card.id, { card, lesson }] as const)),
);

export const PRACTICE = new Map<string, { question: PracticeQuestion; lesson: Lesson }>(
  ALL_LESSONS.flatMap((lesson) => lesson.practice.map((question) => [question.id, { question, lesson }] as const)),
);

export function findCourse(id: string | null | undefined): Course {
  return COURSES.find((c) => c.id === id) ?? COURSES[0];
}

export function findLesson(id: string): Lesson | undefined {
  const i = LESSON_INDEX.get(id);
  return i === undefined ? undefined : ALL_LESSONS[i];
}

export function findUnit(id: string): Unit | undefined {
  return ALL_UNITS.find((u) => u.id === id);
}

/**
 * Every lesson is open: subjects can be taken in any order, and so can the
 * lessons inside one. The path only suggests an order.
 */
export function isLessonUnlocked(_p: Progress, lessonId: string): boolean {
  return LESSON_INDEX.has(lessonId);
}

/** The first lesson not yet completed, in one course (or across all of them). */
export function nextLesson(p: Progress, course?: Course): Lesson | undefined {
  return (course ? lessonsOf(course) : ALL_LESSONS).find((l) => !p.lessons[l.id]);
}

/** The suggested next lesson inside one subject. */
export function nextLessonIn(p: Progress, unit: Unit): Lesson | undefined {
  return unit.lessons.find((l) => !p.lessons[l.id]);
}

export type UnitStatus = 'coming-soon' | 'new' | 'active' | 'done';

export function unitStatus(p: Progress, unit: Unit): UnitStatus {
  if (unit.lessons.length === 0) return 'coming-soon';
  const done = unit.lessons.filter((l) => p.lessons[l.id]).length;
  if (done === unit.lessons.length) return 'done';
  return done === 0 ? 'new' : 'active';
}
