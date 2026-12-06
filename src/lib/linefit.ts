// The maths behind the line exercises: mean squared error and gradient descent for y = w·x + b.

import type { Line, Pt } from '../types';

export function mse(points: Pt[], { w, b }: Line): number {
  if (points.length === 0) return 0;
  let sum = 0;
  for (const [x, y] of points) sum += (w * x + b - y) ** 2;
  return sum / points.length;
}

export function gradient(points: Pt[], { w, b }: Line): { dw: number; db: number } {
  let dw = 0;
  let db = 0;
  for (const [x, y] of points) {
    const error = w * x + b - y;
    dw += (2 * error * x) / points.length;
    db += (2 * error) / points.length;
  }
  return { dw, db };
}

export function descendStep(points: Pt[], line: Line, lr: number): Line {
  const { dw, db } = gradient(points, line);
  return { w: line.w - lr * dw, b: line.b - lr * db };
}

/** The exact best-fit line (ordinary least squares). */
export function bestFit(points: Pt[]): Line {
  const n = points.length;
  const mx = points.reduce((s, [x]) => s + x, 0) / n;
  const my = points.reduce((s, [, y]) => s + y, 0) / n;
  let sxy = 0;
  let sxx = 0;
  for (const [x, y] of points) {
    sxy += (x - mx) * (y - my);
    sxx += (x - mx) ** 2;
  }
  const w = sxx === 0 ? 0 : sxy / sxx;
  return { w, b: my - w * mx };
}

/** Rounds `value` to the nearest step of a slider. */
export function snap(value: number, [min, max, step]: [number, number, number]): number {
  const snapped = Math.round((value - min) / step) * step + min;
  const clamped = Math.min(max, Math.max(min, snapped));
  return Number(clamped.toFixed(6));
}

/** Loss above this counts as "exploded" (learning rate too big). */
export const EXPLODED = 1e6;
