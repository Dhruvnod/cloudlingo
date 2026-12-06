// Course content types. Lessons are plain data, so adding a unit means
// writing a content file, not changing the lesson engine.

export type SkillId =
  | 'production'
  | 'llms'
  | 'python'
  | 'agents'
  | 'system-design'
  | 'communication'
  | 'customers'
  | 'evals'
  | 'apis'
  | 'statistics'
  | 'cloud'
  | 'pytorch'
  | 'rag'
  | 'fine-tuning'
  | 'monitoring'
  | 'prompting'
  | 'typescript'
  | 'embeddings'
  | 'data-pipelines'
  | 'testing'
  | 'classical-ml'
  | 'guardrails'
  | 'deep-learning'
  | 'llm-frameworks'
  | 'docker'
  | 'dsa'
  | 'transformers'
  | 'sql';

/** A data point [x, y]. */
export type Pt = [number, number];
/** An axis range [min, max]. */
export type Range = [number, number];
/** A slider range [min, max, step]. */
export type SliderRange = [number, number, number];
/** A straight line y = w·x + b. */
export interface Line {
  w: number;
  b: number;
}

export type Figure =
  | {
      kind: 'scatter';
      points?: Pt[];
      line?: Line;
      residuals?: boolean;
      xRange: Range;
      yRange: Range;
      xLabel?: string;
      yLabel?: string;
    }
  | {
      /** Loss (MSE) of `points` as a function of w, with b held fixed. */
      kind: 'loss-curve';
      points: Pt[];
      b: number;
      wRange: Range;
      marker?: number;
      tangent?: boolean;
    };

/** Shared fields for anything shown above the answer area. */
interface Shown {
  tex?: string;
  code?: string;
  figure?: Figure;
}

/** A short explanation card. Not graded. */
export interface InfoStep extends Shown {
  kind: 'info';
  title?: string;
  body: string;
}

interface Graded {
  prompt: string;
  /** Shown after the first wrong answer. */
  hint: string;
  /** Shown once the step is answered or revealed. */
  explain: string;
}

export interface ChoiceStep extends Graded, Shown {
  kind: 'choice';
  options: string[];
  /** Index into `options`. Options are shuffled when shown. */
  answer: number;
}

export interface InputStep extends Graded, Shown {
  kind: 'input';
  /** 'predict' shows code and asks what it prints. */
  variant: 'fill' | 'predict';
  /** A number, or a list of accepted text answers. */
  answer: number | string[];
  tolerance?: number;
  unit?: string;
}

export interface OrderStep extends Graded {
  kind: 'order';
  /** Items in the correct order. They are shuffled when shown. */
  items: string[];
  mono?: boolean;
}

export interface LineFitStep extends Graded {
  kind: 'line-fit';
  /**
   * match: set the sliders to `target`.
   * fit: move the line until MSE on `points` is at most `maxLoss`.
   * descend: press Step to run gradient descent until MSE is at most `maxLoss`.
   */
  mode: 'match' | 'fit' | 'descend';
  /** Names for the slope and intercept, e.g. ['m', 'c']. Defaults to ['w', 'b']. */
  labels?: [string, string];
  points?: Pt[];
  target?: Line;
  tolerance?: number;
  maxLoss?: number;
  maxSteps?: number;
  learningRates?: number[];
  /** For descend: the run that the "Show me" button replays. */
  solution?: { lr: number; steps: number };
  start?: Line;
  wRange: SliderRange;
  bRange: SliderRange;
  xRange: Range;
  yRange: Range;
  xLabel?: string;
  yLabel?: string;
  showLoss?: boolean;
  showResiduals?: boolean;
}

export type GradedStep = ChoiceStep | InputStep | OrderStep | LineFitStep;
export type Step = InfoStep | GradedStep;

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

/** A question for practice mode. It never appears in the lesson itself. */
export type PracticeQuestion = (ChoiceStep | InputStep | OrderStep) & { id: string };

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  /** Points toward each job skill (100 = fully covered by the course). */
  skills: Partial<Record<SkillId, number>>;
  steps: Step[];
  /** Extra questions for the subject's practice mode. */
  practice: PracticeQuestion[];
  cards: Flashcard[];
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  /** Small label above the title, e.g. "Section 05". Defaults to "Unit N". */
  kicker?: string;
  kind: 'lessons' | 'project';
  /** Empty while the unit is still being written. */
  lessons: Lesson[];
}

export interface Stage {
  id: string;
  number: number;
  title: string;
  description: string;
  /** Small label above the title. Defaults to "Stage N". */
  kicker?: string;
  units: Unit[];
}

/** A course is a separate path on the Learn screen. Units can be shared between courses. */
export interface Course {
  id: string;
  title: string;
  /** Short name for the course switch. */
  short: string;
  description: string;
  stages: Stage[];
}

// Learner progress, saved in the browser.

export interface CardState {
  /** Leitner box: 0 = new or just missed, up to the last interval. */
  box: number;
  /** Day key (YYYY-MM-DD) when the card is next due. */
  due: string;
}

export interface LessonRecord {
  completedAt: string;
  bestAccuracy: number;
  times: number;
}

export interface PracticeRecord {
  seen: number;
  right: number;
  /** Whether the latest attempt was right first time. */
  lastRight: boolean;
}

export interface Progress {
  version: 1;
  xp: number;
  xpByDay: Record<string, number>;
  streak: number;
  longestStreak: number;
  lastActiveDay: string | null;
  dailyGoal: number;
  lessons: Record<string, LessonRecord>;
  cards: Record<string, CardState>;
  /** Practice-mode history, by question id. */
  practice: Record<string, PracticeRecord>;
}
