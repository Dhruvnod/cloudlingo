import { useEffect, useMemo } from 'react';
import { Inline, RichText } from '../components/RichText';
import { scrambledIndices } from '../lib/shuffle';
import type { OrderStep } from '../types';
import type { ExerciseProps } from './types';

/** Tap items in the bank to add them in order; tap a placed item to send it back. */
export function OrderExercise({ step, answer, onAnswer, phase }: ExerciseProps<OrderStep, number[]>) {
  const bankOrder = useMemo(() => scrambledIndices(step.items.length), [step]);
  const locked = phase === 'correct' || phase === 'revealed';
  const placed = phase === 'revealed' ? step.items.map((_, i) => i) : (answer ?? []);

  useEffect(() => {
    if (answer === undefined) onAnswer([]);
  }, [answer, onAnswer]);

  const add = (i: number) => onAnswer([...placed, i]);
  const remove = (i: number) => onAnswer(placed.filter((v) => v !== i));
  const itemClass = `chip ${step.mono ? 'chip-mono' : ''}`;

  return (
    <div className="exercise">
      <RichText className="prompt" text={step.prompt} />
      <ol className={`order-slots ${phase === 'retry' ? 'is-wrong' : ''} ${locked ? 'is-locked' : ''}`}>
        {placed.map((i, pos) => (
          <li key={i}>
            <span className="slot-number">{pos + 1}</span>
            <button type="button" className={itemClass} disabled={locked} onClick={() => remove(i)}>
              {step.mono ? step.items[i] : <Inline text={step.items[i]} />}
            </button>
          </li>
        ))}
        {placed.length === 0 && <li className="slot-empty">Tap the items below in the right order</li>}
      </ol>
      <div className="order-bank">
        {bankOrder.map((i) => (
          <button
            key={i}
            type="button"
            className={`${itemClass} ${placed.includes(i) ? 'is-used' : ''}`}
            disabled={locked || placed.includes(i)}
            onClick={() => add(i)}
          >
            {step.mono ? step.items[i] : <Inline text={step.items[i]} />}
          </button>
        ))}
      </div>
    </div>
  );
}
