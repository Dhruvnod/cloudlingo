// Checks GitHub for a newer release of the desktop app.

export const REPO = 'Dhruvnod/cloudlingo';
export const RELEASES_URL = `https://github.com/${REPO}/releases/latest`;

export interface UpdateInfo {
  version: string;
  url: string;
}

/** Parses "v1.2.3" or "1.2.3" into numbers; anything else gives null. */
function parse(v: string): number[] | null {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(v.trim());
  return m ? m.slice(1).map(Number) : null;
}

/** True when `latest` is a higher version than `current`. */
export function isNewer(latest: string, current: string): boolean {
  const a = parse(latest);
  const b = parse(current);
  if (!a || !b) return false;
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return false;
}

/** Only the packaged desktop app checks; the dev site and tests don't. */
export const isDesktopApp = () => typeof location !== 'undefined' && location.protocol === 'app:';

/** Returns the newer release, or null if up to date, offline, or rate-limited. */
export async function checkForUpdate(current = __APP_VERSION__): Promise<UpdateInfo | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { tag_name?: string; html_url?: string };
    if (!data.tag_name || !isNewer(data.tag_name, current)) return null;
    return { version: data.tag_name.replace(/^v/, ''), url: data.html_url ?? RELEASES_URL };
  } catch {
    return null;
  }
}
