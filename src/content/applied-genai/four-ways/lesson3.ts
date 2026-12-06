import type { Lesson, Pt } from '../../../types';

// Six customers as (spend, visits), from the lecture deck's worked example.
const CUSTOMERS: Pt[] = [
  [1, 1],
  [1.5, 2],
  [3, 4],
  [5, 7],
  [3.5, 5],
  [4.5, 5],
];
const AXES = { xRange: [0, 6] as [number, number], yRange: [0, 8] as [number, number], xLabel: 'spend', yLabel: 'visits' };

export const lesson3: Lesson = {
  id: 'ag2l3',
  title: 'k-means by hand',
  summary: 'Unsupervised learning: group six customers into two clusters, arithmetic included.',
  skills: { 'classical-ml': 5, statistics: 2 },
  steps: [
    {
      kind: 'info',
      title: 'No answer key',
      body:
        '**Unsupervised learning** gets inputs with no answers. It has to find structure by itself:\n\n' +
        '- **Clustering**: group similar samples (customer segments). k-means, DBSCAN.\n' +
        '- **Dimensionality reduction**: squeeze 100 columns into 2 (PCA, t-SNE).\n' +
        '- **Anomaly detection**: flag points that don’t fit (card fraud).\n' +
        '- **Association rules**: items bought together (shopping baskets).',
    },
    {
      kind: 'info',
      title: 'Six customers',
      body:
        'Each customer is (spend, visits):\n\n' +
        '| | A | B | C | D | E | F |\n' +
        '|---|---|---|---|---|---|---|\n' +
        '| spend | 1 | 1.5 | 3 | 5 | 3.5 | 4.5 |\n' +
        '| visits | 1 | 2 | 4 | 7 | 5 | 5 |\n\n' +
        'We want **k = 2** groups. **Step 1:** pick starting centres (centroids). Take $C_1 = A = (1, 1)$ and $C_2 = D = (5, 7)$.',
      figure: { kind: 'scatter', points: CUSTOMERS, ...AXES },
    },
    {
      kind: 'info',
      title: 'Step 2: nearest centroid',
      body:
        'Assign each point to its **nearest** centroid, using straight-line (Euclidean) distance:\n\n' +
        '$d = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$\n\n' +
        'For B = (1.5, 2): $d(B, C_1) = \\sqrt{0.5^2 + 1^2} = 1.12$ and $d(B, C_2) = \\sqrt{3.5^2 + 5^2} = 6.10$. B is closer to $C_1$, so it joins cluster 1.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'E = (3.5, 5) and $C_2$ = (5, 7). What is $d(E, C_2)$?',
      answer: 2.5,
      tolerance: 0.01,
      hint: '$\\sqrt{(3.5 - 5)^2 + (5 - 7)^2} = \\sqrt{1.5^2 + 2^2}$.',
      explain: '$\\sqrt{2.25 + 4} = \\sqrt{6.25} = 2.5$.',
    },
    {
      kind: 'choice',
      prompt: '$d(E, C_1) = 4.72$ and $d(E, C_2) = 2.5$. Which cluster does E join?',
      options: ['Cluster 2', 'Cluster 1', 'Both', 'Neither'],
      answer: 0,
      hint: 'Each point joins the nearest centroid.',
      explain: '2.5 is smaller than 4.72, so E joins cluster 2.',
    },
    {
      kind: 'info',
      title: 'After step 2',
      body:
        'Doing this for every point gives **cluster 1 = {A, B}** and **cluster 2 = {C, D, E, F}**.\n\n' +
        '(C is an exact tie: 3.61 from both centroids. The tie goes to cluster 2 here. Real code just picks one.)',
    },
    {
      kind: 'info',
      title: 'Step 3: move the centroids',
      body:
        'Move each centroid to the **mean** of its cluster.\n\n' +
        '$C_1 = \\left(\\frac{1 + 1.5}{2}, \\frac{1 + 2}{2}\\right) = (1.25, 1.5)$',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'Cluster 2 is C, D, E, F with spends 3, 5, 3.5 and 4.5. What is the **spend** of the new $C_2$?',
      answer: 4,
      tolerance: 0.001,
      hint: 'Add the four spends and divide by 4.',
      explain: '$(3 + 5 + 3.5 + 4.5) \\div 4 = 16 \\div 4 = 4.0$.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'Their visits are 4, 7, 5 and 5. What is the **visits** value of the new $C_2$?',
      answer: 5.25,
      tolerance: 0.001,
      hint: 'Add the four visit counts and divide by 4.',
      explain: '$(4 + 7 + 5 + 5) \\div 4 = 21 \\div 4 = 5.25$. So $C_2 = (4.0, 5.25)$.',
    },
    {
      kind: 'order',
      prompt: 'Put the k-means algorithm in order.',
      items: [
        'Choose k and pick starting centroids',
        'Assign each point to its nearest centroid',
        'Move each centroid to the mean of its points',
        'Repeat until no point changes cluster',
      ],
      hint: 'You need centroids before you can measure distance to them.',
      explain: 'Start, assign, update, repeat. That’s the whole algorithm.',
    },
    {
      kind: 'info',
      title: 'Worth remembering',
      body:
        '- **k is your choice**: it’s a hyperparameter. The elbow method or silhouette score help pick it.\n' +
        '- The result **depends on the starting centroids**.\n' +
        '- It always stops, but possibly at a poor answer.\n' +
        '- There’s no correct answer to compare with. k-means instead makes each cluster as **tight** as possible (it minimises the spread within clusters).',
    },
  ],
  practice: [
    {
      id: 'ag2l3-p1',
      kind: 'input',
      variant: 'fill',
      prompt: 'What is the distance from A = (1, 1) to D = (5, 7)? Give 2 decimal places.',
      answer: 7.21,
      tolerance: 0.01,
      hint: '$\\sqrt{(5 - 1)^2 + (7 - 1)^2} = \\sqrt{16 + 36}$.',
      explain: '$\\sqrt{52} \\approx 7.21$.',
    },
    {
      id: 'ag2l3-p2',
      kind: 'input',
      variant: 'fill',
      prompt: 'What is the distance from (0, 0) to (3, 4)?',
      answer: 5,
      tolerance: 0.001,
      hint: '$\\sqrt{3^2 + 4^2}$.',
      explain: '$\\sqrt{9 + 16} = \\sqrt{25} = 5$.',
    },
    {
      id: 'ag2l3-p3',
      kind: 'choice',
      prompt: 'Round 2 uses centroids $C_1 = (1.25, 1.5)$ and $C_2 = (4, 5.25)$. C = (3, 4) is 3.05 from $C_1$ and 1.60 from $C_2$. Where does C go?',
      options: ['Cluster 2', 'Cluster 1', 'It becomes a new cluster', 'It is removed'],
      answer: 0,
      hint: 'Nearest centroid wins.',
      explain: '1.60 is smaller than 3.05, so C stays in cluster 2. No tie this time.',
    },
    {
      id: 'ag2l3-p4',
      kind: 'input',
      variant: 'fill',
      prompt: 'A cluster has points (2, 6), (4, 2) and (6, 4). What is the **x** value of its centroid?',
      answer: 4,
      tolerance: 0.001,
      hint: 'Average the x values: $(2 + 4 + 6) \\div 3$.',
      explain: '$12 \\div 3 = 4$. (The y value is also 4.)',
    },
    {
      id: 'ag2l3-p5',
      kind: 'choice',
      prompt: 'In k-means, what kind of thing is k?',
      options: ['A hyperparameter you choose', 'A parameter it learns', 'The number of data points', 'The distance between centroids'],
      answer: 0,
      hint: 'Does the algorithm work it out, or do you set it?',
      explain: 'You choose k before running. Tools like the elbow method help, but k-means itself doesn’t learn it.',
    },
    {
      id: 'ag2l3-p6',
      kind: 'choice',
      prompt: 'Which task is anomaly detection?',
      options: ['Flagging card payments that don’t fit the usual pattern', 'Grouping customers into segments', 'Squeezing 100 columns into 2', 'Finding items bought together'],
      answer: 0,
      hint: 'Anomaly means “doesn’t fit”.',
      explain: 'Anomaly detection flags unusual points, like possible fraud. The others are clustering, dimensionality reduction and association rules.',
    },
  ],
  cards: [
    {
      id: 'ag2l3-c1',
      front: 'The k-means algorithm?',
      back: 'Pick k starting centroids. Assign each point to its nearest centroid. Move each centroid to its points’ mean. Repeat until nothing changes.',
    },
    {
      id: 'ag2l3-c2',
      front: 'Euclidean distance between (x₁, y₁) and (x₂, y₂)?',
      back: '$\\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$',
    },
    {
      id: 'ag2l3-c3',
      front: 'Four kinds of unsupervised learning?',
      back: 'Clustering, dimensionality reduction, anomaly detection, association rules.',
    },
  ],
};
