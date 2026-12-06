import type { GradedStep } from '../types';

/**
 * answering: no check yet · retry: first check was wrong, hint shown ·
 * correct: answered right · revealed: answered wrong twice, solution shown
 */
export type Phase = 'answering' | 'retry' | 'correct' | 'revealed';

export interface ExerciseProps<S extends GradedStep, A> {
  step: S;
  answer: A | undefined;
  onAnswer: (answer: A) => void;
  phase: Phase;
}
