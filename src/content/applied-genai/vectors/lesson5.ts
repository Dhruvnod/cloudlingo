import type { Lesson } from '../../../types';
import { shapeAnswers } from './lesson1';

export const lesson5: Lesson = {
  id: 'ag3l5',
  title: 'Shape debugging',
  summary: 'Transpose, broadcasting, the identity matrix, and how to read a shape error.',
  skills: { 'deep-learning': 2, python: 3, testing: 1 },
  steps: [
    {
      kind: 'info',
      title: 'Most of your bugs will be shape bugs',
      body: 'About 90% of the errors you hit when building networks are shape errors. Three tools fix almost all of them.',
    },
    {
      kind: 'info',
      title: 'Transpose: flip rows and columns',
      body:
        '$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}$ is (2, 3). Its transpose $A^T = \\begin{bmatrix} 1 & 4 \\\\ 2 & 5 \\\\ 3 & 6 \\end{bmatrix}$ is (3, 2).\n\n' +
        'Row 1 becomes column 1. In NumPy: `A.T`.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'W has shape (128, 784). What shape is `W.T`?',
      answer: shapeAnswers(784, 128),
      hint: 'Swap the two sizes.',
      explain: 'Transposing swaps rows and columns: (784, 128).',
    },
    {
      kind: 'info',
      title: 'Broadcasting: the bias reaches every row',
      body:
        'Z is (32, 128) but b is only (128,). Adding them still works: NumPy **copies b down all 32 rows**, for free.\n\n' +
        'This is called **broadcasting**. It lines sizes up from the right; a missing or size-1 axis gets stretched.',
      code: 'Z.shape      # (32, 128)\nb.shape      # (128,)\n(Z + b).shape  # (32, 128)',
    },
    {
      kind: 'choice',
      prompt: 'Z is (32, 128). Which bias shape would **fail** to broadcast in `Z + b`?',
      options: ['(32,)', '(128,)', '(1, 128)', '(32, 128)'],
      answer: 0,
      hint: 'Broadcasting lines sizes up from the right.',
      explain: 'The last axis of Z is 128. A (32,) bias would be matched against 128, and 32 ≠ 128, so it fails.',
    },
    {
      kind: 'info',
      title: 'The identity matrix',
      body:
        '$I$ has ones on the diagonal and zeros elsewhere: $I = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}$\n\n' +
        '$AI = A$. It’s the matrix version of multiplying by 1.',
    },
    {
      kind: 'info',
      title: 'Reading the error',
      body: 'When the inner sizes don’t match, NumPy says something like this:',
      code: 'ValueError: matmul: Input operand 1 has a mismatch\nin its core dimension 0 (size 128 is different from 784)',
    },
    {
      kind: 'choice',
      prompt: 'You see that error from `X @ W`. What’s the most likely fix?',
      options: ['Use `X @ W.T`: W is the wrong way round', 'Add more samples to X', 'Change the learning rate', 'Use `X * W` instead'],
      answer: 0,
      hint: 'The inner sizes don’t match. One of the matrices needs flipping.',
      explain: 'X is (…, 784) and W is (128, 784). Transposing W gives (784, 128), and the inner sizes match.',
    },
    {
      kind: 'info',
      title: 'The habit that saves you',
      body:
        'Print shapes before every matrix multiply, and assert the shape you expect after:',
      code: 'print(X.shape, W.shape)\nZ = X @ W.T + b\nassert Z.shape == (32, 128)',
    },
    {
      kind: 'choice',
      prompt: 'Later you’ll compute gradients. If W is (128, 784), what shape must its gradient dW be?',
      options: ['(128, 784)', '(784, 128)', '(32, 128)', '(128,)'],
      answer: 0,
      hint: 'Each weight needs its own adjustment.',
      explain: 'dW always has exactly the shape of W: one gradient per weight. If it doesn’t, a transpose is wrong somewhere.',
    },
  ],
  practice: [
    {
      id: 'ag3l5-p1',
      kind: 'input',
      variant: 'fill',
      prompt: 'A has shape (5, 2). What shape is `A.T`?',
      answer: shapeAnswers(2, 5),
      hint: 'Swap the sizes.',
      explain: 'Rows and columns swap: (2, 5).',
    },
    {
      id: 'ag3l5-p2',
      kind: 'input',
      variant: 'predict',
      prompt: 'What does this print?',
      code: 'import numpy as np\nZ = np.zeros((4, 3))\nb = np.array([1, 2, 3])\nprint((Z + b).shape)',
      answer: shapeAnswers(4, 3),
      hint: 'b is copied down all 4 rows.',
      explain: 'b (3,) broadcasts across the 4 rows, so the result keeps Z’s shape: (4, 3).',
    },
    {
      id: 'ag3l5-p3',
      kind: 'choice',
      prompt: 'What is $A^T$ for $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$?',
      options: [
        '$\\begin{bmatrix} 1 & 3 \\\\ 2 & 4 \\end{bmatrix}$',
        '$\\begin{bmatrix} 4 & 3 \\\\ 2 & 1 \\end{bmatrix}$',
        '$\\begin{bmatrix} 2 & 1 \\\\ 4 & 3 \\end{bmatrix}$',
        '$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$',
      ],
      answer: 0,
      hint: 'Row 1 becomes column 1.',
      explain: 'Row $[1, 2]$ becomes the first column, and row $[3, 4]$ the second.',
    },
    {
      id: 'ag3l5-p4',
      kind: 'choice',
      prompt: 'What does multiplying a matrix by the identity matrix do?',
      options: ['Nothing: you get the same matrix back', 'Transposes it', 'Sets it to zero', 'Doubles every entry'],
      answer: 0,
      hint: 'It’s like multiplying by 1.',
      explain: '$AI = A$.',
    },
    {
      id: 'ag3l5-p5',
      kind: 'choice',
      prompt: 'Your gradient dW has shape (784, 128) but W is (128, 784). What does that tell you?',
      options: ['A transpose is wrong somewhere', 'Everything is fine', 'You need more data', 'The learning rate is too high'],
      answer: 0,
      hint: 'dW must match W exactly.',
      explain: 'The sizes are swapped, which is the tell-tale sign of a missing or extra transpose.',
    },
  ],
  cards: [
    {
      id: 'ag3l5-c1',
      front: 'What is broadcasting?',
      back: 'NumPy stretching a smaller array to fit a bigger one, lining sizes up from the right. E.g. bias (128,) added to every row of (32, 128).',
    },
    {
      id: 'ag3l5-c2',
      front: 'Shape debugging habits?',
      back: 'Print shapes before each matmul, assert the expected shape after, and check dW has exactly W’s shape.',
    },
  ],
};
