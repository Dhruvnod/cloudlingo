import type { Lesson } from '../../../types';

export const lesson7: Lesson = {
  id: 'u1l7',
  title: 'Many inputs',
  summary: 'One weight per input, then vectors and a layer.',
  skills: { 'classical-ml': 5, 'deep-learning': 4 },
  steps: [
    {
      kind: 'info',
      title: 'Real problems have many inputs',
      body: 'Delivery time depends on distance, but also on traffic, weather and more. Each input gets its own weight:',
      tex: 'y = w_1x_1 + w_2x_2 + w_3x_3 + b',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt:
        '$\\text{time} = 4 \\times \\text{distance} + 2 \\times \\text{traffic} + 10$. The distance is 5 km and the traffic level is 3. What is the predicted time?',
      answer: 36,
      unit: 'min',
      hint: '$4 \\times 5 + 2 \\times 3 + 10$',
      explain: '$20 + 6 + 10 = 36$ minutes.',
    },
    {
      kind: 'choice',
      prompt: 'One input’s weight is $0$. What does that mean?',
      options: [
        'That input has no effect on the prediction',
        'That input is the most important',
        'The model is broken',
        'The prediction is always 0',
      ],
      answer: 0,
      hint: 'What is anything multiplied by 0?',
      explain: 'Weight × input is 0, whatever the input is. The model has learned to ignore it.',
    },
    {
      kind: 'choice',
      prompt: 'The weight for “riders nearby” is $-3$. What does that mean?',
      options: [
        'More riders nearby means a shorter predicted time',
        'More riders nearby means a longer predicted time',
        'Riders nearby are ignored',
        'There are 3 riders nearby',
      ],
      answer: 0,
      hint: 'A negative weight makes the prediction go down as the input goes up.',
      explain: 'Each extra rider nearby takes 3 minutes off the prediction.',
    },
    {
      kind: 'info',
      title: 'Vectors and the dot product',
      body:
        'Writing out every weight gets long, so we stack them into lists called **vectors**: $\\mathbf{w} = [w_1, w_2, w_3]$ and $\\mathbf{x} = [x_1, x_2, x_3]$.\n\n' +
        'The **dot product** $\\mathbf{w} \\cdot \\mathbf{x}$ multiplies matching pairs and adds them up. So the whole model is:',
      tex: 'y = \\mathbf{w} \\cdot \\mathbf{x} + b',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: '$\\mathbf{w} = [2, 1, 3]$ and $\\mathbf{x} = [4, 5, 1]$. What is $\\mathbf{w} \\cdot \\mathbf{x}$?',
      answer: 16,
      hint: 'Multiply matching pairs: $2 \\times 4$, $1 \\times 5$, $3 \\times 1$. Then add.',
      explain: '$8 + 5 + 3 = 16$.',
    },
    {
      kind: 'choice',
      prompt: 'A model has 3 inputs. How many parameters does it have?',
      options: ['4', '3', '6', '1'],
      answer: 0,
      hint: 'One weight per input, plus…?',
      explain: '3 weights plus 1 bias makes 4 parameters.',
    },
    {
      kind: 'choice',
      prompt: 'Does gradient descent still work with many weights?',
      options: [
        'Yes, it computes a gradient for every weight and updates them all together',
        'No, it only works for one weight',
        'Only if all the weights are equal',
        'Only with a learning rate of 1',
      ],
      answer: 0,
      hint: 'Remember the bowl with billions of dimensions.',
      explain: 'Each weight gets its own gradient, and every step updates them all at once.',
    },
    {
      kind: 'info',
      title: 'One layer of a neural network',
      body:
        'Put several of these models side by side, each with its own weights, and the weights form a grid called a **matrix** $W$.\n\n' +
        'That gives you **one layer of a neural network**, the same equation from the TechnoTalks slides. You’ll meet it again in Stage 2.',
      tex: '\\mathbf{y} = W\\mathbf{x} + \\mathbf{b}',
    },
    {
      kind: 'choice',
      prompt: 'An LLM has billions of parameters. What does training do to them?',
      options: [
        'Uses gradient descent to adjust them all to lower the loss',
        'Picks them at random and keeps the best',
        'Sets them all to the same value',
        'Has people type them in by hand',
      ],
      answer: 0,
      hint: 'It’s the same loop you ran on the delivery data.',
      explain:
        'The same loop you ran by hand: predict, measure the loss, follow the gradient downhill. Just with billions of parameters and a lot of computers.',
    },
  ],
  practice: [
    {
      id: 'u1l7-p1',
      kind: 'input',
      variant: 'fill',
      prompt: '$\\mathbf{w} = [1, 2, 0]$ and $\\mathbf{x} = [3, 4, 5]$. What is $\\mathbf{w} \\cdot \\mathbf{x}$?',
      answer: 11,
      hint: 'Multiply matching pairs: $1 \\times 3$, $2 \\times 4$, $0 \\times 5$. Then add.',
      explain: '$3 + 8 + 0 = 11$.',
    },
    {
      id: 'u1l7-p2',
      kind: 'input',
      variant: 'fill',
      prompt: 'A linear model has 10 inputs. How many parameters does it have?',
      answer: 11,
      hint: 'One weight per input, plus one more.',
      explain: '10 weights plus 1 bias makes 11 parameters.',
    },
    {
      id: 'u1l7-p3',
      kind: 'input',
      variant: 'fill',
      prompt: '$\\text{price} = 3 \\times \\text{rooms} - 2 \\times \\text{age} + 50$. A house has 4 rooms and is 5 years old. What is the predicted price?',
      answer: 52,
      hint: '$3 \\times 4 - 2 \\times 5 + 50$',
      explain: '$12 - 10 + 50 = 52$.',
    },
    {
      id: 'u1l7-p4',
      kind: 'choice',
      prompt: 'The weight for “rain” is 6 and the weight for “distance” is 4. If each input goes up by 1, which adds more time?',
      options: ['Rain', 'Distance', 'They add the same', 'Neither adds time'],
      answer: 0,
      hint: 'Each input adds its weight for every 1 it goes up.',
      explain: 'Rain adds 6 minutes per unit and distance adds 4, so rain adds more.',
    },
    {
      id: 'u1l7-p5',
      kind: 'choice',
      prompt: 'Put several linear models side by side, each with its own weights. What do you get?',
      options: ['One layer of a neural network', 'A loss function', 'A learning rate', 'A label'],
      answer: 0,
      hint: 'Their weights form a grid called a matrix.',
      explain: 'Stacked side by side, they make $\\mathbf{y} = W\\mathbf{x} + \\mathbf{b}$: one layer of a neural network.',
    },
  ],
  cards: [
    {
      id: 'u1l7-c1',
      front: 'What is linear regression?',
      back: 'A model that predicts a number as a weighted sum of the inputs plus a bias ($y = \\mathbf{w} \\cdot \\mathbf{x} + b$), trained by minimizing a loss such as MSE.',
    },
    {
      id: 'u1l7-c2',
      front: 'What is a dot product?',
      back: 'Multiply matching entries of two vectors and add them up: $[a, b] \\cdot [c, d] = ac + bd$. It’s how a neuron combines its inputs with its weights.',
    },
    {
      id: 'u1l7-c3',
      front: 'How many parameters does a linear model with $n$ inputs have?',
      back: '$n + 1$: one weight per input, plus one bias.',
    },
  ],
};
