import { useEffect, useState } from 'react';
import { checkForUpdate, isDesktopApp, type UpdateInfo } from '../lib/update';

/** "A new version is out" notice, shown once per app start. */
export function UpdateBanner() {
  const [update, setUpdate] = useState<UpdateInfo | null>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!isDesktopApp()) return;
    let live = true;
    checkForUpdate().then((u) => live && setUpdate(u));
    return () => {
      live = false;
    };
  }, []);

  if (!update || hidden) return null;
  return (
    <section className="card update-card" role="status">
      <div>
        <strong>Version {update.version} is out</strong>
        <p className="muted">You have {__APP_VERSION__}. Download the new exe and replace this one. Your progress stays.</p>
      </div>
      <div className="update-actions">
        <a className="btn btn-primary" href={update.url} target="_blank" rel="noreferrer">
          Download
        </a>
        <button type="button" className="btn" onClick={() => setHidden(true)}>
          Later
        </button>
      </div>
    </section>
  );
}
