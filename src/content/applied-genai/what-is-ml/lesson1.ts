import type { Lesson } from '../../../types';

export const lesson1: Lesson = {
  id: 'ag1l1',
  title: 'Rules vs data',
  summary: 'What “learning” means, and when machine learning is the right tool.',
  skills: { 'classical-ml': 3 },
  steps: [
    {
      kind: 'info',
      title: 'Two ways to get answers',
      body:
        'In **ordinary programming**, you write the rules and the computer applies them:\n\n' +
        '**rules + data → answers**\n\n' +
        'In **machine learning**, you give the computer data *and* the answers, and it works out the rules:\n\n' +
        '**data + answers → rules**\n\n' +
        'The rules it finds are called a **model**. You then use the model on new data it has never seen.',
    },
    {
      kind: 'choice',
      prompt: 'A spam filter is trained on 50,000 emails, each marked “spam” or “not spam”. What is being learned?',
      options: ['The rules that separate spam from normal email', 'The emails themselves', 'The labels “spam” and “not spam”', 'Nothing: the rules were written by hand'],
      answer: 0,
      hint: 'In machine learning, data and answers go in. What comes out?',
      explain: 'The emails are the data and the marks are the answers. Training produces the rules (the model) that tell spam from normal email.',
    },
    {
      kind: 'info',
      title: 'A precise definition',
      body:
        'Tom Mitchell (1997) put it this way: a program **learns** from experience **E**, at a task **T**, measured by **P**, if its performance at T, measured by P, gets better with E.\n\n' +
        'For a spam filter:\n\n' +
        '- **T**, the task: label each email spam or not spam\n' +
        '- **E**, the experience: emails already labelled by people\n' +
        '- **P**, the performance measure: the share of emails labelled correctly',
    },
    {
      kind: 'choice',
      prompt: 'A program learns to play chess by playing millions of games against itself. In Mitchell’s definition, what is **E**?',
      options: ['The games it plays against itself', 'Playing chess', 'The share of games it wins', 'The chess board'],
      answer: 0,
      hint: 'E is the experience: what the program learns from.',
      explain: 'E is the games it plays. T is playing chess, and P could be the share of games it wins.',
    },
    {
      kind: 'choice',
      prompt: 'For the same chess program, which is a sensible **P**?',
      options: ['The share of games it wins against a fixed opponent', 'The number of games it has played', 'The rules of chess', 'How fast the computer is'],
      answer: 0,
      hint: 'P measures how well it does the task.',
      explain: 'P has to measure how good it is at the task. Win rate does; the number of games played is E, not P.',
    },
    {
      kind: 'info',
      title: 'When should you use machine learning?',
      body:
        'Machine learning is worth it only when **all four** of these hold:\n\n' +
        '1. **A pattern exists.** There is something real to learn.\n' +
        '2. **You can’t write it down.** If simple rules would do, write the rules.\n' +
        '3. **You have data.** Enough examples, ideally with answers.\n' +
        '4. **Errors are tolerable.** The model will sometimes be wrong.\n\n' +
        'If any one fails, use ordinary code, or collect data first.',
    },
    {
      kind: 'choice',
      prompt: 'Your shop needs to add 18% tax to every price. Should you use machine learning?',
      options: [
        'No: the rule is known and easy to write down',
        'Yes: there is a clear pattern in the data',
        'Yes: you have lots of prices',
        'No: there is no pattern',
      ],
      answer: 0,
      hint: 'Check condition 2: can you write the rule down?',
      explain: 'The rule is “multiply by 1.18”. When you can write the rule, ordinary code is simpler, cheaper and always right.',
    },
    {
      kind: 'choice',
      prompt: 'Which task fits machine learning best?',
      options: [
        'Spotting a cat in a photo',
        'Sorting names alphabetically',
        'Converting kilometres to miles',
        'Predicting tomorrow’s lottery numbers',
      ],
      answer: 0,
      hint: 'Look for a real pattern that is hard to write as rules, with plenty of examples.',
      explain: 'Nobody can write rules for “cat” pixel by pixel, but there are millions of labelled photos. Sorting and unit conversion have exact rules, and lottery numbers have no pattern to learn.',
    },
    {
      kind: 'info',
      title: 'Next',
      body: 'Next lesson: the six steps every machine learning project goes through, and where the time really goes.',
    },
  ],
  practice: [
    {
      id: 'ag1l1-p1',
      kind: 'choice',
      prompt: 'Which line describes machine learning?',
      options: ['data + answers → rules', 'rules + data → answers', 'rules + answers → data', 'data → answers, no rules'],
      answer: 0,
      hint: 'In ML, the computer works out something you didn’t write.',
      explain: 'You supply data and the correct answers, and training produces the rules: the model.',
    },
    {
      id: 'ag1l1-p2',
      kind: 'choice',
      prompt: 'A model learns to predict house prices from past sales. In Mitchell’s definition, what is **T**?',
      options: ['Predicting the price of a house', 'The past sales', 'How far its predictions are from real prices', 'The houses themselves'],
      answer: 0,
      hint: 'T is the task: the job the program does.',
      explain: 'T is predicting prices. E is the past sales, and P could be the average error of the predictions.',
    },
    {
      id: 'ag1l1-p3',
      kind: 'choice',
      prompt: 'A bank wants ML to approve loans, but has only 40 past loans on record. Which condition fails?',
      options: ['You have data', 'A pattern exists', 'Errors are tolerable', 'None: ML is fine'],
      answer: 0,
      hint: 'Forty examples is very few.',
      explain: 'Forty loans is far too little to learn from reliably. Collect more data first, or use hand-written rules.',
    },
    {
      id: 'ag1l1-p4',
      kind: 'choice',
      prompt: 'Why is ML a poor fit for deciding a dose for a dangerous drug with no human check?',
      options: ['Errors are not tolerable', 'There is no pattern', 'The rule is easy to write', 'There is too much data'],
      answer: 0,
      hint: 'Every model is sometimes wrong. What would a wrong answer cost here?',
      explain: 'A model will make mistakes, and here a mistake could harm someone. ML fits when errors are tolerable or a person checks the output.',
    },
    {
      id: 'ag1l1-p5',
      kind: 'order',
      prompt: 'Put the machine learning flow in order.',
      items: ['Collect data with the right answers', 'Train: the computer finds the rules', 'Use the model on new data'],
      hint: 'You need examples before you can learn, and you learn before you predict.',
      explain: 'First data and answers, then training finds the rules, then the model makes predictions on data it hasn’t seen.',
    },
  ],
  cards: [
    {
      id: 'ag1l1-c1',
      front: 'Ordinary programming vs machine learning?',
      back: 'Programming: rules + data → answers. Machine learning: data + answers → rules (the model).',
    },
    {
      id: 'ag1l1-c2',
      front: 'Mitchell’s definition of learning (E, T, P)?',
      back: 'A program learns from experience E at task T, measured by P, if its performance at T (by P) improves with E.',
    },
    {
      id: 'ag1l1-c3',
      front: 'The four conditions for using ML?',
      back: 'A pattern exists, you can’t write it down, you have data, and errors are tolerable.',
    },
  ],
};
