import type { Lesson } from '../../../types';

export const lesson5: Lesson = {
  id: 'ag1l5',
  title: 'AI, ML, NN, DL: where they sit',
  summary: 'How the four terms nest inside each other, and the history that got us to LLMs.',
  skills: { 'deep-learning': 2, llms: 2 },
  steps: [
    {
      kind: 'info',
      title: 'Circles inside circles',
      body:
        'The four terms nest like this:\n\n' +
        '**AI** ⊃ **ML** ⊃ **NN** ⊃ **DL**\n\n' +
        '- **Artificial intelligence**: any program that does something we’d call intelligent, including hand-written rules.\n' +
        '- **Machine learning**: AI that learns its rules from data.\n' +
        '- **Neural networks**: ML models built from layers of simple connected units.\n' +
        '- **Deep learning**: neural networks with many layers.',
    },
    {
      kind: 'order',
      prompt: 'Order these from the widest idea to the narrowest.',
      items: ['Artificial intelligence', 'Machine learning', 'Neural networks', 'Deep learning'],
      hint: 'Each one is a special case of the one before.',
      explain: 'AI contains ML, ML contains neural networks, and deep learning is neural networks with many layers.',
    },
    {
      kind: 'choice',
      prompt: 'A chess program follows thousands of hand-written rules and never learns from data. What is it?',
      options: ['AI, but not machine learning', 'Machine learning', 'Deep learning', 'A neural network'],
      answer: 0,
      hint: 'Machine learning means learning rules from data.',
      explain: 'It behaves intelligently, so it is AI. But a person wrote the rules, so it isn’t machine learning.',
    },
    {
      kind: 'choice',
      prompt: 'Is every machine learning model a neural network?',
      options: [
        'No: linear regression and decision trees are ML but not neural networks',
        'Yes: all ML uses neural networks',
        'Yes, if it is trained on a GPU',
        'No: neural networks aren’t machine learning',
      ],
      answer: 0,
      hint: 'ML is the bigger circle.',
      explain: 'Neural networks are one family inside ML. Linear regression, logistic regression and decision trees are ML too.',
    },
    {
      kind: 'info',
      title: 'How we got here',
      body:
        '- **1958**: the **perceptron**, a single artificial neuron that learns.\n' +
        '- **1969**: Minsky and Papert show a single perceptron can’t learn **XOR**. Funding dries up: an “AI winter”.\n' +
        '- **1986**: **backpropagation** makes it practical to train networks with hidden layers, which can learn XOR.\n' +
        '- **2012**: **AlexNet**, a deep network trained on GPUs, wins the ImageNet image contest by a wide margin. Deep learning takes off.\n' +
        '- **2017**: the **transformer** architecture (“Attention Is All You Need”).\n' +
        '- **2020s**: **large language models** built on transformers, like GPT and Claude.',
    },
    {
      kind: 'order',
      prompt: 'Put these milestones in order, earliest first.',
      items: ['The perceptron', 'Backpropagation', 'AlexNet wins ImageNet', 'The transformer', 'Large language models'],
      hint: 'The perceptron came in the 1950s; LLMs are the 2020s.',
      explain: '1958 perceptron, 1986 backprop, 2012 AlexNet, 2017 transformer, 2020s LLMs.',
    },
    {
      kind: 'choice',
      prompt: 'What problem did a single perceptron famously fail to solve in 1969?',
      options: ['XOR', 'Adding two numbers', 'Recognising faces', 'Translating text'],
      answer: 0,
      hint: 'A simple logic function: true when exactly one input is true.',
      explain: 'A single perceptron draws one straight line, and XOR can’t be split by one line. Hidden layers, trained with backprop, fixed this.',
    },
    {
      kind: 'choice',
      prompt: 'Where does a large language model like Claude sit?',
      options: ['Inside deep learning, so inside all four circles', 'In AI but outside ML', 'In ML but not neural networks', 'Outside all four'],
      answer: 0,
      hint: 'It is a transformer: a neural network with very many layers.',
      explain: 'An LLM is a deep transformer network, so it is deep learning, which sits inside neural networks, ML and AI.',
    },
    {
      kind: 'info',
      title: 'Where this course goes',
      body:
        'You’ve got the map. The rest of this course walks it in order: the four ways to learn, the maths, the line that learns, logistic regression, then neural networks and backpropagation, all by hand.',
    },
  ],
  practice: [
    {
      id: 'ag1l5-p1',
      kind: 'choice',
      prompt: 'What makes a neural network “deep”?',
      options: ['Many layers', 'Being trained on a GPU', 'Having one neuron', 'Using hand-written rules'],
      answer: 0,
      hint: 'Deep refers to the structure of the network.',
      explain: 'Deep learning means neural networks with many layers stacked on top of each other.',
    },
    {
      id: 'ag1l5-p2',
      kind: 'choice',
      prompt: 'Which statement is true?',
      options: ['All deep learning is machine learning', 'All machine learning is deep learning', 'All AI is machine learning', 'All machine learning uses neural networks'],
      answer: 0,
      hint: 'Deep learning is the innermost circle.',
      explain: 'DL sits inside ML, so all DL is ML. The other direction is false: plenty of ML isn’t deep.',
    },
    {
      id: 'ag1l5-p3',
      kind: 'input',
      variant: 'fill',
      prompt: 'In what year did AlexNet win the ImageNet contest?',
      answer: 2012,
      hint: 'Five years before the transformer (2017).',
      explain: 'AlexNet won in 2012, and its GPU-trained deep network started the deep learning boom.',
    },
    {
      id: 'ag1l5-p4',
      kind: 'choice',
      prompt: 'Which idea made it practical to train networks with hidden layers?',
      options: ['Backpropagation', 'The perceptron', 'Hand-written rules', 'The test set'],
      answer: 0,
      hint: 'It arrived in 1986.',
      explain: 'Backpropagation works out how to adjust every weight, including those in hidden layers. You’ll do it by hand in Section 10.',
    },
    {
      id: 'ag1l5-p5',
      kind: 'choice',
      prompt: 'What architecture are today’s large language models built on?',
      options: ['The transformer', 'The perceptron', 'Decision trees', 'Linear regression'],
      answer: 0,
      hint: 'Introduced in 2017 in “Attention Is All You Need”.',
      explain: 'LLMs are built on the transformer, which uses attention to relate every word to every other word.',
    },
  ],
  cards: [
    {
      id: 'ag1l5-c1',
      front: 'How do AI, ML, NN and DL relate?',
      back: 'AI ⊃ ML ⊃ NN ⊃ DL. ML learns from data, NNs are one kind of ML, and DL is NNs with many layers.',
    },
    {
      id: 'ag1l5-c2',
      front: 'Key milestones from perceptron to LLMs?',
      back: '1958 perceptron, 1969 XOR and AI winter, 1986 backprop, 2012 AlexNet, 2017 transformer, 2020s LLMs.',
    },
  ],
};
