// App chrome: the stats bar at the top and the tab bar at the bottom.

import { dueCardIds, currentStreak } from '../lib/progress';
import { formatPercent, readiness } from '../lib/readiness';
import { href, type Route } from '../router';
import { useProgress } from '../state/ProgressContext';

export function TopBar() {
  const { progress, today } = useProgress();
  return (
    <header className="top-bar">
      <a className="brand" href={href({ name: 'path' })}>
        <img src="/favicon.svg" alt="" width={28} height={28} />
        cloudlingo
      </a>
      <div className="stats">
        <span className="stat stat-streak" title="Day streak">
          🔥 {currentStreak(progress, today)}
        </span>
        <span className="stat stat-xp" title="Total XP">
          ⚡ {progress.xp}
        </span>
        <a className="stat stat-ready" href={href({ name: 'progress' })} title="Job readiness">
          🎯 {formatPercent(readiness(progress))}
        </a>
      </div>
    </header>
  );
}

export function BottomNav({ route }: { route: Route }) {
  const { progress, today } = useProgress();
  const due = dueCardIds(progress, today).length;
  const tabs: { route: Route; label: string; icon: string; badge?: number }[] = [
    { route: { name: 'path' }, label: 'Learn', icon: '🏠' },
    { route: { name: 'review' }, label: 'Review', icon: '🃏', badge: due },
    { route: { name: 'progress' }, label: 'Progress', icon: '📈' },
  ];
  return (
    <nav className="bottom-nav" aria-label="Main">
      {tabs.map((t) => (
        <a key={t.label} href={href(t.route)} className={`tab ${route.name === t.route.name ? 'is-active' : ''}`}>
          <span className="tab-icon" aria-hidden>
            {t.icon}
            {t.badge ? <span className="badge">{t.badge}</span> : null}
          </span>
          {t.label}
        </a>
      ))}
    </nav>
  );
}
