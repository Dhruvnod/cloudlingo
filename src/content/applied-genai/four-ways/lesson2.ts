import type { Lesson } from '../../../types';

export const lesson2: Lesson = {
  id: 'ag2l2',
  title: 'Supervised learning',
  summary: 'Classification vs regression, the classic datasets, and the catch: labels cost money.',
  skills: { 'classical-ml': 4, python: 1 },
  steps: [
    {
      kind: 'info',
      title: 'The workhorse',
      body:
        'About **90% of machine learning used in industry** is supervised.\n\n' +
        'The algorithm gets pairs $(x, y)$ and learns a rule $f$ so that $f(x) \\approx y$. Then it can predict $y$ for an $x$ it has never seen.',
    },
    {
      kind: 'info',
      title: 'The Iris dataset',
      body:
        'A famous starter dataset: measurements of 150 iris flowers.\n\n' +
        '| sepal length | sepal width | petal length | petal width | species |\n' +
        '|---|---|---|---|---|\n' +
        '| 5.1 | 3.5 | 1.4 | 0.2 | setosa |\n' +
        '| 7.0 | 3.2 | 4.7 | 1.4 | versicolor |\n' +
        '| 6.3 | 3.3 | 6.0 | 2.5 | virginica |\n' +
        '| 5.9 | 3.0 | 5.1 | 1.8 | **?** |\n\n' +
        'The four measurements are $x$. The species is $y$. The model’s job is to fill in the **?**.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'How many features does each Iris flower have?',
      answer: 4,
      hint: 'Count the input columns, not the species.',
      explain: 'Sepal length, sepal width, petal length and petal width: 4 features. Species is the label.',
    },
    {
      kind: 'info',
      title: 'Two kinds of supervised learning',
      body:
        '- **Classification**: $y$ is a **category**. Spam or not, which species, which digit.\n' +
        '- **Regression**: $y$ is a **number**. A price, an exam mark, a temperature.',
    },
    {
      kind: 'choice',
      prompt: 'Predicting tomorrow’s temperature in °C is…',
      options: ['Regression', 'Classification', 'Clustering', 'Reinforcement learning'],
      answer: 0,
      hint: 'Is the answer a number or a category?',
      explain: 'A temperature is a number on a scale, so it’s regression.',
    },
    {
      kind: 'choice',
      prompt: 'Predicting whether a Titanic passenger survived (0 or 1) is…',
      options: ['Classification', 'Regression', 'Clustering', 'Unsupervised'],
      answer: 0,
      hint: 'There are only two possible answers.',
      explain: '0 and 1 here are categories (died, survived), not amounts. This is binary classification.',
    },
    {
      kind: 'info',
      title: 'Datasets to practise on',
      body:
        '| Dataset | Size | Predicts | Task |\n' +
        '|---|---|---|---|\n' +
        '| Iris | 150 rows | species (3) | classification |\n' +
        '| Titanic | 891 rows | survived (0/1) | binary classification |\n' +
        '| California Housing | 20,640 rows | house value | regression |\n' +
        '| MNIST | 70,000 images | digit 0–9 | classification |\n' +
        '| IMDB reviews | 50,000 texts | positive/negative | sentiment |\n\n' +
        'MNIST is the “hello world” of deep learning: a simple network reaches about 97%.',
    },
    {
      kind: 'input',
      variant: 'predict',
      prompt: 'What shape does `X` have?',
      code: 'from sklearn.datasets import load_iris\nX, y = load_iris(return_X_y=True)\nprint(X.shape)',
      answer: ['(150, 4)', '(150,4)', '150, 4', '150,4', '150x4', '150 x 4'],
      hint: 'Rows are flowers, columns are features.',
      explain: 'Iris has 150 flowers (rows) and 4 features (columns), so `X.shape` is `(150, 4)`.',
    },
    {
      kind: 'choice',
      prompt: 'What is the big catch with supervised learning?',
      options: [
        'Labels cost money and time',
        'It can only predict numbers',
        'It never works on images',
        'It needs a reward signal',
      ],
      answer: 0,
      hint: 'Who labels 50,000 medical scans?',
      explain: 'Labelling 50,000 medical scans needs expert doctors. That cost is exactly why semi-supervised and unsupervised learning exist.',
    },
  ],
  practice: [
    {
      id: 'ag2l2-p1',
      kind: 'choice',
      prompt: 'Predicting the price of a used car is…',
      options: ['Regression', 'Classification', 'Clustering', 'Reinforcement learning'],
      answer: 0,
      hint: 'A price is a number.',
      explain: 'The answer is an amount of money, so it’s regression.',
    },
    {
      id: 'ag2l2-p2',
      kind: 'choice',
      prompt: 'Recognising which digit 0–9 is handwritten in an image is…',
      options: ['Classification', 'Regression', 'Clustering', 'Anomaly detection'],
      answer: 0,
      hint: 'Ten possible categories.',
      explain: 'Each image belongs to one of 10 classes. That’s multi-class classification (the MNIST task).',
    },
    {
      id: 'ag2l2-p3',
      kind: 'choice',
      prompt: 'In supervised learning, what is the model trying to learn?',
      options: ['A rule $f$ so that $f(x) \\approx y$', 'Groups of similar $x$', 'Which actions earn reward', 'How to label data by hand'],
      answer: 0,
      hint: 'It maps inputs to answers.',
      explain: 'Supervised learning finds a mapping from inputs $x$ to answers $y$ that also works for new inputs.',
    },
    {
      id: 'ag2l2-p4',
      kind: 'input',
      variant: 'fill',
      prompt: 'The Titanic dataset has 891 rows. With a 70/30 train/test split, how many rows are in the test set? Round down.',
      answer: 267,
      hint: '30% of 891 is $0.3 \\times 891$.',
      explain: '$0.3 \\times 891 = 267.3$, so 267 rows go to the test set.',
    },
    {
      id: 'ag2l2-p5',
      kind: 'choice',
      prompt: 'Which of these is **not** a supervised learning algorithm?',
      options: ['k-means clustering', 'Logistic regression', 'Decision tree', 'k-nearest neighbours'],
      answer: 0,
      hint: 'One of these needs no labels.',
      explain: 'k-means groups unlabelled data, so it’s unsupervised. The others learn from labelled examples.',
    },
  ],
  cards: [
    {
      id: 'ag2l2-c1',
      front: 'Classification vs regression?',
      back: 'Classification: y is a category (spam, species, digit). Regression: y is a number (price, mark, temperature).',
    },
    {
      id: 'ag2l2-c2',
      front: 'Main drawback of supervised learning?',
      back: 'Labels are expensive: every example needs a correct answer, often from experts.',
    },
  ],
};
