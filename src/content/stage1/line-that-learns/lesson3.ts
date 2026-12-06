import type { Lesson } from '../../../types';
import { DELIVERIES, DELIVERY_AXES } from '../../data';

export const lesson3: Lesson = {
  id: 'u1l3',
  title: 'How wrong are we?',
  summary: 'Measure the error and see why we square it.',
  skills: { 'classical-ml': 5, statistics: 10 },
  steps: [
    {
      kind: 'info',
      title: 'Measuring mistakes',
      body:
        'To get better, a model needs to know how wrong it is.\n\n' +
        'For one delivery, the **error** is the prediction minus the actual time: $\\hat{y} - y$. The hat on $\\hat{y}$ means “predicted”.\n\n' +
        'The red lines below show each error.',
      figure: { kind: 'scatter', points: DELIVERIES, line: { w: 2.5, b: 20 }, residuals: true, ...DELIVERY_AXES },
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'The model predicts 30 minutes. The delivery actually took 34. What is the error (prediction − actual)?',
      answer: -4,
      hint: 'Prediction minus actual: $30 - 34$.',
      explain: '$30 - 34 = -4$. Negative means the model guessed too low.',
    },
    {
      kind: 'choice',
      prompt: 'Why not just add up all the errors?',
      options: [
        'Positive and negative errors cancel out, so a bad line can score 0',
        'Adding is too slow for computers',
        'Errors are always positive anyway',
        'You can only add whole numbers',
      ],
      answer: 0,
      hint: 'Try errors of +10 and −10. What is their sum?',
      explain: '$+10$ and $-10$ add up to 0, even though both guesses were badly off.',
    },
    {
      kind: 'info',
      title: 'Square, then average',
      body:
        'So we **square** each error. Now every error is positive, and big mistakes count extra. Then we take the **average**.\n\n' +
        'This is the **mean squared error**, or **MSE**:',
      tex: '\\text{MSE} = \\frac{1}{n}\\sum_{i=1}^{n} (\\hat{y}_i - y_i)^2',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'Three errors: $2$, $-2$ and $4$. What is the MSE?',
      answer: 8,
      hint: 'Square each one (4, 4, 16), then average them.',
      explain: '$(4 + 4 + 16) \\div 3 = 8$.',
    },
    {
      kind: 'choice',
      prompt: 'An error of 10 versus an error of 1. After squaring, how many times more does the 10 count?',
      options: ['100 times', '10 times', '2 times', 'The same'],
      answer: 0,
      hint: 'Compare $10^2$ with $1^2$.',
      explain: '$10^2 = 100$ and $1^2 = 1$, so the big mistake counts 100 times more. MSE really dislikes big misses.',
    },
    {
      kind: 'line-fit',
      mode: 'fit',
      prompt: 'Now you can see the MSE. Move the line until it is **below 1.5**.',
      points: DELIVERIES,
      maxLoss: 1.5,
      showLoss: true,
      showResiduals: true,
      start: { w: 2, b: 20 },
      wRange: [0, 8, 0.1],
      bRange: [0, 30, 0.5],
      ...DELIVERY_AXES,
      hint: 'Make the red lines as short as you can. Start near $w = 4$, $b = 10$ and fine-tune.',
      explain: 'The best possible line here has an MSE of about 0.86. You just did by hand what training does automatically.',
    },
    {
      kind: 'info',
      title: 'This number has a name',
      body:
        'A number that measures how wrong a model is, is called a **loss**. MSE is one kind of loss.\n\n' +
        '**Training a model means finding the parameters with the lowest loss.** That’s the core of machine learning.',
    },
    {
      kind: 'choice',
      prompt: 'What is a downside of MSE?',
      options: [
        'One huge outlier can dominate the loss',
        'It can be negative',
        'It ignores big errors',
        'It only works for straight lines',
      ],
      answer: 0,
      hint: 'Think about what squaring does to one very big error.',
      explain:
        'Because errors are squared, one wild data point, like a delivery stuck in a traffic jam, can outweigh everything else. Mean absolute error (MAE) is less sensitive to this.',
    },
  ],
  practice: [
    {
      id: 'u1l3-p1',
      kind: 'input',
      variant: 'fill',
      prompt: 'The model predicts 42 minutes. The delivery actually took 36. What is the error (prediction − actual)?',
      answer: 6,
      hint: '$42 - 36$',
      explain: '$42 - 36 = 6$. Positive means the model guessed too high.',
    },
    {
      id: 'u1l3-p2',
      kind: 'input',
      variant: 'fill',
      prompt: 'Two errors: $1$ and $-3$. What is the MSE?',
      answer: 5,
      hint: 'Square each one (1 and 9), then average them.',
      explain: '$(1 + 9) \\div 2 = 5$.',
    },
    {
      id: 'u1l3-p3',
      kind: 'choice',
      prompt: 'On the same data, model A has an MSE of 4 and model B has an MSE of 25. Which fits better?',
      options: ['Model A', 'Model B', 'They fit equally well', 'MSE can’t compare models'],
      answer: 0,
      hint: 'MSE measures how wrong a model is.',
      explain: 'Lower loss means smaller errors, so model A fits better.',
    },
    {
      id: 'u1l3-p4',
      kind: 'choice',
      prompt: 'A model predicts every point exactly right. What is its MSE?',
      options: ['0', '1', 'Negative', 'It can’t be worked out'],
      answer: 0,
      hint: 'Every error is 0. What is $0^2$?',
      explain: 'Every error is 0, so every squared error is 0, and so is their average.',
    },
    {
      id: 'u1l3-p5',
      kind: 'choice',
      prompt: 'Which loss is thrown off less by one huge outlier?',
      options: ['Mean absolute error (MAE)', 'Mean squared error (MSE)', 'Both equally', 'Neither works with outliers'],
      answer: 0,
      hint: 'Which one squares the errors?',
      explain: 'MSE squares the errors, so one huge miss dominates. MAE just takes their size, so it’s more robust.',
    },
  ],
  cards: [
    {
      id: 'u1l3-c1',
      front: 'What is a loss function?',
      back: 'A single number that measures how wrong a model’s predictions are. Training adjusts the parameters to make it as small as possible.',
    },
    {
      id: 'u1l3-c2',
      front: 'Why does MSE square the errors, and what is the catch?',
      back: 'Squaring stops positive and negative errors cancelling out, and punishes big mistakes more. The catch: outliers can dominate. MAE (mean absolute error) is more robust to them.',
    },
  ],
};
