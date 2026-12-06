import type { Lesson } from '../../../types';

export const lesson4: Lesson = {
  id: 'ag2l4',
  title: 'Semi-supervised learning',
  summary: 'A few labels, lots of raw data: self-training, and the trap of confirmation bias.',
  skills: { 'classical-ml': 3, llms: 1 },
  steps: [
    {
      kind: 'info',
      title: 'Labels are expensive, raw data is free',
      body:
        '**Semi-supervised learning** trains on a **small labelled set** plus a **large unlabelled set**.\n\n' +
        'The unlabelled data shows the shape of the inputs: where they bunch up and where there are gaps. That helps the model draw its boundary in the right place, even with few labels.',
    },
    {
      kind: 'info',
      title: 'Self-training: the simplest recipe',
      body:
        '1. Train a model on the small labelled set.\n' +
        '2. Predict on the unlabelled data.\n' +
        '3. Keep only the predictions it’s **very** confident about (say above 95%).\n' +
        '4. Add those as **pseudo-labels** to the training set.\n' +
        '5. Retrain, and repeat until nothing new passes the bar.',
    },
    {
      kind: 'order',
      prompt: 'Put self-training in order.',
      items: [
        'Train on the labelled examples',
        'Predict on the unlabelled examples',
        'Keep only the most confident predictions',
        'Add them to the training set and retrain',
      ],
      hint: 'You need a model before you can predict, and predictions before you can filter them.',
      explain: 'Train, predict, filter by confidence, add and retrain. Then loop.',
    },
    {
      kind: 'choice',
      prompt: 'Your confidence bar is 0.95. Which prediction gets added as a pseudo-label?',
      options: ['“Cat”, with probability 0.97', '“Dog”, with probability 0.90', '“Cat”, with probability 0.60', '“Dog”, with probability 0.51'],
      answer: 0,
      hint: 'Only predictions above the bar get in.',
      explain: 'Only 0.97 is above 0.95. The others stay unlabelled for now.',
    },
    {
      kind: 'info',
      title: 'The danger: confirmation bias',
      body:
        'If the model is confidently **wrong** early on, that mistake becomes a “label”. The model then trains on it, gets more sure of it, and spreads it.\n\n' +
        'A high confidence bar, and checking a sample of pseudo-labels by hand, keep this in check.',
    },
    {
      kind: 'choice',
      prompt: 'Why can self-training make a model worse?',
      options: [
        'A confident early mistake gets treated as truth and reinforced',
        'Unlabelled data deletes the labels',
        'It uses too few examples',
        'Retraining always overfits',
      ],
      answer: 0,
      hint: 'What happens to a wrong pseudo-label?',
      explain: 'Wrong pseudo-labels get trained on as if true. This is called confirmation bias.',
    },
    {
      kind: 'info',
      title: 'Where it’s used',
      body:
        '- **Medical imaging**: 500 scans labelled by a radiologist, 50,000 unlabelled from the archive.\n' +
        '- **Speech recognition**: a few transcribed hours, thousands untranscribed.\n' +
        '- **CIFAR-10 benchmark**: using only 4,000 of the 50,000 labels still reaches about 94%.\n\n' +
        'A related idea, **self-supervised learning**, makes labels from the data itself, such as hiding the next word and predicting it. That’s how every modern LLM is trained.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'In the CIFAR-10 example, 4,000 of 50,000 images are labelled. What percentage is that?',
      answer: 8,
      tolerance: 0.01,
      unit: '%',
      hint: '$4000 \\div 50000 \\times 100$.',
      explain: '$4000 \\div 50000 = 0.08$, so only 8% of the images are labelled.',
    },
  ],
  practice: [
    {
      id: 'ag2l4-p1',
      kind: 'choice',
      prompt: 'What does semi-supervised learning train on?',
      options: ['A small labelled set and a large unlabelled set', 'Only labelled data', 'Only unlabelled data', 'Rewards from an environment'],
      answer: 0,
      hint: '“Semi” means partly.',
      explain: 'It combines a few labelled examples with many unlabelled ones.',
    },
    {
      id: 'ag2l4-p2',
      kind: 'choice',
      prompt: 'What is a pseudo-label?',
      options: [
        'A label the model predicted itself, then trusted',
        'A label written by an expert',
        'A label that is always wrong',
        'A label for the test set',
      ],
      answer: 0,
      hint: 'Pseudo means “not genuine”.',
      explain: 'Pseudo-labels come from the model’s own confident predictions, not from people.',
    },
    {
      id: 'ag2l4-p3',
      kind: 'choice',
      prompt: 'Raising the confidence bar from 0.80 to 0.99 will…',
      options: [
        'Add fewer pseudo-labels, but they are more likely to be right',
        'Add more pseudo-labels',
        'Remove the original labels',
        'Make no difference',
      ],
      answer: 0,
      hint: 'A higher bar is harder to pass.',
      explain: 'Fewer predictions pass, which protects against confirmation bias but adds less data each round.',
    },
    {
      id: 'ag2l4-p4',
      kind: 'choice',
      prompt: 'How are large language models mainly pre-trained?',
      options: [
        'Self-supervised: predicting hidden words in raw text',
        'Supervised: people label every sentence',
        'k-means clustering of words',
        'Reinforcement learning only',
      ],
      answer: 0,
      hint: 'The labels come from the text itself.',
      explain: 'Hide the next word, predict it, check against the real text. No human labels needed.',
    },
    {
      id: 'ag2l4-p5',
      kind: 'input',
      variant: 'fill',
      prompt: 'You have 500 labelled and 50,000 unlabelled scans. How many times more unlabelled than labelled is that?',
      answer: 100,
      hint: '$50000 \\div 500$.',
      explain: '$50000 \\div 500 = 100$ times as many unlabelled scans.',
    },
  ],
  cards: [
    {
      id: 'ag2l4-c1',
      front: 'Self-training recipe?',
      back: 'Train on labelled data, predict on unlabelled data, keep the most confident predictions as pseudo-labels, retrain, repeat.',
    },
    {
      id: 'ag2l4-c2',
      front: 'Main risk of self-training?',
      back: 'Confirmation bias: a confident early mistake becomes a label and gets reinforced.',
    },
  ],
};
