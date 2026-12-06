import { useCallback, useEffect, useMemo, useState } from 'react';
import { Inline, RichText } from '../components/RichText';
import { ExerciseView } from '../exercises/ExerciseView';
import type { Phase } from '../exercises/types';
import { findLesson } from '../lib/course';
import { grade, isReady, type Answer } from '../lib/grading';
import * as P from '../lib/progress';
import { formatPercent, readiness } from '../lib/readiness';
import { plural } from '../lib/text';
import { navigate } from '../router';
import { useProgress } from '../state/ProgressContext';
import type { GradedStep, Lesson } from '../types';

interface QueueItem {
  index: number;
  retry: boolean;
}

interface Summary {
  xp: number;
  accuracy: number;
  newCards: number;
  streak: number;
  readinessBefore: number;
  readinessAfter: number;
}

export function LessonScreen({ lessonId }: { lessonId: string }) {
  const lesson = findLesson(lessonId);

  if (!lesson) {
    return (
      <div className="screen center-screen">
        <p>Lesson not found.</p>
        <button type="button" className="btn btn-primary" onClick={() => navigate({ name: 'path' })}>
          Back to the path
        </button>
      </div>
    );
  }
  return <LessonRunner key={lesson.id} lesson={lesson} />;
}

function LessonRunner({ lesson }: { lesson: Lesson }) {
  const { progress, today, completeLesson } = useProgress();
  const [queue, setQueue] = useState<QueueItem[]>(() => lesson.steps.map((_, index) => ({ index, retry: false })));
  const [pos, setPos] = useState(0);
  const [phase, setPhase] = useState<Phase>('answering');
  const [answer, setAnswer] = useState<Answer | undefined>(undefined);
  const [attempts, setAttempts] = useState(0);
  const [xp, setXp] = useState(0);
  const [firstTry, setFirstTry] = useState(0);
  const [summary, setSummary] = useState<Summary | null>(null);

  const item = queue[pos];
  const step = lesson.steps[item.index];
  const graded = step.kind !== 'info';
  const gradedCount = useMemo(() => lesson.steps.filter((s) => s.kind !== 'info').length, [lesson]);
  const onAnswer = useCallback((a: Answer) => setAnswer(a), []);
  const done = phase === 'correct' || phase === 'revealed';
  const ready = graded && isReady(step as GradedStep, answer);

  const finish = useCallback(() => {
    const result = { xp, accuracy: gradedCount === 0 ? 1 : firstTry / gradedCount };
    const after = P.completeLesson(progress, lesson, result, today);
    setSummary({
      xp: result.xp + P.XP.lessonBonus,
      accuracy: result.accuracy,
      newCards: lesson.cards.filter((c) => !progress.cards[c.id]).length,
      streak: P.currentStreak(after, today),
      readinessBefore: readiness(progress),
      readinessAfter: readiness(after),
    });
    completeLesson(lesson, result);
  }, [xp, firstTry, gradedCount, progress, lesson, today, completeLesson]);

  const next = useCallback(() => {
    if (pos + 1 >= queue.length) {
      finish();
      return;
    }
    setPos(pos + 1);
    setPhase('answering');
    setAnswer(undefined);
    setAttempts(0);
  }, [pos, queue.length, finish]);

  const check = useCallback(() => {
    if (!graded || !ready || answer === undefined) return;
    const gs = step as GradedStep;
    if (grade(gs, answer)) {
      const clean = attempts === 0 && !item.retry;
      setXp((v) => v + (clean ? P.XP.firstTry : P.XP.afterHint));
      if (clean) setFirstTry((v) => v + 1);
      setPhase('correct');
      return;
    }
    setAttempts((a) => a + 1);
    if (gs.kind === 'line-fit' || phase === 'answering') {
      setPhase('retry');
      return;
    }
    setPhase('revealed');
    if (!item.retry) setQueue((q) => [...q, { index: item.index, retry: true }]);
  }, [graded, ready, answer, step, attempts, item, phase]);

  const reveal = useCallback(() => setPhase('revealed'), []);

  const primary = !graded || done ? next : check;

  // Enter checks or continues, unless a button has focus (it handles Enter itself).
  // Answer options are the exception: picking one and pressing Enter should check it.
  useEffect(() => {
    if (summary) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target;
      if (e.key !== 'Enter' || (t instanceof HTMLButtonElement && !t.classList.contains('option'))) return;
      e.preventDefault();
      primary();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [primary, summary]);

  if (summary) return <LessonComplete lesson={lesson} summary={summary} />;

  const exit = () => {
    if (pos === 0 || window.confirm('Leave this lesson? Your answers in it won’t be saved.')) navigate({ name: 'path' });
  };
  const progressPct = ((pos + (done || !graded ? 1 : 0)) / queue.length) * 100;

  return (
    <div className="screen lesson-screen">
      <header className="lesson-header">
        <button type="button" className="icon-btn" aria-label="Leave lesson" onClick={exit}>
          ✕
        </button>
        <div className="bar" aria-label="Lesson progress">
          <div className="bar-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </header>

      <main className="lesson-body">
        {item.retry && <div className="eyebrow eyebrow-retry">Let’s try this one again</div>}
        <ExerciseView key={pos} step={step} answer={answer} onAnswer={onAnswer} phase={phase} />
      </main>

      <footer className={`lesson-footer phase-${graded ? phase : 'info'}`}>
        <div className="footer-inner">
          {graded && phase === 'retry' && (
            <div className="feedback">
              <strong>Not quite.</strong> <Inline text={(step as GradedStep).hint} />
            </div>
          )}
          {graded && phase === 'correct' && (
            <div className="feedback">
              <strong>{attempts === 0 && !item.retry ? 'Correct!' : 'Got it!'}</strong>
              <RichText text={(step as GradedStep).explain} />
            </div>
          )}
          {graded && phase === 'revealed' && (
            <div className="feedback">
              <strong>Here’s how it works.</strong>
              <RichText text={(step as GradedStep).explain} />
              {step.kind !== 'line-fit' && !item.retry && <p className="muted">You’ll see this one again at the end.</p>}
            </div>
          )}
          <div className="footer-actions">
            {graded && phase === 'retry' && step.kind === 'line-fit' && attempts >= 2 && (
              <button type="button" className="btn btn-ghost" onClick={reveal}>
                Show me
              </button>
            )}
            <button type="button" className="btn btn-primary" disabled={graded && !done && !ready} onClick={primary}>
              {!graded || done ? 'Continue' : phase === 'retry' ? 'Check again' : 'Check'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LessonComplete({ lesson, summary }: { lesson: Lesson; summary: Summary }) {
  return (
    <div className="screen complete-screen">
      <div className="complete-badge" aria-hidden>
        🎉
      </div>
      <h1>Lesson complete!</h1>
      <p className="muted">{lesson.title}</p>
      <div className="tiles">
        <div className="tile tile-xp">
          <span className="tile-label">XP earned</span>
          <span className="tile-value">+{summary.xp}</span>
        </div>
        <div className="tile tile-acc">
          <span className="tile-label">First-try accuracy</span>
          <span className="tile-value">{Math.round(summary.accuracy * 100)}%</span>
        </div>
        <div className="tile tile-streak">
          <span className="tile-label">Streak</span>
          <span className="tile-value">🔥 {summary.streak}</span>
        </div>
      </div>
      <div className="complete-notes">
        {summary.newCards > 0 && (
          <p>
            <strong>{plural(summary.newCards, 'new interview flashcard')}.</strong> Your first review is tomorrow.
          </p>
        )}
        <p>
          Job readiness: {formatPercent(summary.readinessBefore)} → <strong>{formatPercent(summary.readinessAfter)}</strong>
        </p>
      </div>
      <button type="button" className="btn btn-primary btn-wide" onClick={() => navigate({ name: 'path' })}>
        Continue
      </button>
    </div>
  );
}
