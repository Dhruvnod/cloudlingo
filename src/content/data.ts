import type { Pt } from '../types';

/**
 * Eight food deliveries: [distance in km, time in minutes].
 * Best-fit line is about time = 4.0 × distance + 10.1 (MSE ≈ 0.86).
 */
export const DELIVERIES: Pt[] = [
  [1, 15],
  [2, 17],
  [3, 23],
  [4, 25],
  [5, 31],
  [6, 33],
  [7, 38],
  [8, 43],
];

/** Shared axes for graphs of the delivery data. */
export const DELIVERY_AXES = {
  xRange: [0, 10] as [number, number],
  yRange: [0, 60] as [number, number],
  xLabel: 'distance (km)',
  yLabel: 'time (min)',
};
