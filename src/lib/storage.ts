// Saves progress in the browser. Storage can be missing or full (private mode),
// so every access is guarded and the app still works without it.

import type { Progress } from '../types';
import { emptyProgress } from './progress';

const KEY = 'cloudlingo:progress:v1';

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as Partial<Progress>;
    if (parsed.version !== 1) return emptyProgress();
    return { ...emptyProgress(), ...parsed };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(p: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // Progress just won't persist this session.
  }
}
