import { useState } from 'react';
import { TopBar } from '../components/Chrome';
import { RichText } from '../components/RichText';
import { CARDS } from '../lib/course';
import { daysBetween } from '../lib/dates';
import { dueCardIds, nextDueDay, XP } from '../lib/progress';
import { plural } from '../lib/text';
import { navigate } from '../router';
import { useProgress } from '../state/ProgressContext';

interface Session {
  ids: string[];
  mode: 'due' | 'practice';
  pos: number;
  flipped: boolean;
  knew: number;
}

function whenText(today: string, day: string): string {
  const d = daysBetween(today, day);
  if (d <= 0) return 'today';
  if (d === 1) return 'tomorrow';
  return `in ${d} days`;
}

export function ReviewScreen() {
  const { progress, today, reviewCard, practiceCard } = useProgress();
  const [session, setSession] = useState<Session | null>(null);
  const due = dueCardIds(progress, today).filter((id) => CARDS.has(id));
  const learned = Object.keys(progress.cards).filter((id) => CARDS.has(id));

  const start = (ids: string[], mode: Session['mode']) => setSession({ ids, mode, pos: 0, flipped: false, knew: 0 });

  if (session && session.pos < session.ids.length) {
    const entry = CARDS.get(session.ids[session.pos]);
    if (!entry) return null;
    const answer = (knew: boolean) => {
      if (session.mode === 'due') reviewCard(entry.card.id, knew);
      else practiceCard();
      setSession({ ...session, pos: session.pos + 1, flipped: false, knew: session.knew + (knew ? 1 : 0) });
    };
    return (
      <div className="screen">
        <TopBar />
        <div className="review-head">
          <span className="muted">
            {session.mode === 'due' ? 'Review' : 'Practice'} · card {session.pos + 1} of {session.ids.length}
          </span>
          <button type="button" className="btn btn-ghost btn-small" onClick={() => setSession(null)}>
            Stop
          </button>
        </div>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${(session.pos / session.ids.length) * 100}%` }} />
        </div>
        <article className="flashcard">
          <span className="eyebrow">Interview question · {entry.lesson.title}</span>
          <RichText className="flashcard-front" text={entry.card.front} />
          {session.flipped ? (
            <>
              <hr />
              <RichText className="flashcard-back" text={entry.card.back} />
            </>
          ) : (
            <p className="muted">Answer it out loud or in your head first, then check.</p>
          )}
        </article>
        <div className="review-actions">
          {session.flipped ? (
            <>
              <button type="button" className="btn btn-danger" onClick={() => answer(false)}>
                I missed it
              </button>
              <button type="button" className="btn btn-primary" onClick={() => answer(true)}>
                I knew it
              </button>
            </>
          ) : (
            <button type="button" className="btn btn-primary btn-wide" onClick={() => setSession({ ...session, flipped: true })}>
              Show answer
            </button>
          )}
        </div>
      </div>
    );
  }

  if (session) {
    const perCard = session.mode === 'due' ? XP.review : XP.practice;
    return (
      <div className="screen center-screen">
        <div className="complete-badge" aria-hidden>
          🃏
        </div>
        <h1>{session.mode === 'due' ? 'Review done!' : 'Practice done!'}</h1>
        <p>
          You knew {session.knew} of {session.ids.length} · +{session.ids.length * perCard} XP
        </p>
        {session.mode === 'due' && <p className="muted">Cards you knew come back later. Cards you missed come back tomorrow.</p>}
        <button type="button" className="btn btn-primary btn-wide" onClick={() => navigate({ name: 'path' })}>
          Back to learning
        </button>
      </div>
    );
  }

  const nextDay = nextDueDay(progress);
  return (
    <div className="screen">
      <TopBar />
      <h1 className="screen-title">Interview flashcards</h1>
      <p className="muted">
        Each lesson adds a few questions interviewers really ask. A card you miss comes back tomorrow; each time you know it, the gap
        grows to 3, 7, 14 and then 30 days.
      </p>
      {learned.length === 0 ? (
        <div className="card empty">
          <p>Finish a lesson to unlock your first flashcards.</p>
          <button type="button" className="btn btn-primary" onClick={() => navigate({ name: 'path' })}>
            Go to lessons
          </button>
        </div>
      ) : due.length > 0 ? (
        <div className="card">
          <p>
            <strong>{plural(due.length, 'card')}</strong> {due.length === 1 ? 'is' : 'are'} due for review.
          </p>
          <button type="button" className="btn btn-primary btn-wide" onClick={() => start(due, 'due')}>
            Start review
          </button>
        </div>
      ) : (
        <div className="card">
          <p>
            <strong>All caught up.</strong> {nextDay && `Next review ${whenText(today, nextDay)}.`}
          </p>
          <p className="muted">You have learned {plural(learned.length, 'card')}. Practising early won’t change their schedule.</p>
          <button type="button" className="btn btn-secondary btn-wide" onClick={() => start(learned, 'practice')}>
            {learned.length === 1 ? 'Practise it now' : `Practise all ${learned.length} cards now`}
          </button>
        </div>
      )}
    </div>
  );
}
