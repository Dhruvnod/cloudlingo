// Checking answers for each graded step type.

import type { GradedStep, LineFitStep } from '../types';
import { EXPLODED, mse } from './linefit';

export interface LineFitAnswer {
  w: number;
  b: number;
  steps: number;
  lr: number;
}

/** choice: option index · input: text · order: item indices in chosen order · line-fit: line state */
export type Answer = number | string | number[] | LineFitAnswer;

/** Parses "−4", "1,200", "30 min" and similar into a number. */
export function parseNumber(text: string): number | null {
  const t = text
    .trim()
    .replace(/[−–]/g, '-')
    .replace(/,/g, '')
    .replace(/\s*[a-z%]+\.?$/i, '')
    .replace(/\s+/g, '');
  if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)) return null;
  return Number(t);
}

function normalizeText(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!]$/, '');
}

export function isReady(step: GradedStep, answer: Answer | undefined): boolean {
  if (answer === undefined) return false;
  switch (step.kind) {
    case 'choice':
      return typeof answer === 'number';
    case 'input':
      return typeof answer === 'string' && answer.trim() !== '';
    case 'order':
      return Array.isArray(answer) && answer.length === step.items.length;
    case 'line-fit':
      return typeof answer === 'object' && !Array.isArray(answer);
  }
}

export function lineFitLoss(step: LineFitStep, a: LineFitAnswer): number {
  return mse(step.points ?? [], a);
}

export function grade(step: GradedStep, answer: Answer): boolean {
  switch (step.kind) {
    case 'choice':
      return answer === step.answer;
    case 'input': {
      if (typeof answer !== 'string') return false;
      if (typeof step.answer === 'number') {
        const n = parseNumber(answer);
        return n !== null && Math.abs(n - step.answer) <= (step.tolerance ?? 1e-9);
      }
      const given = normalizeText(answer);
      return step.answer.some((a) => normalizeText(a) === given);
    }
    case 'order':
      return Array.isArray(answer) && answer.length === step.items.length && answer.every((v, i) => v === i);
    case 'line-fit': {
      if (typeof answer !== 'object' || Array.isArray(answer)) return false;
      if (step.mode === 'match') {
        const t = step.target ?? { w: 0, b: 0 };
        const tol = step.tolerance ?? 1e-6;
        return Math.abs(answer.w - t.w) <= tol && Math.abs(answer.b - t.b) <= tol;
      }
      const loss = lineFitLoss(step, answer);
      if (!(loss < EXPLODED) || loss > (step.maxLoss ?? 0)) return false;
      return step.mode === 'fit' || step.maxSteps === undefined || answer.steps <= step.maxSteps;
    }
  }
}

/** The correct answer as text, for steps where it can be shown in a sentence. */
export function answerText(step: GradedStep): string | null {
  switch (step.kind) {
    case 'choice':
      return step.options[step.answer];
    case 'input':
      return typeof step.answer === 'number'
        ? `${step.answer}${step.unit ? ` ${step.unit}` : ''}`
        : step.answer[0];
    default:
      return null;
  }
}
