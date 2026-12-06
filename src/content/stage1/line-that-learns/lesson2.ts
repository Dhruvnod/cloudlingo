import type { Lesson } from '../../../types';
import { DELIVERIES, DELIVERY_AXES } from '../../data';

export const lesson2: Lesson = {
  id: 'u1l2',
  title: 'Weights and biases',
  summary: 'Rename m and c, then predict delivery times.',
  skills: { 'classical-ml': 5, 'deep-learning': 3 },
  steps: [
    {
      kind: 'info',
      title: 'Same line, new names',
      body:
        'Machine learning writes the line as $y = wx + b$.\n\n' +
        '**w** is the **weight** (it used to be $m$). **b** is the **bias** (it used to be $c$).\n\n' +
        'Every neural network, including the ones behind ChatGPT, is built from huge numbers of these weights and biases.',
      tex: 'y = wx + b',
    },
    {
      kind: 'info',
      title: 'A model that predicts delivery time',
      body:
        'A food delivery app wants to predict how long each order will take.\n\n' +
        '**b** is the time before the rider even sets off (cooking and pickup). **w** is the extra minutes for every km.',
      tex: '\\text{time} = w \\times \\text{distance} + b',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'With $w = 4$ minutes per km and $b = 10$ minutes, how long does a 5 km delivery take?',
      answer: 30,
      unit: 'min',
      hint: 'time = $4 \\times 5 + 10$',
      explain: '$4 \\times 5 + 10 = 30$ minutes.',
    },
    {
      kind: 'choice',
      prompt: 'In this model, what does $b = 10$ mean in real life?',
      options: [
        'About 10 minutes pass before the rider sets off',
        'The rider travels at 10 km/h',
        'Every km takes 10 minutes',
        'Every delivery is 10 km long',
      ],
      answer: 0,
      hint: '$b$ is the time when the distance is 0.',
      explain: 'When the distance is 0, time = $b$. That’s the fixed part of every order: cooking and pickup.',
    },
    {
      kind: 'choice',
      prompt: 'Heavy rain makes riders slower on the road. Which number should go up?',
      options: ['$w$', '$b$', 'The distance', 'Neither'],
      answer: 0,
      hint: 'Rain affects the time spent riding each km.',
      explain:
        'Slower riding means more minutes per km, so the weight $w$ goes up. If the kitchen got slower instead, $b$ would go up.',
    },
    {
      kind: 'line-fit',
      mode: 'fit',
      prompt: 'Here are 8 real deliveries. Move the line so it runs close to all the dots.',
      points: DELIVERIES,
      maxLoss: 4,
      start: { w: 1, b: 5 },
      wRange: [0, 8, 0.1],
      bRange: [0, 30, 0.5],
      ...DELIVERY_AXES,
      hint: 'Try $w$ around 4 and $b$ around 10.',
      explain: 'A line near $w = 4$, $b = 10$ fits well. Next lesson, you’ll measure exactly how well.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'Your model is $w = 4$, $b = 10$. A new order is 7.5 km away. What time does it predict?',
      answer: 40,
      unit: 'min',
      hint: '$4 \\times 7.5 + 10$',
      explain: '$4 \\times 7.5 + 10 = 40$ minutes. Using a model on new data like this is called **inference**.',
    },
    {
      kind: 'choice',
      prompt: 'The numbers a model learns from data, like $w$ and $b$, are called…',
      options: ['parameters', 'features', 'labels', 'hyperparameters'],
      answer: 0,
      hint: 'They are the adjustable parts of the model itself.',
      explain: 'They’re the model’s **parameters**. A large language model has billions of them.',
    },
    {
      kind: 'choice',
      prompt:
        'The distance is what the model is given. The actual delivery time is the answer it should predict. What are these called?',
      options: ['Feature and label', 'Label and feature', 'Weight and bias', 'Parameter and loss'],
      answer: 0,
      hint: 'The input is named first.',
      explain: 'The input ($x$, the distance) is a **feature**. The correct answer ($y$, the actual time) is the **label**.',
    },
  ],
  practice: [
    {
      id: 'u1l2-p1',
      kind: 'input',
      variant: 'fill',
      prompt: 'With $w = 3$ minutes per km and $b = 12$ minutes, how long does a 6 km delivery take?',
      answer: 30,
      unit: 'min',
      hint: 'time = $3 \\times 6 + 12$',
      explain: '$3 \\times 6 + 12 = 30$ minutes.',
    },
    {
      id: 'u1l2-p2',
      kind: 'choice',
      prompt: 'The kitchen now takes 5 minutes longer on every order. How does the model change?',
      options: ['$b$ goes up by 5', '$w$ goes up by 5', 'Both go up by 5', 'Neither changes'],
      answer: 0,
      hint: 'Kitchen time happens before the rider sets off, whatever the distance.',
      explain: 'Time that doesn’t depend on distance lives in the bias, so $b$ goes up by 5. $w$ stays the same.',
    },
    {
      id: 'u1l2-p3',
      kind: 'choice',
      prompt: 'A model predicts house prices from their size. What is the size?',
      options: ['A feature', 'A label', 'A parameter', 'A hyperparameter'],
      answer: 0,
      hint: 'Is it the input the model is given, or the answer it should predict?',
      explain: 'The size is an input, so it’s a **feature**. The real price is the **label**.',
    },
    {
      id: 'u1l2-p4',
      kind: 'choice',
      prompt: 'Using a trained model to make a prediction for new data is called…',
      options: ['inference', 'training', 'labelling', 'tuning'],
      answer: 0,
      hint: 'Training is over. Now the model is being used.',
      explain: 'That’s **inference**. Training learns the parameters; inference uses them.',
    },
    {
      id: 'u1l2-p5',
      kind: 'input',
      variant: 'fill',
      prompt: 'The model is $\\text{time} = 5 \\times \\text{distance} + 8$. It predicts 33 minutes. How far away is the order?',
      answer: 5,
      unit: 'km',
      hint: 'Work backwards: take away $b$, then divide by $w$.',
      explain: '$33 - 8 = 25$, and $25 \\div 5 = 5$ km.',
    },
  ],
  cards: [
    {
      id: 'u1l2-c1',
      front: 'What are weights and biases?',
      back: 'The numbers a model learns, also called parameters. In $y = wx + b$, the weight $w$ scales the input and the bias $b$ shifts the output.',
    },
    {
      id: 'u1l2-c2',
      front: 'What is the difference between a feature and a label?',
      back: 'A feature is an input the model sees, like distance. A label is the correct answer it should learn to predict, like the actual delivery time.',
    },
  ],
};
