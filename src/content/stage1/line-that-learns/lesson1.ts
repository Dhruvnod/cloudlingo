import type { Lesson } from '../../../types';

const AXES = { xRange: [-1, 6] as [number, number], yRange: [-2, 12] as [number, number], xLabel: 'x', yLabel: 'y' };
const SLIDERS = { labels: ['m', 'c'] as [string, string], wRange: [-3, 3, 0.5] as [number, number, number], bRange: [-2, 10, 0.5] as [number, number, number] };

export const lesson1: Lesson = {
  id: 'u1l1',
  title: 'Lines and slopes',
  summary: 'Drag m and c and watch the line move.',
  skills: { 'classical-ml': 5 },
  steps: [
    {
      kind: 'info',
      title: 'You already know this equation',
      body:
        'Every straight line can be written as $y = mx + c$.\n\n' +
        '**m** is the **slope**: how much $y$ goes up when $x$ goes up by 1.\n\n' +
        '**c** is the **intercept**: the value of $y$ where the line crosses the y-axis, when $x = 0$.\n\n' +
        'The line below is $y = 2x + 1$. It crosses at 1 and climbs 2 for every step to the right.',
      figure: { kind: 'scatter', line: { w: 2, b: 1 }, ...AXES },
    },
    {
      kind: 'choice',
      prompt: 'In $y = 3x + 5$, what is the slope?',
      options: ['3', '5', '8', '$x$'],
      answer: 0,
      hint: 'The slope is the number multiplied by $x$.',
      explain: 'The slope $m$ is the number in front of $x$, so it’s 3. The 5 is the intercept.',
    },
    {
      kind: 'line-fit',
      mode: 'match',
      prompt: 'Use the sliders to draw the line $y = 2x + 1$.',
      target: { w: 2, b: 1 },
      start: { w: 0.5, b: 4 },
      ...SLIDERS,
      ...AXES,
      hint: 'Set $m$ (the slope) to 2 and $c$ (the intercept) to 1.',
      explain: '$m = 2$ makes the line climb 2 for each step right, and $c = 1$ makes it cross the y-axis at 1.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'For the line $y = 2x + 1$, what is $y$ when $x = 4$?',
      answer: 9,
      hint: 'Replace $x$ with 4: $2 \\times 4 + 1$.',
      explain: '$y = 2 \\times 4 + 1 = 9$.',
    },
    {
      kind: 'choice',
      prompt: 'What happens to the line when you increase $c$?',
      options: [
        'It moves up and keeps the same steepness',
        'It gets steeper',
        'It tilts downward',
        'It gets shorter',
      ],
      answer: 0,
      hint: '$c$ is where the line crosses the y-axis. What happens to that point?',
      explain: 'Changing $c$ slides the whole line up or down. Only $m$ changes how steep it is.',
    },
    {
      kind: 'line-fit',
      mode: 'match',
      prompt: 'Now draw a line that goes **down** as $x$ grows: $y = -x + 8$.',
      target: { w: -1, b: 8 },
      start: { w: 1, b: 2 },
      ...SLIDERS,
      ...AXES,
      hint: '$-x$ means the slope is −1. The line should cross the y-axis at 8.',
      explain: 'A negative slope means $y$ drops as $x$ grows. This line drops by 1 for every step right.',
    },
    {
      kind: 'choice',
      prompt: 'Which equation matches this line?',
      figure: { kind: 'scatter', line: { w: 0.5, b: 2 }, ...AXES },
      options: ['$y = 0.5x + 2$', '$y = 2x + 0.5$', '$y = 2x + 2$', '$y = -0.5x + 2$'],
      answer: 0,
      hint: 'Where does it cross the y-axis? How much does it climb when $x$ goes from 0 to 2?',
      explain: 'It crosses at 2, so $c = 2$. It climbs 1 for every 2 steps right, so $m = 0.5$.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'A line passes through $(0, 3)$ and $(2, 7)$. What is its slope?',
      answer: 2,
      hint: 'Slope = rise ÷ run. How much does $y$ change, and how much does $x$ change?',
      explain: 'The rise is $7 - 3 = 4$ and the run is $2 - 0 = 2$, so the slope is $4 \\div 2 = 2$.',
    },
    {
      kind: 'info',
      title: 'Why this matters',
      body:
        'At its heart, a machine learning model is a rule like this one, with numbers it can adjust.\n\n' +
        'Next lesson, $m$ and $c$ get their machine learning names, and you’ll use them to predict something real.',
    },
  ],
  practice: [
    {
      id: 'u1l1-p1',
      kind: 'choice',
      prompt: 'Where does the line $y = -2x + 7$ cross the y-axis?',
      options: ['7', '−2', '2', '−7'],
      answer: 0,
      hint: 'The line crosses the y-axis where $x = 0$.',
      explain: 'At $x = 0$, $y = -2 \\times 0 + 7 = 7$. The intercept $c$ is 7.',
    },
    {
      id: 'u1l1-p2',
      kind: 'input',
      variant: 'fill',
      prompt: 'For the line $y = 3x - 2$, what is $y$ when $x = 5$?',
      answer: 13,
      hint: 'Replace $x$ with 5: $3 \\times 5 - 2$.',
      explain: '$3 \\times 5 - 2 = 13$.',
    },
    {
      id: 'u1l1-p3',
      kind: 'input',
      variant: 'fill',
      prompt: 'A line passes through $(1, 4)$ and $(3, 10)$. What is its slope?',
      answer: 3,
      hint: 'Rise ÷ run: $(10 - 4) \\div (3 - 1)$.',
      explain: 'The rise is 6 and the run is 2, so the slope is $6 \\div 2 = 3$.',
    },
    {
      id: 'u1l1-p4',
      kind: 'choice',
      prompt: 'Which equation matches this line?',
      figure: { kind: 'scatter', line: { w: -1, b: 6 }, ...AXES },
      options: ['$y = -x + 6$', '$y = x + 6$', '$y = -6x + 1$', '$y = 6x - 1$'],
      answer: 0,
      hint: 'Where does it cross the y-axis? Does it go up or down as $x$ grows?',
      explain: 'It crosses at 6, so $c = 6$. It drops 1 for every step right, so $m = -1$.',
    },
    {
      id: 'u1l1-p5',
      kind: 'choice',
      prompt: 'What does a line with a slope of 0 look like?',
      options: ['Flat (horizontal)', 'Vertical', 'Rising steeply', 'Falling steeply'],
      answer: 0,
      hint: 'A slope of 0 means $y$ changes by 0 when $x$ goes up by 1.',
      explain: 'If $y$ never changes, the line is flat: $y = c$ for every $x$.',
    },
  ],
  cards: [
    {
      id: 'u1l1-c1',
      front: 'In $y = mx + c$, what do $m$ and $c$ mean?',
      back: '$m$ is the slope: how much $y$ changes when $x$ goes up by 1. $c$ is the intercept: the value of $y$ when $x = 0$.',
    },
    {
      id: 'u1l1-c2',
      front: 'How do you find the slope of a line through two points?',
      back: 'Slope = rise ÷ run = $(y_2 - y_1) \\div (x_2 - x_1)$.',
    },
  ],
};
