import type { Lesson } from '../../../types';

export const lesson5: Lesson = {
  id: 'ag2l5',
  title: 'Reinforcement learning',
  summary: 'Learning from reward: the five key words, one Q-learning update by hand, and choosing a paradigm.',
  skills: { 'classical-ml': 3, agents: 2 },
  steps: [
    {
      kind: 'info',
      title: 'Nobody gives the right answer',
      body:
        'In **reinforcement learning (RL)** an **agent** acts in an **environment**. After each action it gets a new situation and a **reward**: a single number saying how good that was.\n\n' +
        'It learns by trial and error which actions lead to the most reward over time.',
    },
    {
      kind: 'info',
      title: 'Five words',
      body:
        '| Word | Symbol | Meaning |\n' +
        '|---|---|---|\n' +
        '| State | $s$ | what the agent can see right now |\n' +
        '| Action | $a$ | what it can do right now |\n' +
        '| Reward | $r$ | a score that arrives after acting |\n' +
        '| Policy | $\\pi$ | its strategy: which action in which state |\n' +
        '| Value | $Q(s, a)$ | total future reward it expects from doing $a$ in $s$ |',
    },
    {
      kind: 'choice',
      prompt: 'In a chess-playing agent, what is the **state**?',
      options: ['The current position of the pieces', 'Moving a knight', '+1 for a win', 'Its strategy for every position'],
      answer: 0,
      hint: 'The state is what the agent can see.',
      explain: 'The board position is the state. Moving a knight is an action, +1 is a reward, and the strategy is the policy.',
    },
    {
      kind: 'info',
      title: 'The Q-learning update',
      body:
        'After acting, the agent updates its estimate:\n\n' +
        '$Q(s,a) \\leftarrow Q(s,a) + \\alpha\\,[\\,r + \\gamma \\max Q(s\', a\') - Q(s,a)\\,]$\n\n' +
        '- The bracket is the **surprise**: what actually happened minus what it expected.\n' +
        '- $\\alpha$ is the learning rate: how far to move toward the surprise.\n' +
        '- $\\gamma$ (between 0 and 1) is how much it cares about future reward.\n\n' +
        'It’s gradient descent on surprise.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt:
        '$Q(s,a) = 2$, reward $r = 1$, $\\gamma = 0.9$, and the best $Q$ in the next state is 4. What is the **target**, $r + \\gamma \\max Q(s\',a\')$?',
      answer: 4.6,
      tolerance: 0.001,
      hint: '$1 + 0.9 \\times 4$.',
      explain: '$1 + 3.6 = 4.6$. The agent expected 2 but now sees 4.6 is achievable.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'With $\\alpha = 0.5$, what is the new $Q(s,a)$? (Old $Q$ = 2, target = 4.6.)',
      answer: 3.3,
      tolerance: 0.001,
      hint: 'New $Q$ = old $Q$ + $\\alpha \\times$ (target − old $Q$).',
      explain: 'Surprise = $4.6 - 2 = 2.6$. New $Q = 2 + 0.5 \\times 2.6 = 3.3$. It moved halfway toward the target.',
    },
    {
      kind: 'choice',
      prompt: 'What happens if $\\gamma = 0$?',
      options: [
        'The agent only cares about the immediate reward',
        'The agent only cares about the distant future',
        'The agent stops learning',
        'Rewards are ignored',
      ],
      answer: 0,
      hint: 'Look at the $\\gamma \\max Q(s\',a\')$ term.',
      explain: 'With $\\gamma = 0$ the future term vanishes, so the target is just $r$: short-sighted.',
    },
    {
      kind: 'info',
      title: 'Choosing the paradigm',
      body:
        'Read your data before the algorithm list:\n\n' +
        '- Labels for **most** of the data → **supervised**\n' +
        '- Labels for only a **few percent** → **semi-supervised**\n' +
        '- **No labels**, want to explore or group → **unsupervised**\n' +
        '- No labels, but an **agent acting** in an environment → **reinforcement**\n\n' +
        'The rest of this course is supervised learning. But the loss, the gradient and backpropagation come back, in some form, in all four.',
    },
    {
      kind: 'choice',
      prompt: 'A warehouse robot must learn to pick items, getting a point each time one lands in the box. Which paradigm?',
      options: ['Reinforcement', 'Supervised', 'Unsupervised', 'Semi-supervised'],
      answer: 0,
      hint: 'An agent acting, and a reward afterwards.',
      explain: 'The robot acts and is rewarded. That’s reinforcement learning.',
    },
  ],
  practice: [
    {
      id: 'ag2l5-p1',
      kind: 'choice',
      prompt: 'In RL, what is a policy?',
      options: ['The strategy: which action to take in each state', 'The score after an action', 'What the agent can see', 'The learning rate'],
      answer: 0,
      hint: 'It tells the agent what to do.',
      explain: 'The policy $\\pi$ maps states to actions.',
    },
    {
      id: 'ag2l5-p2',
      kind: 'input',
      variant: 'fill',
      prompt: '$Q(s,a) = 0$, $r = 10$, $\\gamma = 0.9$, best next $Q = 0$, $\\alpha = 0.1$. What is the new $Q(s,a)$?',
      answer: 1,
      tolerance: 0.001,
      hint: 'Target $= 10 + 0.9 \\times 0 = 10$. Then move 10% of the way.',
      explain: 'Surprise = $10 - 0 = 10$. New $Q = 0 + 0.1 \\times 10 = 1$.',
    },
    {
      id: 'ag2l5-p3',
      kind: 'input',
      variant: 'fill',
      prompt: '$Q(s,a) = 5$, $r = 0$, $\\gamma = 0.8$, best next $Q = 5$, $\\alpha = 0.5$. What is the new $Q(s,a)$?',
      answer: 4.5,
      tolerance: 0.001,
      hint: 'Target $= 0 + 0.8 \\times 5 = 4$. The surprise is negative.',
      explain: 'Surprise = $4 - 5 = -1$. New $Q = 5 + 0.5 \\times (-1) = 4.5$. It expected too much, so $Q$ went down.',
    },
    {
      id: 'ag2l5-p4',
      kind: 'choice',
      prompt: 'What does the bracket in the Q-learning update measure?',
      options: [
        'The surprise: what happened minus what was expected',
        'The total reward so far',
        'The number of actions taken',
        'The learning rate',
      ],
      answer: 0,
      hint: 'It is target minus current estimate.',
      explain: '$r + \\gamma \\max Q(s\',a\') - Q(s,a)$ is the gap between the new evidence and the old guess.',
    },
    {
      id: 'ag2l5-p5',
      kind: 'choice',
      prompt: 'You have labels for 3% of a million customer emails. Which paradigm should you try?',
      options: ['Semi-supervised', 'Supervised only', 'Reinforcement', 'No ML at all'],
      answer: 0,
      hint: 'Labels for only a few percent.',
      explain: 'A small share labelled plus lots unlabelled is the semi-supervised case.',
    },
  ],
  cards: [
    {
      id: 'ag2l5-c1',
      front: 'The five RL words?',
      back: 'State s (what it sees), action a (what it does), reward r (score after acting), policy π (strategy), value Q(s, a) (expected future reward).',
    },
    {
      id: 'ag2l5-c2',
      front: 'Q-learning update?',
      back: "$Q(s,a) \\leftarrow Q(s,a) + \\alpha [r + \\gamma \\max Q(s',a') - Q(s,a)]$. Move toward the target by a fraction α of the surprise.",
    },
    {
      id: 'ag2l5-c3',
      front: 'Decision rule for choosing a paradigm?',
      back: 'Most data labelled → supervised. A few % labelled → semi-supervised. No labels, want groups → unsupervised. An agent acting for reward → reinforcement.',
    },
  ],
};
