import type { Lesson } from '../../../types';

export const lesson4: Lesson = {
  id: 'ag1l4',
  title: 'ML vs deep learning',
  summary: 'Who designs the features, and how to choose between classical ML and deep learning.',
  skills: { 'classical-ml': 3, 'deep-learning': 3 },
  steps: [
    {
      kind: 'info',
      title: 'Who designs the features?',
      body:
        'In **classical machine learning**, a person designs the features. To detect cats, you might measure ear shape, whisker count and fur colour, then feed those numbers to the model.\n\n' +
        'In **deep learning**, the network is given the raw input, such as every pixel, and **learns its own features** layer by layer.\n\n' +
        'This is called **representation learning**, and it is the key difference.',
    },
    {
      kind: 'choice',
      prompt: 'What is the main difference between classical ML and deep learning?',
      options: [
        'In deep learning, the model learns its own features from raw data',
        'Deep learning doesn’t need data',
        'Classical ML can’t make predictions',
        'Deep learning only works on text',
      ],
      answer: 0,
      hint: 'Think about who designs the features.',
      explain: 'Classical ML relies on features a person designs. Deep learning learns them from raw input.',
    },
    {
      kind: 'info',
      title: 'Layers of features',
      body:
        'In an image network, early layers learn simple things like **edges**. Middle layers combine edges into **shapes** like eyes or wheels. Late layers combine shapes into whole **objects**: a face, a car.\n\n' +
        'Nobody tells the network to look for edges. It finds them because they help it make better predictions.',
    },
    {
      kind: 'order',
      prompt: 'Put what an image network’s layers learn in order, first layer first.',
      items: ['Edges', 'Shapes, like eyes and wheels', 'Whole objects, like faces'],
      hint: 'Simple things first, then combinations of them.',
      explain: 'Each layer builds on the one before: edges, then shapes made of edges, then objects made of shapes.',
    },
    {
      kind: 'info',
      title: 'Side by side',
      body:
        '| | Classical ML | Deep learning |\n' +
        '|---|---|---|\n' +
        '| Data needed | Hundreds to thousands | Often millions |\n' +
        '| Hardware | A laptop CPU | GPUs |\n' +
        '| Features | Designed by people | Learned |\n' +
        '| Easy to explain? | Often | Rarely |\n' +
        '| Best at | Tables (spreadsheets) | Images, audio, text |\n' +
        '| Parameters | Tens to thousands | Millions to billions |',
    },
    {
      kind: 'choice',
      prompt: 'You have 3,000 rows of customer data in a spreadsheet and want to predict who will leave. What should you try first?',
      options: [
        'Classical ML, such as logistic regression or a tree model',
        'A large deep network',
        'A large language model',
        'Nothing: 3,000 rows is too few for any model',
      ],
      answer: 0,
      hint: 'It’s a small table of data.',
      explain: 'For tabular data under about 10,000 rows, classical ML is usually as good or better, and far cheaper and easier to explain.',
    },
    {
      kind: 'choice',
      prompt: 'You have 2 million labelled photos of skin lesions and want to flag likely cancers. Which fits better?',
      options: ['Deep learning', 'Classical ML with hand-made features', 'A hand-written rule', 'Neither: images can’t be learned'],
      answer: 0,
      hint: 'Raw images, and lots of them.',
      explain: 'Images are where deep learning shines, and 2 million examples is enough to learn features from the pixels.',
    },
    {
      kind: 'info',
      title: 'Start with a baseline',
      body:
        'Whatever you build, first make a **simple baseline**: predict the average, or fit a straight line. It takes minutes.\n\n' +
        'Then every fancier model has a number to beat. If a deep network can’t beat a straight line, you’ve saved weeks.',
    },
  ],
  practice: [
    {
      id: 'ag1l4-p1',
      kind: 'choice',
      prompt: 'What is representation learning?',
      options: [
        'The model learns useful features from raw data by itself',
        'A person designs the features by hand',
        'Showing results as a chart',
        'Copying another model’s weights',
      ],
      answer: 0,
      hint: 'It’s the idea that sets deep learning apart.',
      explain: 'Representation learning means the network discovers its own features, like edges and shapes, instead of being given them.',
    },
    {
      id: 'ag1l4-p2',
      kind: 'choice',
      prompt: 'Which is usually **easier to explain** to a manager?',
      options: ['A classical ML model on a few features', 'A deep network with millions of parameters', 'They are equally easy', 'Neither can be explained'],
      answer: 0,
      hint: 'Fewer parameters, features a person chose.',
      explain: 'A small classical model uses features people understand and has few parameters, so its decisions are easier to explain.',
    },
    {
      id: 'ag1l4-p3',
      kind: 'choice',
      prompt: 'Which hardware does deep learning usually need for training?',
      options: ['GPUs', 'Only a phone', 'A basic calculator', 'No hardware: it runs in the cloud by itself'],
      answer: 0,
      hint: 'Millions of multiplications, in parallel.',
      explain: 'Deep networks do huge numbers of matrix multiplications, which GPUs run in parallel much faster than CPUs.',
    },
    {
      id: 'ag1l4-p4',
      kind: 'choice',
      prompt: 'Why build a simple baseline before a complex model?',
      options: [
        'It gives a score the complex model has to beat',
        'Baselines are always the most accurate',
        'Complex models need a baseline to run',
        'To use up the validation set',
      ],
      answer: 0,
      hint: 'How would you know the complex model is worth it?',
      explain: 'Without a baseline you can’t tell whether the fancy model is any good. If it can’t beat a simple one, it isn’t worth the cost.',
    },
    {
      id: 'ag1l4-p5',
      kind: 'choice',
      prompt: 'Roughly below how many rows of tabular data is classical ML usually the better first choice?',
      options: ['About 10,000', 'About 10', 'About 10 billion', 'There is no such guideline'],
      answer: 0,
      hint: 'A small-to-medium spreadsheet.',
      explain: 'A common rule of thumb: for tables under about 10,000 rows, start with classical ML.',
    },
  ],
  cards: [
    {
      id: 'ag1l4-c1',
      front: 'Classical ML vs deep learning: the key difference?',
      back: 'Classical ML uses features designed by people. Deep learning learns its own features from raw data (representation learning).',
    },
    {
      id: 'ag1l4-c2',
      front: 'When to start with classical ML?',
      back: 'Tabular data, especially under about 10,000 rows, or when the model must be easy to explain.',
    },
    {
      id: 'ag1l4-c3',
      front: 'What do an image network’s layers learn?',
      back: 'Early layers learn edges, middle layers shapes, late layers whole objects.',
    },
  ],
};
