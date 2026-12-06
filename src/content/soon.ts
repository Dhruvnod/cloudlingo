import type { Unit } from '../types';

/** A unit with no lessons yet. It shows on the path as "Coming soon". */
export function soon(id: string, title: string, description: string, kind: Unit['kind'] = 'lessons', kicker?: string): Unit {
  return { id, title, description, kind, kicker, lessons: [] };
}
