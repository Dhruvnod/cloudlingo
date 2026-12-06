import type { Unit } from '../../../types';
import { lesson1 } from './lesson1';
import { lesson2 } from './lesson2';
import { lesson3 } from './lesson3';
import { lesson4 } from './lesson4';
import { lesson5 } from './lesson5';

export const whatIsMl: Unit = {
  id: 'ag-what-is-ml',
  title: 'What Is Machine Learning?',
  description: 'Rules vs data, the six-step pipeline, the core vocabulary, ML vs deep learning, and where AI, ML, NN and DL sit.',
  kicker: 'Section 01',
  kind: 'lessons',
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5],
};
