import type { Lesson } from '../../../types';

export const lesson1: Lesson = {
  id: 'ag2l1',
  title: 'What’s in your data?',
  summary: 'One question decides which of the four kinds of learning you need.',
  skills: { 'classical-ml': 3 },
  steps: [
    {
      kind: 'info',
      title: 'Four ways a machine can learn',
      body:
        'Which kind of learning you use depends on one question: **what does your training data contain?**\n\n' +
        '| Paradigm | The data | The goal |\n' +
        '|---|---|---|\n' +
        '| **Supervised** | inputs with answers, $(x, y)$ | predict $y$ for new $x$ |\n' +
        '| **Unsupervised** | inputs only, $x$ | find structure in $x$ |\n' +
        '| **Semi-supervised** | a few $(x, y)$, lots of $x$ | predict $y$ cheaply |\n' +
        '| **Reinforcement** | (state, action, reward) | learn a strategy |',
    },
    {
      kind: 'info',
      title: 'Picture a classroom',
      body:
        '- **Supervised**: a teacher marks every answer.\n' +
        '- **Unsupervised**: no teacher; you notice what groups together.\n' +
        '- **Semi-supervised**: the teacher marks only the first ten papers.\n' +
        '- **Reinforcement**: no answers at all, just trial, error and consequences.',
    },
    {
      kind: 'choice',
      prompt: 'You have 10,000 photos, each tagged “cat” or “dog”. Which paradigm fits?',
      options: ['Supervised', 'Unsupervised', 'Semi-supervised', 'Reinforcement'],
      answer: 0,
      hint: 'Does every example come with the right answer?',
      explain: 'Every photo has its answer (the tag), so this is supervised learning.',
    },
    {
      kind: 'choice',
      prompt: 'You have a year of shop receipts and want to find groups of similar shoppers. Nobody has labelled the shoppers. Which paradigm fits?',
      options: ['Unsupervised', 'Supervised', 'Reinforcement', 'Semi-supervised'],
      answer: 0,
      hint: 'There are no answers, and the goal is to find groups.',
      explain: 'No labels and the goal is structure (groups), so this is unsupervised learning.',
    },
    {
      kind: 'choice',
      prompt: 'A robot learns to walk. It gets +1 for each metre forward and −10 for falling over. Which paradigm is this?',
      options: ['Reinforcement', 'Supervised', 'Unsupervised', 'Semi-supervised'],
      answer: 0,
      hint: 'Nobody tells it the right move; it only gets a score after acting.',
      explain: 'The robot acts, then gets a reward. Learning from reward instead of answers is reinforcement learning.',
    },
    {
      kind: 'choice',
      prompt: 'A hospital has 500 scans labelled by a doctor and 50,000 unlabelled scans. Which paradigm makes best use of both?',
      options: ['Semi-supervised', 'Supervised', 'Unsupervised', 'Reinforcement'],
      answer: 0,
      hint: 'A few answers, many examples without.',
      explain: 'A small labelled set plus a large unlabelled set is exactly what semi-supervised learning is for.',
    },
    {
      kind: 'info',
      title: 'What they share',
      body:
        'All four still need a way to **score** how well they’re doing (a loss) and a way to **improve** (an optimiser).\n\n' +
        'Only the **source of the feedback** changes: exact answers, no answers, a few answers, or a reward.',
    },
  ],
  practice: [
    {
      id: 'ag2l1-p1',
      kind: 'choice',
      prompt: 'What decides which learning paradigm you use?',
      options: ['What your training data contains', 'How fast your computer is', 'Which programming language you use', 'How many features you have'],
      answer: 0,
      hint: 'Look at the data before the algorithm.',
      explain: 'The paradigm follows from the data: answers for every example, none, a few, or a reward.',
    },
    {
      id: 'ag2l1-p2',
      kind: 'choice',
      prompt: 'Past loan applications, each marked “repaid” or “defaulted”, are used to predict new applicants. Which paradigm?',
      options: ['Supervised', 'Unsupervised', 'Reinforcement', 'Semi-supervised'],
      answer: 0,
      hint: 'Does every example have the answer?',
      explain: 'Every past application has its outcome, so this is supervised.',
    },
    {
      id: 'ag2l1-p3',
      kind: 'choice',
      prompt: 'A program learns to play a video game only from the score it gets. Which paradigm?',
      options: ['Reinforcement', 'Supervised', 'Unsupervised', 'Semi-supervised'],
      answer: 0,
      hint: 'The score arrives after it acts.',
      explain: 'Learning from a reward signal after acting is reinforcement learning.',
    },
    {
      id: 'ag2l1-p4',
      kind: 'choice',
      prompt: 'In unsupervised learning, what does the training data contain?',
      options: ['Inputs only, with no answers', 'Inputs and answers', 'Rewards after actions', 'A few answers and many inputs'],
      answer: 0,
      hint: 'There is no answer key.',
      explain: 'Unsupervised data is just $x$. The algorithm has to find structure in it by itself.',
    },
    {
      id: 'ag2l1-p5',
      kind: 'choice',
      prompt: 'What do all four paradigms have in common?',
      options: [
        'A way to score performance and a way to improve',
        'They all need labelled data',
        'They all use rewards',
        'They all find clusters',
      ],
      answer: 0,
      hint: 'Only the source of feedback differs.',
      explain: 'Each needs a loss (or objective) and an optimiser. What changes is where the feedback comes from.',
    },
  ],
  cards: [
    {
      id: 'ag2l1-c1',
      front: 'The four learning paradigms and their data?',
      back: 'Supervised: (x, y). Unsupervised: x only. Semi-supervised: few (x, y) + many x. Reinforcement: (state, action, reward).',
    },
  ],
};
