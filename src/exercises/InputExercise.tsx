import { useEffect, useRef } from 'react';
import { RichText } from '../components/RichText';
import { Shown } from '../components/Shown';
import { answerText } from '../lib/grading';
import type { InputStep } from '../types';
import type { ExerciseProps } from './types';

export function InputExercise({ step, answer, onAnswer, phase }: ExerciseProps<InputStep, string>) {
  const ref = useRef<HTMLInputElement>(null);
  const locked = phase === 'correct' || phase === 'revealed';
  const numeric = typeof step.answer === 'number';

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div className="exercise">
      {step.variant === 'predict' && <div className="eyebrow">Predict the output</div>}
      <RichText className="prompt" text={step.prompt} />
      <Shown tex={step.tex} code={step.code} figure={step.figure} />
      <label className={`answer-input ${phase === 'retry' ? 'is-wrong' : ''} ${phase === 'correct' ? 'is-correct' : ''}`}>
        <input
          ref={ref}
          type="text"
          inputMode={numeric ? 'decimal' : 'text'}
          autoComplete="off"
          spellCheck={false}
          placeholder="Your answer"
          value={answer ?? ''}
          disabled={locked}
          onChange={(e) => onAnswer(e.target.value)}
        />
        {step.unit && <span className="input-unit">{step.unit}</span>}
      </label>
      {phase === 'revealed' && <p className="reveal">Answer: {answerText(step)}</p>}
    </div>
  );
}
