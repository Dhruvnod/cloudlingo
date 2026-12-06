// A tiny hash router: #/, #/lesson/<id>, #/practice/<unit id>, #/review, #/progress.

import { useEffect, useState } from 'react';

export type Route =
  | { name: 'path' }
  | { name: 'lesson'; id: string }
  | { name: 'practice'; unitId: string }
  | { name: 'review' }
  | { name: 'progress' };

export function parseRoute(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'lesson' && parts[1]) return { name: 'lesson', id: decodeURIComponent(parts[1]) };
  if (parts[0] === 'practice' && parts[1]) return { name: 'practice', unitId: decodeURIComponent(parts[1]) };
  if (parts[0] === 'review') return { name: 'review' };
  if (parts[0] === 'progress') return { name: 'progress' };
  return { name: 'path' };
}

export function href(route: Route): string {
  switch (route.name) {
    case 'lesson':
      return `#/lesson/${encodeURIComponent(route.id)}`;
    case 'practice':
      return `#/practice/${encodeURIComponent(route.unitId)}`;
    case 'review':
      return '#/review';
    case 'progress':
      return '#/progress';
    default:
      return '#/';
  }
}

export function navigate(route: Route): void {
  window.location.hash = href(route);
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  useEffect(() => {
    const onChange = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
