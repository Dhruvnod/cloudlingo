import type { Unit } from '../../../types';
import { lesson1 } from './lesson1';
import { lesson2 } from './lesson2';
import { lesson3 } from './lesson3';
import { lesson4 } from './lesson4';
import { lesson5 } from './lesson5';
import { lesson6 } from './lesson6';
import { lesson7 } from './lesson7';

export const lineThatLearns: Unit = {
  id: 'line-that-learns',
  title: 'The Line That Learns',
  description: 'How a computer finds the best line by itself: the idea behind every ML model, LLMs included.',
  kind: 'lessons',
  lessons: [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6, lesson7],
};
