import type { Lesson } from '../../../types';

const TRAINING_PROGRAM = `xs = [1, 2, 3, 4, 5, 6, 7, 8]          # distance (km)
ys = [15, 17, 23, 25, 31, 33, 38, 43]  # time (min)
w, b = 0.0, 0.0
lr = 0.02                              # learning rate

for step in range(1000):
    dw = db = 0.0
    for x, y in zip(xs, ys):
        error = (w * x + b) - y        # prediction - actual
        dw += 2 * error * x / len(xs)
        db += 2 * error / len(xs)
    w -= lr * dw                       # step downhill
    b -= lr * db

print(round(w, 1), round(b, 1))`;

const SKLEARN = `from sklearn.linear_model import LinearRegression

X = [[x] for x in xs]
model = LinearRegression().fit(X, ys)
print(model.coef_, model.intercept_)   # about 4.01 and 10.07`;

export const lesson6: Lesson = {
  id: 'u1l6',
  title: 'Code it',
  summary: 'Read and complete the training loop in Python.',
  skills: { python: 8, 'classical-ml': 5 },
  steps: [
    {
      kind: 'info',
      title: 'The whole thing in Python',
      body: 'Here’s everything you’ve learned so far, in about a dozen lines of Python. It trains the delivery model with gradient descent.',
      code: TRAINING_PROGRAM,
    },
    {
      kind: 'input',
      variant: 'predict',
      prompt: 'What does this print?',
      code: 'w, b = 4, 10\nx = 5\nprint(w * x + b)',
      answer: 30,
      hint: 'It’s the delivery model for a 5 km order.',
      explain: '$4 \\times 5 + 10 = 30$.',
    },
    {
      kind: 'input',
      variant: 'predict',
      prompt: 'What does this print?',
      code: 'w, b = 4, 10\npred = w * 3 + b\nactual = 25\nerror = pred - actual\nprint(error ** 2)',
      answer: 9,
      hint: '`pred` is 22. In Python, `**` means “to the power of”.',
      explain: '`pred` is 22, so `error` is $22 - 25 = -3$, and $(-3)^2 = 9$. That’s one squared error.',
    },
    {
      kind: 'choice',
      prompt: 'Fill in the blank so this line updates $w$ correctly.',
      code: 'w -= lr * ____',
      options: ['`dw`', '`db`', '`error`', '`w`'],
      answer: 0,
      hint: 'Each parameter uses its own gradient.',
      explain: '$w$ is updated with its own gradient, `dw`. $b$ uses `db`.',
    },
    {
      kind: 'input',
      variant: 'predict',
      prompt: 'What does this print?',
      code: 'w = 2.0\nlr = 0.1\ndw = 5.0\nw -= lr * dw\nprint(w)',
      answer: 1.5,
      hint: '`w -= x` means `w = w - x`.',
      explain: '$2.0 - 0.1 \\times 5.0 = 1.5$.',
    },
    {
      kind: 'order',
      prompt: 'Put these lines in order to make one update from a single data point.',
      items: ['pred = w * x + b', 'error = pred - y', 'dw = 2 * error * x', 'w = w - lr * dw'],
      mono: true,
      hint: 'Each line uses a variable made by the line before it.',
      explain: 'Predict, measure the error, compute the gradient, update. The same loop as before, now in code.',
    },
    {
      kind: 'choice',
      prompt: 'In the training program, what does `range(1000)` control?',
      code: TRAINING_PROGRAM,
      options: [
        'How many gradient descent steps to take',
        'How many data points there are',
        'The learning rate',
        'The biggest allowed loss',
      ],
      answer: 0,
      hint: 'It’s the outer loop. Each pass makes one update to $w$ and $b$.',
      explain: 'Each pass through the outer loop is one step downhill, so the program takes 1000 steps.',
    },
    {
      kind: 'input',
      variant: 'fill',
      prompt: 'The training program prints `4.0 10.1`. What time does the model predict for a **10 km** delivery?',
      answer: 50.1,
      tolerance: 0.15,
      unit: 'min',
      hint: 'time = $w \\times 10 + b$, with $w = 4.0$ and $b = 10.1$',
      explain: '$4.0 \\times 10 + 10.1 = 50.1$ minutes.',
    },
    {
      kind: 'info',
      title: 'In real jobs',
      body:
        'You’ll rarely write this loop by hand. Libraries such as scikit-learn do it in a few lines, like below.\n\n' +
        'But interviewers often ask you to write it from scratch, and now you can.',
      code: SKLEARN,
    },
    {
      kind: 'choice',
      prompt: 'Does scikit-learn’s `LinearRegression` use gradient descent?',
      options: [
        'No, it solves for the best line directly',
        'Yes, always with a learning rate of 0.01',
        'Yes, but only for small data',
        'No, it guesses randomly',
      ],
      answer: 0,
      hint: 'For a straight line, there’s an exact formula for the best $w$ and $b$.',
      explain:
        'It uses least squares, an exact formula. Gradient descent is what you need when no exact formula exists, as in neural networks.',
    },
  ],
  practice: [
    {
      id: 'u1l6-p1',
      kind: 'input',
      variant: 'predict',
      prompt: 'What does this print?',
      code: 'w, b = 3, 2\nprint(w * 4 + b)',
      answer: 14,
      hint: 'Work out `3 * 4`, then add `b`.',
      explain: '$3 \\times 4 + 2 = 14$.',
    },
    {
      id: 'u1l6-p2',
      kind: 'input',
      variant: 'predict',
      prompt: 'What does this print?',
      code: 'pred, actual = 10, 13\nerror = pred - actual\nprint(error)',
      answer: -3,
      hint: 'Prediction minus actual.',
      explain: '$10 - 13 = -3$.',
    },
    {
      id: 'u1l6-p3',
      kind: 'input',
      variant: 'predict',
      prompt: 'What does this print?',
      code: 'b = 5.0\nlr = 0.5\ndb = -2.0\nb -= lr * db\nprint(b)',
      answer: 6,
      hint: '`b -= x` means `b = b - x`, and `lr * db` is negative.',
      explain: '$5.0 - 0.5 \\times (-2.0) = 6.0$.',
    },
    {
      id: 'u1l6-p4',
      kind: 'input',
      variant: 'predict',
      prompt: 'What does this print?',
      code: 'errors = [1, -3]\nprint(sum(e ** 2 for e in errors) / len(errors))',
      answer: 5,
      hint: 'It squares each error, adds them, then divides by how many there are.',
      explain: '$(1 + 9) \\div 2 = 5.0$. That’s the MSE in one line of Python.',
    },
    {
      id: 'u1l6-p5',
      kind: 'choice',
      prompt: 'In the training program, what does each pass of `for x, y in zip(xs, ys):` give you?',
      options: ['One distance and its matching time', 'All the distances at once', 'The current weight and bias', 'One gradient descent step'],
      answer: 0,
      hint: '`zip` pairs up the two lists item by item.',
      explain: '`zip` walks both lists together, so each pass gets one data point: a distance and its time.',
    },
  ],
  cards: [
    {
      id: 'u1l6-c1',
      front: 'Write the gradients of MSE for $y = wx + b$.',
      back: '$\\frac{\\partial L}{\\partial w} = \\frac{2}{n}\\sum(\\hat{y} - y)\\,x$ and $\\frac{\\partial L}{\\partial b} = \\frac{2}{n}\\sum(\\hat{y} - y)$.',
    },
    {
      id: 'u1l6-c2',
      front: 'Does scikit-learn’s LinearRegression use gradient descent?',
      back: 'No. It solves least squares directly. Gradient descent is used when there’s no exact solution, such as for neural networks.',
    },
  ],
};
