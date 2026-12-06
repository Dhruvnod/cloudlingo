import type { Unit } from '../../../types';
import { lesson1 } from './lesson1';
import { lesson2 } from './lesson2';
import { lesson3 } from './lesson3';
import { lesson4 } from './lesson4';
import { lesson5 } from './lesson5';

export const fourWays: Unit = {
  id: 'ag-four-ways',
  title: 'Four Ways to Learn',
  description: 'Supervised, unsupervised (k-means by hand), semi-supervised and reinforcement learning, and how to choose.',
  kicker: 'Section 02',
  kind: 'lessons',
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5],
};
