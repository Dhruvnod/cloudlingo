import { useCallback, useEffect, useState } from 'react';
import { Inline, RichText } from '../components/RichText';
import { ExerciseView } from '../exercises/ExerciseView';
import type { Phase } from '../exercises/types';
import { findUnit } from '../lib/course';
import { grade, isReady, type Answer } from '../lib/grading';
import { pickPractice, practicePool, SESSION_SIZES, unitStrength } from '../lib/practice';
import * as P from '../lib/progress';
import { plural } from '../lib/text';
import { navigate } from '../router';
import { useProgress } from '../state/ProgressContext';
import type { PracticeQuestion, Unit } from '../types';

interface Result {
  id: string;
  right: boolean;
}

export function PracticeScreen({ unitId }: { unitId: string }) {
  const unit = findUnit(unitId);
  const [session, setSession] = useState<{ questions: PracticeQuestion[]; run: number } | null>(null);

  if (!unit || unit.lessons.length === 0) {
    return (
      <div className="screen center-screen">
        <p>{unit ? 'This subject has no lessons yet.' : 'Subject not found.'}</p>
        <button type="button" className="btn btn-primary" onClick={() => navigate({ name: 'path' })}>
          Back to the path
        </button>
      </div>
    );
  }
  if (!session) {
    return <PracticeSetup unit={unit} onStart={(questions) => setSession({ questions, run: Date.now() })} />;
  }
  return <PracticeRunner key={session.run} unit={unit} questions={session.questions} onAgain={() => setSession(null)} />;
}

