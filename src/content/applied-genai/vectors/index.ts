import type { Unit } from '../../../types';
import { lesson1 } from './lesson1';
import { lesson2 } from './lesson2';
import { lesson3 } from './lesson3';
import { lesson4 } from './lesson4';
import { lesson5 } from './lesson5';

export const vectors: Unit = {
  id: 'ag-vectors',
  title: 'Vectors and Matrices',
  description: 'Shapes, the dot product (a neuron), matrix multiplication by hand, a layer as one matmul, and shape debugging.',
  kicker: 'Section 03',
  kind: 'lessons',
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5],
};
