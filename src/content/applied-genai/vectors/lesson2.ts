import type { Lesson } from '../../../types';

export const lesson2: Lesson = {
  id: 'ag3l2',
  title: 'The dot product is a neuron',
  summary: 'Multiply matching entries and add them up. That one operation is the heart of every neuron.',
  skills: { 'deep-learning': 3, statistics: 1 },
  steps: [
    {
      kind: 'info',
      title: 'Multiply and add',
      body:
        'The **dot product** of two vectors of the same length: multiply matching entries, then add.\n\n' +
        '$w \\cdot x = w_1 x_1 + w_2 x_2 + \\dots + w_n x_n = \\sum_i w_i x_i$\n\n' +
        'The answer is a single number (a scalar).',
    },
    {
      kind: 'info',
      title: 'Worked example',
      body:
        '$w = [0.5, -1.2, 2.0]$ and $x = [3.0, 1.0, 0.5]$\n\n' +
        '$w \\cdot x = (0.5)(3.0) + (-1.2)(1.0) + (2.0)(0.5)$\n\n' +
        '$= 1.5 - 1.2 + 1.0 = 1.3$',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'What is $[2, 3] \\cdot [4, 5]$?',
      answer: 23,
      hint: '$2 \\times 4 + 3 \\times 5$.',
      explain: '$8 + 15 = 23$.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'What is $[1, -2, 3] \\cdot [4, 0, -1]$?',
      answer: 1,
      hint: '$(1)(4) + (-2)(0) + (3)(-1)$.',
      explain: '$4 + 0 - 3 = 1$.',
    },
    {
      kind: 'info',
      title: 'Why it matters so much',
      body:
        'A neuron computes $z = w \\cdot x + b$: a dot product plus one number.\n\n' +
        'Each weight says **how much its feature counts**. The sum pools all that weighted evidence into one score.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'A neuron has $w = [0.5, -1.2, 2.0]$ and $b = 0.2$. For $x = [3.0, 1.0, 0.5]$, what is $z = w \\cdot x + b$?',
      answer: 1.5,
      tolerance: 0.001,
      hint: 'You already know $w \\cdot x = 1.3$ from the example.',
      explain: '$1.3 + 0.2 = 1.5$.',
    },
    {
      kind: 'info',
      title: 'Two more operations',
      body:
        '- **Adding** vectors works entry by entry: $[1, 2] + [3, 4] = [4, 6]$.\n' +
        '- **Scaling** multiplies every entry: $3 \\times [1, 2] = [3, 6]$.',
    },
    {
      kind: 'choice',
      prompt: 'What is $2 \\times [1, -3] + [0, 5]$?',
      options: ['$[2, -1]$', '$[2, 2]$', '$[1, 2]$', '$[2, -6]$'],
      answer: 0,
      hint: 'Scale first: $[2, -6]$. Then add entry by entry.',
      explain: '$[2, -6] + [0, 5] = [2, -1]$.',
    },
    {
      kind: 'info',
      title: 'The geometric picture',
      body:
        '$w \\cdot x = |w|\\,|x| \\cos\\theta$, where $\\theta$ is the angle between them.\n\n' +
        '- **Large and positive** when they point the same way.\n' +
        '- **Zero** when they’re at right angles.\n' +
        '- **Negative** when they point in opposite directions.\n\n' +
        'So a neuron is asking: **how much does this input look like the pattern I’m looking for?**',
    },
    {
      kind: 'choice',
      prompt: '$[1, 0] \\cdot [0, 1] = 0$. What does that say about the two vectors?',
      options: ['They are at right angles', 'They point the same way', 'They point opposite ways', 'They are equal'],
      answer: 0,
      hint: 'A dot product of zero means $\\cos\\theta = 0$.',
      explain: '$\\cos\\theta = 0$ means $\\theta = 90°$: one points along x, the other along y.',
    },
  ],
  practice: [
    {
      id: 'ag3l2-p1',
      kind: 'input',
      variant: 'fill',
      prompt: 'What is $[1, 2, 3] \\cdot [4, 5, 6]$?',
      answer: 32,
      hint: '$4 + 10 + 18$.',
      explain: '$1 \\times 4 + 2 \\times 5 + 3 \\times 6 = 4 + 10 + 18 = 32$.',
    },
    {
      id: 'ag3l2-p2',
      kind: 'input',
      variant: 'fill',
      prompt: 'A neuron has $w = [2, -1]$ and $b = 1$. What is $z$ for $x = [3, 4]$?',
      answer: 3,
      hint: '$z = w \\cdot x + b = (2)(3) + (-1)(4) + 1$.',
      explain: '$6 - 4 + 1 = 3$.',
    },
    {
      id: 'ag3l2-p3',
      kind: 'choice',
      prompt: '$[3, 1] \\cdot [-3, -1]$ is negative. What does that tell you?',
      options: ['The vectors point in opposite directions', 'They point the same way', 'They are at right angles', 'One of them is zero'],
      answer: 0,
      hint: 'Negative means $\\cos\\theta < 0$.',
      explain: '$-9 - 1 = -10$. A negative dot product means the vectors point broadly opposite ways (here exactly opposite).',
    },
    {
      id: 'ag3l2-p4',
      kind: 'choice',
      prompt: 'What is $[1, 2] + [3, 4]$?',
      options: ['$[4, 6]$', '$11$', '$[3, 8]$', '$[1, 2, 3, 4]$'],
      answer: 0,
      hint: 'Add entry by entry.',
      explain: '$[1 + 3, 2 + 4] = [4, 6]$. (11 would be the dot product.)',
    },
    {
      id: 'ag3l2-p5',
      kind: 'choice',
      prompt: 'What does the dot product of two vectors give you?',
      options: ['A single number', 'A vector of the same length', 'A matrix', 'A vector twice as long'],
      answer: 0,
      hint: 'Multiply pairs, then add them all up.',
      explain: 'Everything gets summed into one scalar.',
    },
  ],
  cards: [
    {
      id: 'ag3l2-c1',
      front: 'Dot product of w and x?',
      back: '$w \\cdot x = \\sum_i w_i x_i$: multiply matching entries and add. The result is one number.',
    },
    {
      id: 'ag3l2-c2',
      front: 'What does a single neuron compute?',
      back: '$z = w \\cdot x + b$: a dot product (weighted evidence, summed) plus a bias.',
    },
    {
      id: 'ag3l2-c3',
      front: 'Sign of the dot product, geometrically?',
      back: 'Positive: same direction. Zero: at right angles. Negative: opposite directions. ($w \\cdot x = |w||x|\\cos\\theta$)',
    },
  ],
};
