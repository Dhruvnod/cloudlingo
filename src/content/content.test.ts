// Checks every lesson: ids are unique, formulas render, answers are valid,
// and each interactive line exercise can actually be solved.

import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { ALL_LESSONS } from '../lib/course';
import { grade } from '../lib/grading';
import { bestFit, descendStep, EXPLODED, mse, snap } from '../lib/linefit';
import type { Line, LineFitStep } from '../types';

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => strings(v, out));
  return out;
}

/** Text fields that RichText renders (code is shown as-is). */
function richStrings(value: unknown): string[] {
  if (!value || typeof value !== 'object') return [];
  const out: string[] = [];
  for (const [key, v] of Object.entries(value)) {
    if (key === 'code' || key === 'tex' || key === 'id' || key === 'kind' || key === 'variant') continue;
    if (key === 'items' && (value as { mono?: boolean }).mono) continue;
    if (typeof v === 'string') out.push(v);
    else if (Array.isArray(v)) v.forEach((x) => (typeof x === 'string' ? out.push(x) : out.push(...richStrings(x))));
    else if (typeof v === 'object') out.push(...richStrings(v));
  }
  return out;
}

function descend(step: LineFitStep, lr: number, steps: number): { line: Line; loss: number }[] {
  const points = step.points ?? [];
  let line = step.start ?? { w: 1, b: 0 };
  const out = [{ line, loss: mse(points, line) }];
  for (let i = 0; i < steps; i++) {
    line = descendStep(points, line, lr);
    out.push({ line, loss: mse(points, line) });
    if (!(out[out.length - 1].loss < EXPLODED)) break;
  }
  return out;
}

const answerOf = (line: Line, steps = 0, lr = 0) => ({ w: line.w, b: line.b, steps, lr });

describe('course content', () => {
  it('has lessons', () => {
    expect(ALL_LESSONS.length).toBeGreaterThan(0);
  });

  it('uses unique lesson, card and practice ids', () => {
    const lessonIds = ALL_LESSONS.map((l) => l.id);
    const cardIds = ALL_LESSONS.flatMap((l) => l.cards.map((c) => c.id));
    const practiceIds = ALL_LESSONS.flatMap((l) => l.practice.map((q) => q.id));
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    expect(new Set(cardIds).size).toBe(cardIds.length);
    expect(new Set(practiceIds).size).toBe(practiceIds.length);
  });

  for (const lesson of ALL_LESSONS) {
    describe(`${lesson.id} ${lesson.title}`, () => {
      it('has no stray control characters (a sign of a single backslash in TeX)', () => {
        for (const s of strings(lesson)) expect(s).not.toMatch(/[\u0000-\u0009\u000b-\u001f]/);
      });

      it('renders every formula', () => {
        const texts = richStrings(lesson);
        for (const s of texts) {
          const dollars = (s.match(/\$/g) ?? []).length;
          expect(dollars % 2, `unbalanced $ in: ${s}`).toBe(0);
          for (const m of s.matchAll(/\$([^$]+)\$/g)) {
            expect(() => katex.renderToString(m[1], { throwOnError: true }), m[1]).not.toThrow();
          }
        }
        for (const step of [...lesson.steps, ...lesson.practice]) {
          if ('tex' in step && step.tex) expect(() => katex.renderToString(step.tex!, { throwOnError: true })).not.toThrow();
        }
      });

      it('has at least 5 practice questions, none copied from the lesson', () => {
        expect(lesson.practice.length).toBeGreaterThanOrEqual(5);
        // The question as the learner sees it: prompt, code, figure and options.
        const seen = (s: object) => {
          const { prompt, code, figure, options } = s as Record<string, unknown>;
          return JSON.stringify([prompt, code, figure, options]);
        };
        const lessonQuestions = new Set(lesson.steps.filter((s) => s.kind !== 'info').map(seen));
        for (const q of lesson.practice) {
          expect(q.id.startsWith(`${lesson.id}-p`), q.id).toBe(true);
          expect(lessonQuestions.has(seen(q)), q.prompt).toBe(false);
        }
      });

      it('has well-formed steps and practice questions', () => {
        expect(lesson.steps.some((s) => s.kind !== 'info')).toBe(true);
        for (const step of [...lesson.steps, ...lesson.practice]) {
          if (step.kind === 'choice') {
            expect(step.answer).toBeGreaterThanOrEqual(0);
            expect(step.answer).toBeLessThan(step.options.length);
            expect(new Set(step.options).size).toBe(step.options.length);
          }
          if (step.kind === 'order') {
            expect(step.items.length).toBeGreaterThanOrEqual(2);
            expect(new Set(step.items).size).toBe(step.items.length);
          }
          if (step.kind === 'input' && typeof step.answer === 'number') {
            expect(Number.isFinite(step.answer)).toBe(true);
          }
        }
      });

      for (const [i, step] of lesson.steps.entries()) {
        if (step.kind !== 'line-fit') continue;
        it(`line exercise ${i + 1} (${step.mode}) is solvable but not pre-solved`, () => {
          const start = step.start ?? { w: 1, b: 0 };
          if (step.mode === 'match') {
            const t = step.target!;
            expect(snap(t.w, step.wRange)).toBe(t.w);
            expect(snap(t.b, step.bRange)).toBe(t.b);
            expect(grade(step, answerOf(t))).toBe(true);
            expect(grade(step, answerOf(start))).toBe(false);
          }
          if (step.mode === 'fit') {
            const best = bestFit(step.points!);
            const snapped = { w: snap(best.w, step.wRange), b: snap(best.b, step.bRange) };
            expect(grade(step, answerOf(snapped))).toBe(true);
            expect(grade(step, answerOf(start))).toBe(false);
          }
          if (step.mode === 'descend') {
            const sol = step.solution!;
            const run = descend(step, sol.lr, sol.steps);
            const end = run[run.length - 1];
            expect(grade(step, answerOf(end.line, run.length - 1, sol.lr))).toBe(true);
            expect(grade(step, answerOf(start, 0, sol.lr))).toBe(false);
            // With a step budget, the other learning rates must not be able to reach the goal.
            if (step.maxSteps !== undefined) {
              for (const lr of step.learningRates ?? []) {
                if (lr === sol.lr) continue;
                const reached = descend(step, lr, step.maxSteps).some((s) => s.loss <= step.maxLoss!);
                expect(reached, `learning rate ${lr} should fail`).toBe(false);
              }
            }
          }
        });
      }
    });
  }
});
