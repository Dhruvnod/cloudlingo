// Renders any step with the right exercise component. Shared by lessons and practice.

import type { Answer, LineFitAnswer } from '../lib/grading';
import type { Step } from '../types';
import { ChoiceExercise } from './ChoiceExercise';
import { InfoCard } from './InfoCard';
import { InputExercise } from './InputExercise';
import { LineFitExercise } from './LineFitExercise';
import { OrderExercise } from './OrderExercise';
import type { Phase } from './types';

export function ExerciseView({
  step,
  answer,
  onAnswer,
  phase,
}: {
  step: Step;
  answer: Answer | undefined;
  onAnswer: (a: Answer) => void;
  phase: Phase;
}) {
  switch (step.kind) {
    case 'info':
      return <InfoCard step={step} />;
    case 'choice':
      return <ChoiceExercise step={step} answer={answer as number | undefined} onAnswer={onAnswer} phase={phase} />;
    case 'input':
      return <InputExercise step={step} answer={answer as string | undefined} onAnswer={onAnswer} phase={phase} />;
    case 'order':
      return <OrderExercise step={step} answer={answer as number[] | undefined} onAnswer={onAnswer} phase={phase} />;
    case 'line-fit':
      return <LineFitExercise step={step} answer={answer as LineFitAnswer | undefined} onAnswer={onAnswer} phase={phase} />;
  }
}
