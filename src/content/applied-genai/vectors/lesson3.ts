import type { Lesson } from '../../../types';
import { shapeAnswers } from './lesson1';

export const lesson3: Lesson = {
  id: 'ag3l3',
  title: 'Matrix multiplication by hand',
  summary: 'Row times column, every entry worked out, and why the order matters.',
  skills: { 'deep-learning': 3, python: 1 },
  steps: [
    {
      kind: 'info',
      title: 'The shape rule',
      body:
        '$(m \\times n) \\cdot (n \\times p) = (m \\times p)$\n\n' +
        'The **inner** sizes must match, and they disappear. If they don’t match, the product doesn’t exist.\n\n' +
        'Your GPU spends almost all its time doing exactly this.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'A is (2 × 3) and B is (3 × 4). What shape is AB?',
      answer: shapeAnswers(2, 4),
      hint: 'The inner 3s cancel. Keep the outer sizes.',
      explain: '$(2 \\times 3)(3 \\times 4) = (2 \\times 4)$.',
    },
    {
      kind: 'choice',
      prompt: 'A is (2 × 3) and B is (2 × 3). Can you compute AB?',
      options: ['No: the inner sizes 3 and 2 don’t match', 'Yes, it gives (2 × 3)', 'Yes, it gives (2 × 2)', 'Yes, it gives (3 × 3)'],
      answer: 0,
      hint: 'Compare A’s columns with B’s rows.',
      explain: 'A has 3 columns but B has 2 rows. They must be equal, so AB doesn’t exist. (A times B’s transpose would work.)',
    },
    {
      kind: 'info',
      title: 'Each entry is a dot product',
      body:
        'Entry $(i, j)$ of $AB$ is **row $i$ of A** dotted with **column $j$ of B**.\n\n' +
        '$A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\end{bmatrix}$ and $B = \\begin{bmatrix} 7 & 8 \\\\ 9 & 10 \\\\ 11 & 12 \\end{bmatrix}$\n\n' +
        'A is 2 × 3 and B is 3 × 2, so AB is 2 × 2.\n\n' +
        '$AB_{11}$ = row 1 of A · column 1 of B $= (1)(7) + (2)(9) + (3)(11) = 7 + 18 + 33 = 58$',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'Now $AB_{12}$: row 1 of A, $[1, 2, 3]$, dotted with column 2 of B, $[8, 10, 12]$.',
      answer: 64,
      hint: '$(1)(8) + (2)(10) + (3)(12)$.',
      explain: '$8 + 20 + 36 = 64$.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: '$AB_{21}$: row 2 of A, $[4, 5, 6]$, dotted with column 1 of B, $[7, 9, 11]$.',
      answer: 139,
      hint: '$(4)(7) + (5)(9) + (6)(11)$.',
      explain: '$28 + 45 + 66 = 139$.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'And the last one, $AB_{22}$: $[4, 5, 6] \\cdot [8, 10, 12]$.',
      answer: 154,
      hint: '$(4)(8) + (5)(10) + (6)(12)$.',
      explain: '$32 + 50 + 72 = 154$. So $AB = \\begin{bmatrix} 58 & 64 \\\\ 139 & 154 \\end{bmatrix}$.',
    },
    {
      kind: 'info',
      title: 'Order matters',
      body:
        '$AB \\neq BA$ in general. Here BA would even be a different size: $(3 \\times 2)(2 \\times 3) = 3 \\times 3$.\n\n' +
        'In NumPy, matrix multiplication is `A @ B`. Writing `A * B` multiplies **entry by entry** instead, which is a different thing.',
    },
    {
      kind: 'choice',
      prompt: 'For the A (2 × 3) and B (3 × 2) above, what shape is BA?',
      options: ['3 × 3', '2 × 2', '2 × 3', 'It doesn’t exist'],
      answer: 0,
      hint: '$(3 \\times 2)(2 \\times 3)$: keep the outer sizes.',
      explain: 'The inner 2s cancel, leaving 3 × 3. A completely different result from AB (2 × 2).',
    },
  ],
  practice: [
    {
      id: 'ag3l3-p1',
      kind: 'input',
      variant: 'fill',
      prompt:
        '$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 5 & 6 \\\\ 7 & 8 \\end{bmatrix}$: what is the top-left entry?',
      answer: 19,
      hint: 'Row 1 $[1, 2]$ dotted with column 1 $[5, 7]$.',
      explain: '$(1)(5) + (2)(7) = 5 + 14 = 19$.',
    },
    {
      id: 'ag3l3-p2',
      kind: 'input',
      variant: 'fill',
      prompt:
        '$\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix} \\begin{bmatrix} 5 & 6 \\\\ 7 & 8 \\end{bmatrix}$: what is the bottom-left entry (row 2, column 1)?',
      answer: 43,
      hint: 'Row 2 $[3, 4]$ dotted with column 1 $[5, 7]$.',
      explain: '$(3)(5) + (4)(7) = 15 + 28 = 43$.',
    },
    {
      id: 'ag3l3-p3',
      kind: 'input',
      variant: 'fill',
      prompt: 'A is (5 × 3) and B is (3 × 1). What shape is AB?',
      answer: shapeAnswers(5, 1),
      hint: 'Inner 3s cancel.',
      explain: '$(5 \\times 3)(3 \\times 1) = (5 \\times 1)$: one number per row of A.',
    },
    {
      id: 'ag3l3-p4',
      kind: 'choice',
      prompt: 'In NumPy, which line does true matrix multiplication?',
      options: ['`A @ B`', '`A * B`', '`A + B`', '`A ** B`'],
      answer: 0,
      hint: 'One operator is element-wise.',
      explain: '`@` is matrix multiplication. `*` multiplies matching entries only.',
    },
    {
      id: 'ag3l3-p5',
      kind: 'input',
      variant: 'fill',
      prompt: 'Computing one entry of a (2 × 3)(3 × 2) product takes 3 multiplications. How many multiplications for the whole 2 × 2 result?',
      answer: 12,
      hint: '4 entries, 3 multiplications each.',
      explain: '$4 \\times 3 = 12$. In general, $m \\times n \\times p$ multiplications.',
    },
  ],
  cards: [
    {
      id: 'ag3l3-c1',
      front: 'Shape rule for matrix multiplication?',
      back: '$(m \\times n)(n \\times p) = (m \\times p)$. The inner sizes must match and disappear.',
    },
    {
      id: 'ag3l3-c2',
      front: 'Entry (i, j) of AB?',
      back: 'Row i of A dotted with column j of B.',
    },
    {
      id: 'ag3l3-c3',
      front: 'A @ B vs A * B in NumPy?',
      back: '`@` is matrix multiplication. `*` multiplies entry by entry. And AB ≠ BA in general.',
    },
  ],
};
