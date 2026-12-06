import { TopBar } from '../components/Chrome';
import { RELEASES_URL } from '../lib/update';
import { POSTINGS_SAMPLE, SKILLS } from '../content/skills';
import { ALL_LESSONS } from '../lib/course';
import { lastDays } from '../lib/dates';
import { currentStreak, DAILY_GOALS } from '../lib/progress';
import { coverage, formatPercent, readiness, skillPoints } from '../lib/readiness';
import { useProgress } from '../state/ProgressContext';

const WEEKDAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function ProgressScreen() {
  const { progress, today, setDailyGoal, reset } = useProgress();
  const points = skillPoints(progress);
  const started = SKILLS.filter((s) => coverage(points, s.id) > 0);
  const ahead = SKILLS.filter((s) => coverage(points, s.id) === 0).slice(0, 6);
  const week = lastDays(today, 7).map((day) => ({ day, xp: progress.xpByDay[day] ?? 0 }));
  const weekMax = Math.max(progress.dailyGoal, ...week.map((d) => d.xp));
  const ready = readiness(progress);

  return (
    <div className="screen">
      <TopBar />
      <h1 className="screen-title">Your progress</h1>

      <section className="card readiness-card">
        <span className="eyebrow">Job readiness · ML/AI Engineer</span>
        <div className="readiness-value">{formatPercent(ready)}</div>
        <div className="bar">
          <div className="bar-fill" style={{ width: `${Math.max(ready * 100, ready > 0 ? 1 : 0)}%` }} />
        </div>
        <p className="muted">
          Each skill counts by how often employers ask for it, based on {POSTINGS_SAMPLE.postings} real postings from{' '}
          {POSTINGS_SAMPLE.companies} companies. It grows slowly on purpose: this is the whole road to a job, not one unit.
        </p>
      </section>

      <section className="tiles">
        <div className="tile">
          <span className="tile-label">Total XP</span>
          <span className="tile-value">⚡ {progress.xp}</span>
        </div>
        <div className="tile">
          <span className="tile-label">Streak</span>
          <span className="tile-value">🔥 {currentStreak(progress, today)}</span>
          <span className="tile-sub">Best: {progress.longestStreak}</span>
        </div>
        <div className="tile">
          <span className="tile-label">Lessons</span>
          <span className="tile-value">
            {Object.keys(progress.lessons).length} / {ALL_LESSONS.length}
          </span>
        </div>
        <div className="tile">
          <span className="tile-label">Flashcards</span>
          <span className="tile-value">🃏 {Object.keys(progress.cards).length}</span>
        </div>
      </section>

      <section className="card">
        <h2 className="card-title">Last 7 days</h2>
        <div className="week">
          {week.map(({ day, xp }) => {
            const [y, m, d] = day.split('-').map(Number);
            return (
              <div key={day} className="week-col">
                <div className="week-bar-wrap">
                  <div
                    className={`week-bar ${xp >= progress.dailyGoal ? 'is-goal' : ''}`}
                    style={{ height: `${(xp / weekMax) * 100}%` }}
                    title={`${xp} XP`}
                  />
                </div>
                <span className="week-label">{WEEKDAY[new Date(y, m - 1, d).getDay()]}</span>
              </div>
            );
          })}
        </div>
      </section>

      {started.length > 0 && (
        <section className="card">
          <h2 className="card-title">Skills you’ve started</h2>
          <ul className="skill-list">
            {started.map((s) => (
              <li key={s.id}>
                <div className="skill-head">
                  <strong>{s.label}</strong>
                  <span className="muted">{Math.round(coverage(points, s.id) * 100)}% covered</span>
                </div>
                <div className="bar bar-thin">
                  <div className="bar-fill" style={{ width: `${coverage(points, s.id) * 100}%` }} />
                </div>
                <span className="skill-meta">Asked for in {s.share}% of postings</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="card">
        <h2 className="card-title">Most-asked skills still ahead</h2>
        <ul className="skill-list">
          {ahead.map((s) => (
            <li key={s.id} className="skill-ahead">
              <strong>{s.label}</strong>
              <span className="skill-meta">
                {s.share}% of postings · {s.where}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="card-title">Daily goal</h2>
        <div className="goal-options">
          {DAILY_GOALS.map((g) => (
            <button
              key={g.xp}
              type="button"
              className={`goal-option ${progress.dailyGoal === g.xp ? 'is-active' : ''}`}
              onClick={() => setDailyGoal(g.xp)}
            >
              <strong>{g.label}</strong>
              <span>{g.xp} XP a day</span>
            </button>
          ))}
        </div>
        <p className="muted">A lesson is worth about 80 to 100 XP when you get everything right first time.</p>
      </section>

      <button
        type="button"
        className="btn btn-ghost reset-btn"
        onClick={() => {
          if (window.confirm('Delete all your progress, XP and flashcards? This can’t be undone.')) reset();
        }}
      >
        Reset all progress
      </button>

      <p className="footnote muted">
        cloudlingo version {__APP_VERSION__} ·{' '}
        <a href={RELEASES_URL} target="_blank" rel="noreferrer">
          Latest version
        </a>
      </p>
    </div>
  );
}
