import type { Lesson } from '../../../types';
import { DELIVERIES, DELIVERY_AXES } from '../../data';

const DESCENT = {
  points: DELIVERIES,
  start: { w: 0, b: 0 },
  wRange: [0, 8, 0.1] as [number, number, number],
  bRange: [0, 30, 0.5] as [number, number, number],
  showLoss: true,
  ...DELIVERY_AXES,
};

export const lesson5: Lesson = {
  id: 'u1l5',
  title: 'Gradient descent',
  summary: 'Take steps by hand, then pick a learning rate.',
  skills: { 'deep-learning': 8, 'classical-ml': 5, communication: 3 },
  steps: [
    {
      kind: 'info',
      title: 'One rule, repeated',
      body:
        'Gradient descent repeats one simple update for every parameter: take its gradient, multiply by a small number, and subtract.\n\n' +
        'That small number, $\\eta$ (“eta”), is the **learning rate**. It sets how big each step is.',
      tex: 'w \\leftarrow w - \\eta \\cdot \\frac{\\partial L}{\\partial w} \\qquad b \\leftarrow b - \\eta \\cdot \\frac{\\partial L}{\\partial b}',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: '$w = 2$, the gradient is $10$, and the learning rate is $0.1$. What is the new $w$?',
      answer: 1,
      hint: 'new $w = 2 - 0.1 \\times 10$',
      explain: '$2 - 0.1 \\times 10 = 1$. A positive gradient pushed $w$ down.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: '$w = 1$, the gradient is $-4$, and the learning rate is $0.5$. What is the new $w$?',
      answer: 3,
      hint: 'Subtracting a negative adds it: $1 - 0.5 \\times (-4)$',
      explain: '$1 - 0.5 \\times (-4) = 1 + 2 = 3$. A negative gradient pushed $w$ up.',
    },
    {
      kind: 'line-fit',
      mode: 'descend',
      prompt:
        'Press **Step** to run gradient descent on the delivery data. Watch the loss fall, then use **×100** to finish. Get the loss **below 2**.',
      learningRates: [0.02],
      maxLoss: 2,
      solution: { lr: 0.02, steps: 200 },
      ...DESCENT,
      hint: 'Keep pressing ×100. The first steps are big, the last ones are slow fine-tuning.',
      explain: 'The loss dropped hugely on the first step, then crept down slowly. Real training curves look just like this.',
    },
    {
      kind: 'line-fit',
      mode: 'descend',
      prompt:
        'Now **you** choose the learning rate. Get the loss **below 20** in **10 steps or fewer**. Try all three to see what happens.',
      learningRates: [0.001, 0.01, 0.04],
      maxLoss: 20,
      maxSteps: 10,
      solution: { lr: 0.01, steps: 10 },
      ...DESCENT,
      hint: 'One is too timid and one is too wild. Changing the learning rate starts again from scratch.',
      explain: '0.001 crawls, 0.04 overshoots so the loss climbs, and 0.01 gets there. Choosing it well is a real part of the job.',
    },
    {
      kind: 'choice',
      prompt: 'What happened with a learning rate of 0.04?',
      options: [
        'The steps overshot the valley and the loss went up',
        'It was too slow',
        'It found the perfect line instantly',
        'Nothing changed',
      ],
      answer: 0,
      hint: 'Look at what the loss did after each step.',
      explain:
        'Each step jumped past the bottom to a higher point on the other side, so the loss grew and grew. This is called **diverging**.',
    },
    {
      kind: 'choice',
      prompt: 'And with 0.001?',
      options: [
        'It went the right way, but far too slowly',
        'It exploded',
        'It went the wrong way',
        'It reached the bottom in one step',
      ],
      answer: 0,
      hint: 'Was the loss still dropping after 10 steps?',
      explain: 'Tiny steps are safe but slow. Training would take far longer than it needs to.',
    },
    {
      kind: 'info',
      title: 'Parameters vs hyperparameters',
      body:
        'The model learns $w$ and $b$ by itself. But **you** choose the learning rate and the number of steps before training starts.\n\n' +
        'Settings you choose are called **hyperparameters**. Tuning them is a normal part of an ML engineer’s job.',
    },
    {
      kind: 'choice',
      prompt: 'Which of these is a hyperparameter?',
      options: ['The learning rate', 'The weight $w$', 'The bias $b$', 'The loss'],
      answer: 0,
      hint: 'Which one do you set yourself, before training?',
      explain: 'You set the learning rate. $w$ and $b$ are learned, and the loss is measured.',
    },
    {
      kind: 'order',
      prompt: 'Put one step of gradient descent in order.',
      items: [
        'Predict $\\hat{y}$ for every point with the current $w$ and $b$',
        'Compute the loss',
        'Compute the gradients',
        'Update $w$ and $b$',
      ],
      hint: 'You can’t measure the loss until you’ve made predictions.',
      explain: 'Predict, measure, find the gradient, update. Repeat that loop thousands of times and you’ve trained a model.',
    },
  ],
  practice: [
    {
      id: 'u1l5-p1',
      kind: 'input',
      variant: 'fill',
      prompt: '$w = 5$, the gradient is $20$, and the learning rate is $0.1$. What is the new $w$?',
      answer: 3,
      hint: 'new $w = 5 - 0.1 \\times 20$',
      explain: '$5 - 0.1 \\times 20 = 3$.',
    },
    {
      id: 'u1l5-p2',
      kind: 'input',
      variant: 'fill',
      prompt: '$b = 0$, the gradient is $-6$, and the learning rate is $0.5$. What is the new $b$?',
      answer: 3,
      hint: 'Subtracting a negative adds it: $0 - 0.5 \\times (-6)$',
      explain: '$0 - 0.5 \\times (-6) = 3$. A negative gradient pushed $b$ up.',
    },
    {
      id: 'u1l5-p3',
      kind: 'choice',
      prompt: 'Over four steps the loss goes 50, 80, 140, 300. What is the most likely cause?',
      options: ['The learning rate is too high', 'The learning rate is too low', 'Training is working well', 'There are too few steps'],
      answer: 0,
      hint: 'The loss is growing, not shrinking.',
      explain: 'Steps that are too big overshoot the bottom and land higher each time. That’s diverging.',
    },
    {
      id: 'u1l5-p4',
      kind: 'choice',
      prompt: 'Over four steps the loss goes 100.0, 99.9, 99.8, 99.7. What is the most likely cause?',
      options: ['The learning rate is too low', 'The learning rate is too high', 'The model has diverged', 'Training has finished'],
      answer: 0,
      hint: 'It’s going the right way. How fast?',
      explain: 'It’s heading downhill, but with tiny steps. A bigger learning rate would get there much sooner.',
    },
    {
      id: 'u1l5-p5',
      kind: 'choice',
      prompt: 'Which of these is **not** a hyperparameter?',
      options: ['The bias $b$', 'The learning rate', 'The number of training steps'],
      answer: 0,
      hint: 'Which one does the model learn by itself?',
      explain: 'The bias is learned during training, so it’s a parameter. You choose the other two.',
    },
  ],
  cards: [
    {
      id: 'u1l5-c1',
      front: 'Explain gradient descent in two sentences, as you would to an interviewer.',
      back: 'Start with some parameters, compute the loss and its gradient, and nudge each parameter a small step opposite to the gradient. Repeat until the loss stops improving.',
    },
    {
      id: 'u1l5-c2',
      front: 'What happens if the learning rate is too high? Too low?',
      back: 'Too high: steps overshoot, and the loss bounces around or explodes (diverges). Too low: training is very slow and can stall.',
    },
    {
      id: 'u1l5-c3',
      front: 'What is the difference between a parameter and a hyperparameter?',
      back: 'Parameters, like $w$ and $b$, are learned from data. Hyperparameters, like the learning rate or number of steps, are chosen by you before training.',
    },
  ],
};
