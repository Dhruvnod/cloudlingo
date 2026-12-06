import { useEffect, useMemo } from 'react';
import { Inline, RichText } from '../components/RichText';
import { Shown } from '../components/Shown';
import { shuffledIndices } from '../lib/shuffle';
import type { ChoiceStep } from '../types';
import type { ExerciseProps } from './types';

export function ChoiceExercise({ step, answer, onAnswer, phase }: ExerciseProps<ChoiceStep, number>) {
  const order = useMemo(() => shuffledIndices(step.options.length), [step]);
  const locked = phase === 'correct' || phase === 'revealed';

  // Number keys 1–4 pick an option.
  useEffect(() => {
    if (locked) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      const n = Number(e.key);
      if (n >= 1 && n <= order.length) onAnswer(order[n - 1]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [locked, order, onAnswer]);

  return (
    <div className="exercise">
      <RichText className="prompt" text={step.prompt} />
      <Shown tex={step.tex} code={step.code} figure={step.figure} />
      <div className="options">
        {order.map((opt, i) => {
          let state = '';
          if (locked && opt === step.answer) state = 'is-correct';
          else if (phase === 'retry' && opt === answer && opt !== step.answer) state = 'is-wrong';
          else if (phase === 'revealed' && opt === answer) state = 'is-wrong';
          else if (opt === answer) state = 'is-selected';
          return (
            <button key={opt} type="button" className={`option ${state}`} disabled={locked} onClick={() => onAnswer(opt)}>
              <span className="option-key">{i + 1}</span>
              <span className="option-text">
                <Inline text={step.options[opt]} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
