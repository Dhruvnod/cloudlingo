import { describe, expect, it } from 'vitest';
import { COURSES } from '../content/course';
import { emptyProgress } from './progress';
import { ALL_LESSONS, ALL_UNITS, findCourse, lessonsOf, nextLesson } from './course';

describe('courses', () => {
  it('lists a unit shared by two courses only once', () => {
    const ids = ALL_UNITS.map((u) => u.id);
    expect(new Set(ids).size).toBe(ids.length);
    const lessonIds = ALL_LESSONS.map((l) => l.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
  });

  it('has unique course ids and falls back to the first course', () => {
    expect(new Set(COURSES.map((c) => c.id)).size).toBe(COURSES.length);
    expect(findCourse('nope')).toBe(COURSES[0]);
    expect(findCourse(null)).toBe(COURSES[0]);
  });

  it('suggests the next lesson inside the chosen course', () => {
    for (const course of COURSES) {
      const first = lessonsOf(course)[0];
      expect(nextLesson(emptyProgress(), course)).toBe(first);
    }
  });
});
