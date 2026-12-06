import { describe, expect, it } from 'vitest';
import type { ChoiceStep, InputStep, LineFitStep, OrderStep } from '../types';
import { grade, isReady, parseNumber } from './grading';

const base = { prompt: '', hint: '', explain: '' };

describe('parseNumber', () => {
  it('accepts common ways of writing numbers', () => {
    expect(parseNumber('30')).toBe(30);
    expect(parseNumber(' -4 ')).toBe(-4);
    expect(parseNumber('−4')).toBe(-4);
    expect(parseNumber('1,200')).toBe(1200);
    expect(parseNumber('1.5')).toBe(1.5);
    expect(parseNumber('.5')).toBe(0.5);
    expect(parseNumber('30 min')).toBe(30);
  });

  it('rejects non-numbers', () => {
    expect(parseNumber('')).toBeNull();
    expect(parseNumber('abc')).toBeNull();
    expect(parseNumber('3-4')).toBeNull();
  });
});

describe('grade', () => {
  it('checks choices', () => {
    const step: ChoiceStep = { ...base, kind: 'choice', options: ['a', 'b'], answer: 1 };
    expect(grade(step, 1)).toBe(true);
    expect(grade(step, 0)).toBe(false);
  });

  it('checks numbers with tolerance', () => {
    const step: InputStep = { ...base, kind: 'input', variant: 'fill', answer: 50.1, tolerance: 0.15 };
    expect(grade(step, '50.1')).toBe(true);
    expect(grade(step, '50')).toBe(true);
    expect(grade(step, '51')).toBe(false);
    expect(grade(step, 'fifty')).toBe(false);
  });

  it('checks text answers loosely', () => {
    const step: InputStep = { ...base, kind: 'input', variant: 'fill', answer: ['feature'] };
    expect(grade(step, '  Feature. ')).toBe(true);
    expect(grade(step, 'label')).toBe(false);
  });

  it('checks order', () => {
    const step: OrderStep = { ...base, kind: 'order', items: ['a', 'b', 'c'] };
    expect(isReady(step, [0, 1])).toBe(false);
    expect(grade(step, [0, 1, 2])).toBe(true);
    expect(grade(step, [1, 0, 2])).toBe(false);
  });

  it('checks line fits', () => {
    const fit: LineFitStep = {
      ...base,
      kind: 'line-fit',
      mode: 'fit',
      points: [
        [0, 1],
        [1, 3],
      ],
      maxLoss: 0.1,
      wRange: [0, 5, 0.5],
      bRange: [0, 5, 0.5],
      xRange: [0, 2],
      yRange: [0, 5],
    };
    expect(grade(fit, { w: 2, b: 1, steps: 0, lr: 0 })).toBe(true);
    expect(grade(fit, { w: 1, b: 1, steps: 0, lr: 0 })).toBe(false);

    const descend: LineFitStep = { ...fit, mode: 'descend', maxSteps: 5 };
    expect(grade(descend, { w: 2, b: 1, steps: 5, lr: 0.1 })).toBe(true);
    expect(grade(descend, { w: 2, b: 1, steps: 6, lr: 0.1 })).toBe(false);

    const match: LineFitStep = { ...fit, mode: 'match', target: { w: 2, b: 1 } };
    expect(grade(match, { w: 2, b: 1, steps: 0, lr: 0 })).toBe(true);
    expect(grade(match, { w: 2, b: 1.5, steps: 0, lr: 0 })).toBe(false);
  });
});
