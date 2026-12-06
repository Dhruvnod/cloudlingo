import type { Lesson } from '../../../types';
import { shapeAnswers } from './lesson1';

export const lesson4: Lesson = {
  id: 'ag3l4',
  title: 'A layer is one matrix multiply',
  summary: 'Why a whole batch through a whole layer is a single line of code, and why GPUs took over.',
  skills: { 'deep-learning': 4, pytorch: 2 },
  steps: [
    {
      kind: 'info',
      title: 'The slow way',
      body: 'A layer has many neurons, and you have many samples. You could loop over both:',
      code: 'for i in range(n_samples):\n    for j in range(n_neurons):\n        z[i, j] = dot(W[j], X[i]) + b[j]\n# a Python loop: thousands of times slower',
    },
    {
      kind: 'info',
      title: 'The fast way',
      body:
        'Stack the samples into a matrix $X$ and the neurons’ weights into a matrix $W$. Then the whole thing is **one** matrix multiply:',
      code: 'Z = X @ W.T + b\n# one call into optimised maths libraries\n# every sample and every neuron in parallel',
    },
    {
      kind: 'info',
      title: 'The shapes',
      body:
        'A layer taking 784 inputs (a 28 × 28 image, flattened) to 128 neurons, with a batch of 32 images:\n\n' +
        '| Object | Shape | Meaning |\n' +
        '|---|---|---|\n' +
        '| X | (32, 784) | the batch of images |\n' +
        '| W | (128, 784) | one row of weights per neuron |\n' +
        '| W.T | (784, 128) | transposed |\n' +
        '| X @ W.T | (32, 128) | each sample’s score at each neuron |\n' +
        '| b | (128,) | one bias per neuron |\n' +
        '| Z | (32, 128) | the layer’s output |',
    },
    {
      kind: 'choice',
      prompt: 'Why do we use `W.T` (the transpose) and not `W`?',
      options: [
        'X is (32, 784) and W is (128, 784); the inner sizes only match after transposing W',
        'Transposing makes the numbers smaller',
        'W.T is faster to store',
        'It doesn’t matter which one we use',
      ],
      answer: 0,
      hint: 'Check the shape rule: (32, 784) times what?',
      explain: '(32, 784) @ (128, 784) fails: 784 ≠ 128. Transposing W gives (784, 128), so (32, 784) @ (784, 128) = (32, 128).',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'A batch of 64 samples with 20 features goes through a layer of 10 neurons. What shape is Z?',
      answer: shapeAnswers(64, 10),
      hint: 'One row per sample, one column per neuron.',
      explain: '(64, 20) @ (20, 10) = (64, 10).',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'How many weights are in W for the 784 → 128 layer?',
      answer: 100352,
      hint: 'W is (128, 784).',
      explain: '$128 \\times 784 = 100{,}352$ weights. Plus 128 biases makes 100,480 parameters.',
    },
    {
      kind: 'info',
      title: 'Carry this into Section 06',
      body:
        'A layer of a neural network **is a matrix**. A deep network is a chain of matrix multiplications, with a simple non-linear function between each pair.\n\n' +
        'Nothing more exotic is happening. And GPUs are built to do matrix multiplications fast and in parallel, which is why they took over machine learning.',
    },
  ],
  practice: [
    {
      id: 'ag3l4-p1',
      kind: 'input',
      variant: 'fill',
      prompt: 'X is (32, 128) and the next layer has W with shape (10, 128). What shape is `X @ W.T`?',
      answer: shapeAnswers(32, 10),
      hint: 'W.T is (128, 10).',
      explain: '(32, 128) @ (128, 10) = (32, 10): 10 scores for each of 32 samples.',
    },
    {
      id: 'ag3l4-p2',
      kind: 'input',
      variant: 'fill',
      prompt: 'How many parameters (weights plus biases) does a layer from 128 inputs to 10 neurons have?',
      answer: 1290,
      hint: '$128 \\times 10$ weights, plus one bias per neuron.',
      explain: '$1280 + 10 = 1290$.',
    },
    {
      id: 'ag3l4-p3',
      kind: 'choice',
      prompt: 'Why is `Z = X @ W.T + b` so much faster than two Python loops?',
      options: [
        'It runs as one call into optimised code that computes everything in parallel',
        'It skips some of the samples',
        'It uses fewer weights',
        'Python loops give wrong answers',
      ],
      answer: 0,
      hint: 'Where does the work actually happen?',
      explain: 'The loops run one dot product at a time in Python. The matrix multiply runs in optimised, parallel code (on a GPU, massively so).',
    },
    {
      id: 'ag3l4-p4',
      kind: 'choice',
      prompt: 'In the layer table, what does one **row** of Z hold?',
      options: ['All neurons’ outputs for one sample', 'One neuron’s output for all samples', 'One neuron’s weights', 'The bias'],
      answer: 0,
      hint: 'Z is (batch, neurons).',
      explain: 'Rows are samples, so one row is a single sample’s value at every neuron.',
    },
    {
      id: 'ag3l4-p5',
      kind: 'choice',
      prompt: 'What is a deep network, in matrix terms?',
      options: [
        'A chain of matrix multiplications with a non-linear function between each',
        'One very large matrix',
        'A list of dot products with no matrices',
        'A matrix that multiplies itself',
      ],
      answer: 0,
      hint: 'Each layer is one matrix multiply.',
      explain: 'Layer after layer: multiply by a matrix, add a bias, apply a non-linear function, repeat.',
    },
  ],
  cards: [
    {
      id: 'ag3l4-c1',
      front: 'One layer’s forward pass for a whole batch?',
      back: '`Z = X @ W.T + b`. X is (batch, inputs), W is (neurons, inputs), Z is (batch, neurons).',
    },
    {
      id: 'ag3l4-c2',
      front: 'Parameters in a dense layer from n inputs to k neurons?',
      back: '$n \\times k$ weights plus $k$ biases.',
    },
  ],
};
