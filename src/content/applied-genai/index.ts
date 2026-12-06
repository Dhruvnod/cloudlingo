// "Applied Generative AI": a course that follows a university lecture deck
// ("From a Straight Line to Backpropagation"), one subject per section. Part 4 goes beyond the deck to what such courses usually cover next.

import type { Course } from '../../types';
import { soon } from '../soon';
import { lineThatLearns } from '../stage1/line-that-learns';
import { whatIsMl } from './what-is-ml';

export const APPLIED_GENAI: Course = {
  id: 'applied-genai',
  title: 'Applied Generative AI',
  short: 'Applied GenAI',
  description: 'Your college course, section by section: from a straight line to backpropagation, then on to generative models.',
  stages: [
    {
      id: 'ag-basics',
      number: 1,
      kicker: 'Part 1',
      title: 'Machine learning basics',
      description: 'What learning from data means, the four ways a machine can learn, and the maths a network runs on.',
      units: [
        whatIsMl,
        soon('ag-four-ways', 'Four Ways to Learn', 'Supervised, unsupervised (k-means by hand), semi-supervised and reinforcement learning.', 'lessons', 'Section 02'),
        soon('ag-vectors', 'Vectors and Matrices', 'Dot products, matrix multiplication by hand, and why a layer is one matrix multiply.', 'lessons', 'Section 03'),
      ],
    },
    {
      id: 'ag-regression',
      number: 2,
      kicker: 'Part 2',
      title: 'Regression',
      description: 'Predicting a number with a line, then a yes-or-no with a squashed line.',
      units: [
        { ...lineThatLearns, kicker: 'Section 04' },
        soon('ag-logistic', 'Yes or No: Logistic Regression', 'Sigmoid, odds, cross-entropy, one update by hand, and precision, recall and F1.', 'lessons', 'Section 05'),
      ],
    },
    {
      id: 'ag-networks',
      number: 3,
      kicker: 'Part 3',
      title: 'Neural networks',
      description: 'From one neuron to a trained network, with every number worked by hand.',
      units: [
        soon('ag-neural-nets', 'Neural Networks', 'The perceptron, the XOR problem, and how a hidden layer solves it.', 'lessons', 'Section 06'),
        soon('ag-activations', 'Activation Functions', 'Sigmoid, tanh, ReLU and softmax, and why networks need them.', 'lessons', 'Section 07'),
        soon('ag-calculus', 'Calculus for ML', 'Derivatives as sensitivity, partial derivatives and the chain rule.', 'lessons', 'Section 08'),
        soon('ag-optimisers', 'Loss and Optimisers', 'MSE, MAE and Huber, the learning rate, mini-batches, momentum and Adam.', 'lessons', 'Section 09'),
        soon('ag-backprop', 'Backprop by Hand', 'Train a 2-2-1 network on paper, then in NumPy.', 'lessons', 'Section 10'),
      ],
    },
    {
      id: 'ag-generative',
      number: 4,
      kicker: 'Part 4',
      title: 'Generative models',
      description: 'Beyond the lecture deck: what Applied Generative AI courses usually cover next.',
      units: [
        soon('ag-generative-models', 'Autoencoders, GANs and Diffusion', 'How models learn to make new images, sounds and text.', 'lessons', 'Next unit'),
      ],
    },
  ],
};