function PracticeSetup({ unit, onStart }: { unit: Unit; onStart: (q: PracticeQuestion[]) => void }) {
  const { progress } = useProgress();
  const finished = unit.lessons.filter((l) => progress.lessons[l.id]).length;
  const [includeAll, setIncludeAll] = useState(finished === 0);
  const pool = practicePool(unit, progress, includeAll || finished === 0);
  const [size, setSize] = useState(SESSION_SIZES[1]);
  const count = Math.min(size, pool.length);
  const strength = unitStrength(unit, progress);

  return (
    <div className="screen">
      <header className="practice-top">
        <button type="button" className="icon-btn" aria-label="Back to the path" onClick={() => navigate({ name: 'path' })}>
          ✕
        </button>
        <span className="eyebrow">Practice</span>
      </header>

      <h1 className="screen-title">{unit.title}</h1>
      <p className="muted">
        A mixed quiz from this subject only. Questions you missed last time come up more often. It never changes what you can open.
      </p>

      <section className="card practice-strength">
        <div className="goal-head">
          <span>Strength</span>
          <span className="muted">{Math.round(strength * 100)}%</span>
        </div>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${strength * 100}%` }} />
        </div>
        <p className="muted">The share of this subject’s practice questions you got right the last time you saw them.</p>
      </section>

      <section className="card practice-options">
        <div className="practice-option">
          <span>Questions</span>
          <div className="segmented" role="group" aria-label="Number of questions">
            {SESSION_SIZES.map((n) => (
              <button key={n} type="button" className={size === n ? 'is-active' : ''} aria-pressed={size === n} onClick={() => setSize(n)}>
                {n}
              </button>
            ))}
          </div>
        </div>
        {finished > 0 && finished < unit.lessons.length && (
          <label className="practice-option practice-check">
            <input type="checkbox" checked={includeAll} onChange={(e) => setIncludeAll(e.target.checked)} />
            <span>Include lessons I haven’t done yet</span>
          </label>
        )}
        <p className="muted">
          {finished === 0
            ? `You haven’t done any lessons in this subject yet, so this tests you cold on all ${plural(pool.length, 'question')}.`
            : includeAll
              ? `Drawing from all ${plural(pool.length, 'question')} in this subject.`
              : `Drawing from ${plural(pool.length, 'question')} in the ${plural(finished, 'lesson')} you’ve finished.`}
          {count < size && ` That’s fewer than ${size}, so you’ll get all of them.`}
        </p>
      </section>

      <button type="button" className="btn btn-primary btn-wide" disabled={count === 0} onClick={() => onStart(pickPractice(pool, progress, count))}>
        Start {plural(count, 'question')}
      </button>
    </div>
  );
}

function PracticeRunner({ unit, questions, onAgain }: { unit: Unit; questions: PracticeQuestion[]; onAgain: () => void }) {
  const { progress, today, completePractice } = useProgress();
  const [pos, setPos] = useState(0);
  const [phase, setPhase] = useState<Phase>('answering');
  const [answer, setAnswer] = useState<Answer | undefined>(undefined);
  const [results, setResults] = useState<Result[]>([]);
  const [summary, setSummary] = useState<{ right: number; xp: number; before: number; after: number } | null>(null);

  const q = questions[pos];
  const done = phase === 'correct' || phase === 'revealed';
  const ready = isReady(q, answer);
  const onAnswer = useCallback((a: Answer) => setAnswer(a), []);

  const check = useCallback(() => {
    if (!ready || answer === undefined) return;
    if (grade(q, answer)) {
      setResults((r) => [...r, { id: q.id, right: phase === 'answering' }]);
      setPhase('correct');
    } else if (phase === 'answering') {
      setPhase('retry');
    } else {
      setResults((r) => [...r, { id: q.id, right: false }]);
      setPhase('revealed');
    }
  }, [ready, answer, q, phase]);

  const next = useCallback(() => {
    if (pos + 1 < questions.length) {
      setPos(pos + 1);
      setPhase('answering');
      setAnswer(undefined);
      return;
    }
    const after = P.completePractice(progress, results, today);
    setSummary({
      right: results.filter((r) => r.right).length,
      xp: P.practiceXp(results),
      before: unitStrength(unit, progress),
      after: unitStrength(unit, after),
    });
    completePractice(results);
  }, [pos, questions.length, progress, results, unit, today, completePractice]);

  const primary = done ? next : check;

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

  if (summary) {
    return (
      <div className="screen complete-screen">
        <div className="complete-badge" aria-hidden>
          💪
        </div>
        <h1>Practice done!</h1>
        <p className="muted">{unit.title}</p>
        <div className="tiles">
          <div className="tile tile-xp">
            <span className="tile-label">XP earned</span>
            <span className="tile-value">+{summary.xp}</span>
          </div>
          <div className="tile tile-acc">
            <span className="tile-label">Right first time</span>
            <span className="tile-value">
              {summary.right} / {questions.length}
            </span>
          </div>
        </div>
        <div className="complete-notes">
          <p>
            Strength: {Math.round(summary.before * 100)}% → <strong>{Math.round(summary.after * 100)}%</strong>
          </p>
          {summary.right < questions.length && <p className="muted">The ones you missed will come up more often next time.</p>}
        </div>
        <button type="button" className="btn btn-primary btn-wide" onClick={onAgain}>
          Practise again
        </button>
        <button type="button" className="btn btn-ghost btn-wide" onClick={() => navigate({ name: 'path' })}>
          Back to the path
        </button>
      </div>
    );
  }

  const exit = () => {
    if (pos === 0 || window.confirm('Stop practising? This session won’t be saved.')) navigate({ name: 'path' });
  };

  return (
    <div className="screen lesson-screen">
      <header className="lesson-header">
        <button type="button" className="icon-btn" aria-label="Stop practising" onClick={exit}>
          ✕
        </button>
        <div className="bar" aria-label="Practice progress">
          <div className="bar-fill" style={{ width: `${((pos + (done ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
      </header>

      <main className="lesson-body">
        <div className="eyebrow">
          Practice · {pos + 1} of {questions.length}
        </div>
        <ExerciseView key={pos} step={q} answer={answer} onAnswer={onAnswer} phase={phase} />
      </main>

      <footer className={`lesson-footer phase-${phase}`}>
        <div className="footer-inner">
          {phase === 'retry' && (
            <div className="feedback">
              <strong>Not quite.</strong> <Inline text={q.hint} />
            </div>
          )}
          {phase === 'correct' && (
            <div className="feedback">
              <strong>{results[results.length - 1]?.right ? 'Correct!' : 'Got it!'}</strong>
              <RichText text={q.explain} />
            </div>
          )}
          {phase === 'revealed' && (
            <div className="feedback">
              <strong>Here’s how it works.</strong>
              <RichText text={q.explain} />
            </div>
          )}
          <div className="footer-actions">
            <button type="button" className="btn btn-primary" disabled={!done && !ready} onClick={primary}>
              {done ? 'Continue' : phase === 'retry' ? 'Check again' : 'Check'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
