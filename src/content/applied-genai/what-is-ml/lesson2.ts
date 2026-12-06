import type { Lesson } from '../../../types';

export const lesson2: Lesson = {
  id: 'ag1l2',
  title: 'The ML pipeline',
  summary: 'The six steps of every ML project, and why most of the work is data.',
  skills: { 'classical-ml': 3, 'data-pipelines': 2 },
  steps: [
    {
      kind: 'info',
      title: 'Six steps',
      body:
        'Every machine learning project runs through the same six steps:\n\n' +
        '1. **Frame the problem.** What exactly are you predicting, and how will you know it works?\n' +
        '2. **Collect data.** Gather examples, with answers if you can.\n' +
        '3. **Clean and prepare.** Fix missing values, errors and duplicates; turn raw data into features.\n' +
        '4. **Train.** Fit a model to the training data.\n' +
        '5. **Evaluate.** Test it on data it has never seen.\n' +
        '6. **Deploy and monitor.** Put it to use and watch that it keeps working.',
    },
    {
      kind: 'order',
      prompt: 'Put the six steps in order.',
      items: ['Frame the problem', 'Collect data', 'Clean and prepare', 'Train', 'Evaluate', 'Deploy and monitor'],
      hint: 'You can’t train before you have clean data, and you can’t evaluate before you train.',
      explain: 'Frame, collect, clean, train, evaluate, deploy and monitor. Real projects often loop back, for example from evaluate to collect more data.',
    },
    {
      kind: 'info',
      title: 'Where the time goes',
      body:
        'Beginners expect training to be the big job. In practice, **collecting and cleaning data takes 70–80%** of the effort.\n\n' +
        'Training itself is often a few lines of code. Getting data that is correct, complete and representative is the hard part.\n\n' +
        '“Garbage in, garbage out”: a model can only be as good as the data it learns from.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'A project takes 10 weeks. If data work is 75% of it, how many weeks go on data?',
      answer: 7.5,
      tolerance: 0.01,
      unit: 'weeks',
      hint: '75% of 10 is $0.75 \\times 10$.',
      explain: '$0.75 \\times 10 = 7.5$ weeks on collecting and cleaning, leaving 2.5 weeks for everything else.',
    },
    {
      kind: 'choice',
      prompt: 'Half the rows in your data have no age recorded. Which step deals with this?',
      options: ['Clean and prepare', 'Frame the problem', 'Train', 'Deploy and monitor'],
      answer: 0,
      hint: 'Missing values are a data quality problem.',
      explain: 'Missing values are fixed while cleaning: fill them in, drop the rows, or mark them as missing.',
    },
    {
      kind: 'choice',
      prompt: 'Why is “Evaluate” done on data the model never saw in training?',
      options: [
        'To check it works on new data, not just data it memorised',
        'Because training data is too small to test on',
        'To make training faster',
        'Because the training data has no answers',
      ],
      answer: 0,
      hint: 'A student who memorised last year’s exam answers might still fail this year’s exam.',
      explain: 'A model can score perfectly on data it has memorised. Only fresh data shows whether it will work in the real world.',
    },
    {
      kind: 'info',
      title: 'Why monitor?',
      body:
        'The world changes after you deploy. Customers change their habits, prices rise, new spam tricks appear.\n\n' +
        'When live data drifts away from the training data, accuracy quietly drops. Monitoring catches this so you can retrain.',
    },
    {
      kind: 'choice',
      prompt: 'A fraud model was great at launch but six months later misses many frauds. What most likely happened?',
      options: [
        'Fraudsters changed tactics, so live data drifted from training data',
        'The model forgot what it learned',
        'The computer got slower',
        'The training data was deleted',
      ],
      answer: 0,
      hint: 'A trained model doesn’t change by itself. What else could have changed?',
      explain: 'The model is unchanged; the world moved. This is called drift, and monitoring is how you spot it.',
    },
  ],
  practice: [
    {
      id: 'ag1l2-p1',
      kind: 'choice',
      prompt: 'Deciding “we will predict which customers cancel in the next 30 days, judged by recall” belongs to which step?',
      options: ['Frame the problem', 'Collect data', 'Evaluate', 'Train'],
      answer: 0,
      hint: 'This decides what to predict and how success is measured.',
      explain: 'Choosing the target and the success measure is framing the problem, step 1.',
    },
    {
      id: 'ag1l2-p2',
      kind: 'choice',
      prompt: 'Which step usually takes the most effort?',
      options: ['Collecting and cleaning data', 'Training the model', 'Deploying', 'Framing the problem'],
      answer: 0,
      hint: 'Think about the 70–80% figure.',
      explain: 'Data work usually takes 70–80% of a project. Training is often only a few lines of code.',
    },
    {
      id: 'ag1l2-p3',
      kind: 'input',
      variant: 'fill',
      prompt: 'A project has 200 hours. Data work takes 80%. How many hours are left for everything else?',
      answer: 40,
      unit: 'hours',
      hint: 'If 80% is data, 20% is left. What is 20% of 200?',
      explain: 'Everything else gets 20%: $0.2 \\times 200 = 40$ hours.',
    },
    {
      id: 'ag1l2-p4',
      kind: 'choice',
      prompt: 'The same customer appears three times in your data. Which step fixes this?',
      options: ['Clean and prepare', 'Evaluate', 'Train', 'Frame the problem'],
      answer: 0,
      hint: 'Duplicates are a data quality problem.',
      explain: 'Removing duplicates is part of cleaning. Left in, they make the model over-weight those examples.',
    },
    {
      id: 'ag1l2-p5',
      kind: 'choice',
      prompt: 'What does “garbage in, garbage out” mean for ML?',
      options: [
        'A model can only be as good as its data',
        'Bad models produce bad data',
        'You should delete old data',
        'Training removes errors from the data',
      ],
      answer: 0,
      hint: 'What does the model learn from?',
      explain: 'The model learns whatever is in the data, errors included. Bad data means a bad model, however clever the algorithm.',
    },
  ],
  cards: [
    {
      id: 'ag1l2-c1',
      front: 'The six steps of an ML project?',
      back: 'Frame the problem, collect data, clean and prepare, train, evaluate, deploy and monitor.',
    },
    {
      id: 'ag1l2-c2',
      front: 'How much of an ML project is data work?',
      back: 'Usually 70–80%: collecting, cleaning and preparing data.',
    },
    {
      id: 'ag1l2-c3',
      front: 'What is drift?',
      back: 'When live data changes away from the training data, so the model’s accuracy drops over time. Monitoring catches it.',
    },
  ],
};
