import type { Lesson } from '../../../types';

/** Accepts "(32, 128)", "(32,128)", "32 x 128" and similar. */
export function shapeAnswers(...dims: number[]): string[] {
  const comma = dims.join(', ');
  const tight = dims.join(',');
  return [`(${comma})`, `(${tight})`, comma, tight, dims.join(' x '), dims.join('x'), dims.join(' × '), dims.join('×')];
}

export const lesson1: Lesson = {
  id: 'ag3l1',
  title: 'Boxes of numbers',
  summary: 'Scalars, vectors, matrices and tensors, and how to read a shape.',
  skills: { 'deep-learning': 2, python: 2 },
  steps: [
    {
      kind: 'info',
      title: 'Four names for a box of numbers',
      body:
        'They differ only in **how many indices** you need to point at one number:\n\n' +
        '| Name | Dimensions | Example | Typical use |\n' +
        '|---|---|---|---|\n' +
        '| **Scalar** | 0 | $7$ | a learning rate, a loss |\n' +
        '| **Vector** | 1 | $[5.1, 3.5, 1.4]$ | one sample’s features |\n' +
        '| **Matrix** | 2 | rows × columns | a whole dataset |\n' +
        '| **Tensor** | 3 or more | shape (32, 28, 28, 3) | a batch of images |',
    },
    {
      kind: 'choice',
      prompt: 'One flower’s four measurements, $[5.1, 3.5, 1.4, 0.2]$, is a…',
      options: ['Vector', 'Scalar', 'Matrix', '4-D tensor'],
      answer: 0,
      hint: 'How many indices do you need to pick one number?',
      explain: 'One index (position 1 to 4) picks a number, so it’s a vector of length 4.',
    },
    {
      kind: 'choice',
      prompt: 'The final loss value of a training run, say 0.042, is a…',
      options: ['Scalar', 'Vector', 'Matrix', 'Tensor'],
      answer: 0,
      hint: 'It’s a single number.',
      explain: 'A single number with no index is a scalar.',
    },
    {
      kind: 'info',
      title: 'Reading a shape',
      body:
        'A dataset is a matrix $X$ with shape $(m, n)$: **$m$ rows (samples)** and **$n$ columns (features)**.\n\n' +
        'Maths writes this $X \\in \\mathbb{R}^{m \\times n}$. A weight vector with one weight per feature is $w \\in \\mathbb{R}^{n}$, shape $(n,)$.\n\n' +
        'Get shapes right and half your bugs vanish.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'A dataset of 500 houses, each with 8 features, is a matrix. How many rows does it have?',
      answer: 500,
      hint: 'Rows are samples.',
      explain: 'Shape (500, 8): 500 rows, one per house, and 8 columns, one per feature.',
    },
    {
      kind: 'info',
      title: 'Tensors: more axes',
      body:
        'A colour image is height × width × 3 (red, green, blue). A **batch** of 32 such 28×28 images has shape **(32, 28, 28, 3)**.\n\n' +
        'A tensor is just a matrix with more axes. The total count of numbers is all the sizes multiplied.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'How many numbers are in one 28 × 28 colour image, shape (28, 28, 3)?',
      answer: 2352,
      hint: '$28 \\times 28 \\times 3$.',
      explain: '$28 \\times 28 = 784$, and $784 \\times 3 = 2352$.',
    },
    {
      kind: 'input',
      variant: 'predict',
      prompt: 'What does this print?',
      code: 'import numpy as np\nX = np.zeros((32, 28, 28, 3))\nprint(X.ndim)',
      answer: ['4'],
      hint: '`ndim` is the number of axes.',
      explain: 'The shape has 4 entries, so `X.ndim` is 4: a 4-D tensor.',
    },
  ],
  practice: [
    {
      id: 'ag3l1-p1',
      kind: 'choice',
      prompt: 'A spreadsheet of 1,000 customers with 12 columns each is best stored as a…',
      options: ['Matrix', 'Scalar', 'Vector', '4-D tensor'],
      answer: 0,
      hint: 'Rows and columns: two indices.',
      explain: 'Two indices (row, column) make it a matrix with shape (1000, 12).',
    },
    {
      id: 'ag3l1-p2',
      kind: 'input',
      variant: 'fill',
      prompt: 'A matrix has shape (200, 6). How many numbers does it hold?',
      answer: 1200,
      hint: 'Rows times columns.',
      explain: '$200 \\times 6 = 1200$.',
    },
    {
      id: 'ag3l1-p3',
      kind: 'input',
      variant: 'predict',
      prompt: 'What does this print?',
      code: 'import numpy as np\nw = np.array([0.5, -1.2, 2.0])\nprint(w.shape)',
      answer: ['(3,)', '(3, )', '3,'],
      hint: 'A 1-D array of 3 numbers.',
      explain: 'A vector of length 3 has shape `(3,)`. The comma shows it’s a 1-element tuple.',
    },
    {
      id: 'ag3l1-p4',
      kind: 'choice',
      prompt: 'In $X \\in \\mathbb{R}^{m \\times n}$, what is $n$?',
      options: ['The number of features', 'The number of samples', 'The number of layers', 'The learning rate'],
      answer: 0,
      hint: 'Rows are samples, columns are…',
      explain: '$m$ is samples (rows) and $n$ is features (columns).',
    },
    {
      id: 'ag3l1-p5',
      kind: 'input',
      variant: 'fill',
      prompt: 'A batch of 16 grey images, each 10 × 10, has shape (16, 10, 10). How many numbers is that?',
      answer: 1600,
      hint: '$16 \\times 10 \\times 10$.',
      explain: '$16 \\times 100 = 1600$.',
    },
  ],
  cards: [
    {
      id: 'ag3l1-c1',
      front: 'Scalar, vector, matrix, tensor?',
      back: '0, 1, 2, and 3+ indices. A number; a list (one sample); a table (a dataset); a stack with more axes (a batch of images).',
    },
    {
      id: 'ag3l1-c2',
      front: 'What does shape (m, n) mean for a dataset X?',
      back: 'm rows (samples) and n columns (features).',
    },
  ],
};
