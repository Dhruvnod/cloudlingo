import type { Lesson } from '../../../types';
import { DELIVERIES } from '../../data';

const VALLEY = { kind: 'loss-curve' as const, points: DELIVERIES, b: 10, wRange: [0, 8] as [number, number] };

export const lesson4: Lesson = {
  id: 'u1l4',
  title: 'Which way is downhill?',
  summary: 'See the gradient as “the direction to improve”.',
  skills: { 'deep-learning': 8, 'classical-ml': 3 },
  steps: [
    {
      kind: 'info',
      title: 'The loss valley',
      body:
        'Keep $b = 10$ and try every possible $w$ on the delivery data. Plot the loss for each one and you get a **valley**.\n\n' +
        'The best $w$ sits at the very bottom.',
      figure: VALLEY,
    },
    {
      kind: 'choice',
      prompt: 'The dot is the current $w$. To lower the loss, which way should $w$ move?',
      figure: { ...VALLEY, marker: 1.5 },
      options: ['Increase $w$ (move right)', 'Decrease $w$ (move left)', 'Stay where it is', 'Either way works'],
      answer: 0,
      hint: 'Which direction goes downhill from the dot?',
      explain: 'The valley floor is to the right, so $w$ should increase.',
    },
    {
      kind: 'info',
      title: 'The gradient',
      body:
        'The **slope of the loss curve** at your current point tells you which way is uphill. This slope is called the **gradient**.\n\n' +
        'To reduce the loss, step the **opposite way** to the gradient.',
      figure: { ...VALLEY, marker: 1.5, tangent: true },
    },
    {
      kind: 'choice',
      prompt: 'At the dot, the gradient is **negative**: the curve slopes down to the right. What should you do?',
      figure: { ...VALLEY, marker: 1.5, tangent: true },
      options: ['Increase $w$', 'Decrease $w$', 'Increase the loss', 'Nothing'],
      answer: 0,
      hint: 'Step the opposite way to the gradient.',
      explain: 'The opposite of negative is positive, so increase $w$.',
    },
    {
      kind: 'choice',
      prompt: 'Here the gradient is **positive**. What should you do?',
      figure: { ...VALLEY, marker: 6, tangent: true },
      options: ['Decrease $w$', 'Increase $w$', 'Double $w$', 'Nothing'],
      answer: 0,
      hint: 'A positive gradient means uphill is to the right.',
      explain: 'Uphill is to the right, so step left: decrease $w$.',
    },
    {
      kind: 'choice',
      prompt: 'What is the gradient at the very bottom of the valley?',
      options: ['Zero, because the curve is flat there', 'Very large', 'Negative', 'It can’t be measured'],
      answer: 0,
      hint: 'What is the slope of a flat floor?',
      explain: 'At the bottom the curve is flat, so the gradient is 0. That’s how training knows it has (nearly) arrived.',
    },
    {
      kind: 'choice',
      prompt: 'One point has a gradient of −30, another has −2. Which is closer to the bottom?',
      options: ['The one with −2', 'The one with −30', 'They’re equally close', 'Neither is near the bottom'],
      answer: 0,
      hint: 'Near the bottom, the curve flattens out.',
      explain: 'A small gradient means a gentle slope, which happens near the bottom. A big one means you’re still on a steep wall.',
    },
    {
      kind: 'info',
      title: 'More parameters, same idea',
      body:
        'With two parameters ($w$ and $b$), the loss is a bowl instead of a valley, and the gradient tells you how to move both at once.\n\n' +
        'A large language model has billions of parameters. Its “bowl” has billions of dimensions, but the idea is exactly the same.',
    },
    {
      kind: 'order',
      prompt: 'Put the steps of “walking downhill” in order.',
      items: [
        'Measure the loss at the current $w$ and $b$',
        'Work out the gradient (which way is uphill)',
        'Move $w$ and $b$ a little the opposite way',
        'Repeat until the loss stops dropping',
      ],
      hint: 'You need to know where you are before you can tell which way is uphill.',
      explain: 'Measure, find uphill, step the other way, repeat. That’s **gradient descent**, and next lesson you’ll run it yourself.',
    },
  ],
  practice: [
    {
      id: 'u1l4-p1',
      kind: 'choice',
      prompt: 'The gradient at the current $w$ is $+12$. To lower the loss, what should you do?',
      options: ['Decrease $w$', 'Increase $w$', 'Keep $w$ the same', 'Set $w$ to 12'],
      answer: 0,
      hint: 'Step the opposite way to the gradient.',
      explain: 'A positive gradient means uphill is to the right, so step left: decrease $w$.',
    },
    {
      id: 'u1l4-p2',
      kind: 'choice',
      prompt: 'The dot is the current $w$. Which way should $w$ move?',
      figure: { ...VALLEY, marker: 7 },
      options: ['Decrease $w$ (move left)', 'Increase $w$ (move right)', 'Stay where it is', 'Either way works'],
      answer: 0,
      hint: 'Which direction goes downhill from the dot?',
      explain: 'The valley floor is to the left, so $w$ should decrease.',
    },
    {
      id: 'u1l4-p3',
      kind: 'choice',
      prompt: 'What does the gradient tell you?',
      options: [
        'Which way is uphill, and how steep it is',
        'The lowest loss that can be reached',
        'The best value of $w$ directly',
        'How many steps training will take',
      ],
      answer: 0,
      hint: 'It’s the slope of the loss curve at one point.',
      explain: 'The gradient is a local slope: its sign says which way is uphill and its size says how steep.',
    },
    {
      id: 'u1l4-p4',
      kind: 'choice',
      prompt: 'Training reaches a point where the gradient is 0 for every parameter. What does that suggest?',
      options: [
        'It’s at a flat point, most likely the bottom',
        'The learning rate is too high',
        'The loss is getting worse',
        'The data has a mistake in it',
      ],
      answer: 0,
      hint: 'Where is the loss curve flat?',
      explain: 'A zero gradient means the ground is flat, which usually means you’ve reached a minimum.',
    },
    {
      id: 'u1l4-p5',
      kind: 'choice',
      prompt: 'With two parameters, $w$ and $b$, what shape does the loss make?',
      options: ['A bowl', 'A straight line', 'A single point', 'A flat sheet'],
      answer: 0,
      hint: 'One parameter gives a valley. Add a second direction.',
      explain: 'A valley in two directions is a bowl. The best $w$ and $b$ sit at its lowest point.',
    },
  ],
  cards: [
    {
      id: 'u1l4-c1',
      front: 'What is a gradient, in one sentence?',
      back: 'The slope of the loss with respect to each parameter. It points uphill, so training steps the opposite way to reduce the loss.',
    },
    {
      id: 'u1l4-c2',
      front: 'What does a gradient of zero tell you?',
      back: 'You’re at a flat point, usually the bottom of the valley (a minimum), where small changes no longer reduce the loss.',
    },
  ],
};
