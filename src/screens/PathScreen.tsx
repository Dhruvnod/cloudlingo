import { TopBar } from '../components/Chrome';
import { UpdateBanner } from '../components/UpdateBanner';
import { useState } from 'react';
import { COURSES } from '../content/course';
import { findCourse, nextLesson, nextLessonIn, unitStatus } from '../lib/course';
import { unitStrength } from '../lib/practice';
import { xpToday } from '../lib/progress';
import { href, navigate } from '../router';
import { useProgress } from '../state/ProgressContext';
import type { Progress, Stage, Unit } from '../types';

const COURSE_KEY = 'cloudlingo:course';

function loadCourseId(): string | null {
  try {
    return localStorage.getItem(COURSE_KEY);
  } catch {
    return null;
  }
}

function saveCourseId(id: string): void {
  try {
    localStorage.setItem(COURSE_KEY, id);
  } catch {
    // The choice just won't be remembered.
  }
}

/** Horizontal offsets for the zig-zag lesson path. */
const ZIGZAG = [0, 44, 66, 44, 0, -44, -66, -44];

export function PathScreen() {
  const { progress, today } = useProgress();
  const [course, setCourse] = useState(() => findCourse(loadCourseId()));
  const next = nextLesson(progress, course);
  const started = course.stages.some((st) => st.units.some((u) => u.lessons.some((l) => progress.lessons[l.id])));
  const pick = (id: string) => {
    setCourse(findCourse(id));
    saveCourseId(id);
  };
  const earned = xpToday(progress, today);
  const goalPct = Math.min(100, (earned / progress.dailyGoal) * 100);

  return (
    <div className="screen">
      <TopBar />
      <UpdateBanner />

      <div className="course-switch" role="tablist" aria-label="Course">
        {COURSES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === course.id}
            className={`course-tab${c.id === course.id ? ' course-tab-on' : ''}`}
            onClick={() => pick(c.id)}
          >
            {c.short}
          </button>
        ))}
      </div>
      <p className="course-desc muted">{course.description}</p>

      <section className="card goal-card">
        <div className="goal-head">
          <span>Daily goal</span>
          <span className="muted">
            {earned} / {progress.dailyGoal} XP {earned >= progress.dailyGoal && '· done 🎉'}
          </span>
        </div>
        <div className="bar">
          <div className="bar-fill bar-fill-gold" style={{ width: `${goalPct}%` }} />
        </div>
        {next && (
          <button type="button" className="btn btn-primary btn-wide" onClick={() => navigate({ name: 'lesson', id: next.id })}>
            {!started ? 'Start this course' : `Continue: ${next.title}`}
          </button>
        )}
      </section>

      <section className="card placement-card">
        <strong>Every subject is open</strong>
        <p className="muted">
          Start anywhere and take lessons in any order. ★ marks the suggested next lesson. Use Practice on any subject to quiz yourself
          on just that subject.
        </p>
      </section>

      {course.stages.map((stage) => (
        <StageSection key={stage.id} stage={stage} progress={progress} />
      ))}

      <p className="footnote muted">More subjects are added one at a time. The rest show as Coming soon.</p>
    </div>
  );
}

function StageSection({ stage, progress }: { stage: Stage; progress: Progress }) {
  return (
    <section className="stage">
      <header className="stage-header">
        <span className="stage-number">{stage.kicker ?? `Stage ${stage.number}`}</span>
        <h2>{stage.title}</h2>
        <p className="muted">{stage.description}</p>
      </header>
      {stage.units.map((unit, i) => (
        <UnitBlock key={unit.id} unit={unit} number={i + 1} progress={progress} />
      ))}
    </section>
  );
}

function UnitBlock({ unit, number, progress }: { unit: Unit; number: number; progress: Progress }) {
  const status = unitStatus(progress, unit);
  if (status === 'coming-soon') {
    return (
      <div className="unit unit-soon">
        <div className="unit-soon-head">
          <span className="unit-kicker">{unit.kind === 'project' ? '🛠 Project' : (unit.kicker ?? `Unit ${number}`)}</span>
          <span className="pill">Coming soon</span>
        </div>
        <strong>{unit.title}</strong>
        <p className="muted">{unit.description}</p>
      </div>
    );
  }

  const done = unit.lessons.filter((l) => progress.lessons[l.id]).length;
  const current = nextLessonIn(progress, unit);
  const learnTarget = current ?? unit.lessons[0];
  const learnLabel = status === 'new' ? 'Learn' : status === 'done' ? 'Learn again' : `Continue: ${current?.title}`;
  return (
    <div className={`unit unit-${status}`}>
      <div className="unit-banner">
        <span className="unit-kicker">{unit.kicker ?? `Unit ${number}`}</span>
        <h3>{unit.title}</h3>
        <p>{unit.description}</p>
        <div className="unit-meta">
          <span className="unit-count">
            {done} / {unit.lessons.length} lessons
          </span>
          <span className="unit-count">Strength {Math.round(unitStrength(unit, progress) * 100)}%</span>
        </div>
        <div className="unit-actions">
          <button type="button" className="btn btn-on-banner" onClick={() => navigate({ name: 'lesson', id: learnTarget.id })}>
            📖 {learnLabel}
          </button>
          <button type="button" className="btn btn-on-banner" onClick={() => navigate({ name: 'practice', unitId: unit.id })}>
            💪 Practice
          </button>
        </div>
      </div>
      <ol className="lesson-path">
        {unit.lessons.map((lesson, i) => {
          const completed = !!progress.lessons[lesson.id];
          const isCurrent = lesson.id === current?.id;
          const state = completed ? 'done' : isCurrent ? 'current' : 'open';
          return (
            <li key={lesson.id} className="lesson-node-row" style={{ transform: `translateX(${ZIGZAG[i % ZIGZAG.length]}px)` }}>
              <a className={`lesson-node node-${state}`} href={href({ name: 'lesson', id: lesson.id })} aria-label={`Lesson ${i + 1}: ${lesson.title}`}>
                {completed ? '✓' : isCurrent ? '★' : i + 1}
              </a>
              <span className="lesson-node-label">
                {isCurrent && <span className="start-bubble">Up next</span>}
                <strong>{lesson.title}</strong>
                <span className="muted">{lesson.summary}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
