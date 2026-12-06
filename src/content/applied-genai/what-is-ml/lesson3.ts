import type { Lesson } from '../../../types';

export const lesson3: Lesson = {
  id: 'ag1l3',
  title: 'The words you’ll hear every day',
  summary: 'Samples, features, labels, parameters, splits, epochs, and over- and underfitting.',
  skills: { 'classical-ml': 4 },
  steps: [
    {
      kind: 'info',
      title: 'A table of data',
      body:
        'Picture a spreadsheet of houses:\n\n' +
        '| size (m²) | rooms | age | price (₹ lakh) |\n' +
        '|---|---|---|---|\n' +
        '| 80 | 2 | 10 | 45 |\n' +
        '| 120 | 3 | 4 | 78 |\n\n' +
        '- Each **row** is a **sample** (one example).\n' +
        '- Each input column is a **feature** (size, rooms, age).\n' +
        '- The column you want to predict is the **label** (price).',
    },
    {
      kind: 'choice',
      prompt: 'In the house table, what is “rooms”?',
      options: ['A feature', 'A label', 'A sample', 'A parameter'],
      answer: 0,
      hint: 'Is it an input or the thing being predicted?',
      explain: 'Rooms is an input column, so it’s a feature. Price is the label.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'A dataset has 1,000 rows and 12 columns, one of which is the label. How many features does it have?',
      answer: 11,
      hint: 'Every column except the label is a feature.',
      explain: '12 columns minus 1 label column leaves 11 features. The 1,000 rows are samples.',
    },
    {
      kind: 'info',
      title: 'Parameters vs hyperparameters',
      body:
        'The **model** is the rule that maps features to a label, like $y = wx + b$.\n\n' +
        '**Parameters** are the numbers the model **learns** during training, like $w$ and $b$.\n\n' +
        '**Hyperparameters** are settings **you choose** before training, like the learning rate or how many passes to make over the data.',
    },
    {
      kind: 'choice',
      prompt: 'Which of these is a hyperparameter?',
      options: ['The learning rate', 'The weight $w$', 'The bias $b$', 'The predicted price'],
      answer: 0,
      hint: 'Which one do you set by hand, rather than the model learning it?',
      explain: 'You pick the learning rate before training. $w$ and $b$ are parameters the model learns.',
    },
    {
      kind: 'info',
      title: 'Three splits',
      body:
        'Before training, split your data three ways. A common split is **70 / 15 / 15**:\n\n' +
        '- **Training set (70%)**: the model learns from this.\n' +
        '- **Validation set (15%)**: you use this to choose hyperparameters and compare models.\n' +
        '- **Test set (15%)**: used **once**, at the very end, for an honest final score.\n\n' +
        'One full pass of the model over the training set is called an **epoch**.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'You have 2,000 samples and a 70/15/15 split. How many go in the test set?',
      answer: 300,
      unit: 'samples',
      hint: '15% of 2,000.',
      explain: '$0.15 \\times 2000 = 300$. Training gets 1,400 and validation gets 300.',
    },
    {
      kind: 'info',
      title: 'Too simple, too clever',
      body:
        '**Underfitting**: the model is too simple to capture the pattern. It does badly on training data *and* on new data.\n\n' +
        '**Overfitting**: the model memorises the training data, noise included. It does very well on training data but badly on new data.\n\n' +
        'The goal is the middle: a model that **generalises** to data it hasn’t seen.',
    },
    {
      kind: 'choice',
      prompt: 'A model scores 99% on the training set and 61% on the validation set. What is happening?',
      options: ['Overfitting', 'Underfitting', 'It is working well', 'The test set is too small'],
      answer: 0,
      hint: 'Compare the training score with the score on unseen data.',
      explain: 'A big gap between training and validation scores means the model memorised the training data. That’s overfitting.',
    },
    {
      kind: 'choice',
      prompt: 'A model scores 55% on training and 54% on validation, and a simple baseline scores 80%. What is happening?',
      options: ['Underfitting', 'Overfitting', 'It is working well', 'Data leakage'],
      answer: 0,
      hint: 'It does badly even on the data it learned from.',
      explain: 'Poor scores on both training and validation mean the model is too simple to capture the pattern: underfitting.',
    },
  ],
  practice: [
    {
      id: 'ag1l3-p1',
      kind: 'choice',
      prompt: 'In a dataset of emails marked spam or not spam, what is one email?',
      options: ['A sample', 'A feature', 'A label', 'An epoch'],
      answer: 0,
      hint: 'One row of the table.',
      explain: 'Each email is one example, one row: a sample. “Spam or not” is its label.',
    },
    {
      id: 'ag1l3-p2',
      kind: 'choice',
      prompt: 'Which set should you look at only once, at the very end?',
      options: ['The test set', 'The training set', 'The validation set', 'All of them'],
      answer: 0,
      hint: 'If you tune against it, it stops being an honest check.',
      explain: 'The test set gives the final, honest score. Use the validation set for choices along the way.',
    },
    {
      id: 'ag1l3-p3',
      kind: 'input',
      variant: 'fill',
      prompt: 'A training set has 5,000 samples. The model trains for 4 epochs. How many samples does it see in total?',
      answer: 20000,
      unit: 'samples',
      hint: 'One epoch is one pass over all 5,000.',
      explain: '$4 \\times 5000 = 20{,}000$ sample views.',
    },
    {
      id: 'ag1l3-p4',
      kind: 'choice',
      prompt: 'Which of these does the model **learn** during training?',
      options: ['Its weights', 'The number of epochs', 'The train/test split', 'The learning rate'],
      answer: 0,
      hint: 'Parameters are learned; hyperparameters are chosen by you.',
      explain: 'Weights are parameters, learned from data. Epochs, the split and the learning rate are set by you.',
    },
    {
      id: 'ag1l3-p5',
      kind: 'choice',
      prompt: 'Training accuracy keeps rising but validation accuracy starts falling. What should you suspect?',
      options: ['Overfitting', 'Underfitting', 'A perfect model', 'Too little training'],
      answer: 0,
      hint: 'Better on seen data, worse on unseen data.',
      explain: 'When the model improves on training data but gets worse on new data, it has started memorising: overfitting.',
    },
  ],
  cards: [
    {
      id: 'ag1l3-c1',
      front: 'Sample, feature, label?',
      back: 'Sample: one row (example). Feature: an input column. Label: the column you want to predict.',
    },
    {
      id: 'ag1l3-c2',
      front: 'Parameter vs hyperparameter?',
      back: 'Parameters are learned in training (weights, bias). Hyperparameters are chosen by you (learning rate, epochs).',
    },
    {
      id: 'ag1l3-c3',
      front: 'Train, validation and test sets?',
      back: 'Train (~70%) to learn, validation (~15%) to tune and compare, test (~15%) once at the end for an honest score.',
    },
    {
      id: 'ag1l3-c4',
      front: 'Overfitting vs underfitting?',
      back: 'Overfitting: great on training data, poor on new data. Underfitting: poor on both, because the model is too simple.',
    },
  ],
};
