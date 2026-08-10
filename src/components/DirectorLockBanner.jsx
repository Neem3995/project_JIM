import { Link } from "react-router-dom";

function DirectorLockBanner(props) {
  if (!props.lockedDirector) {
    return null;
  }

  return (
    <aside className="director-lock-banner" aria-live="polite">
      <div>
        <p className="eyebrow eyebrow--gold">Director locked</p>
        <h2 className="director-lock-banner__name display">{props.lockedDirector.name}</h2>
        <p className="eyebrow director-lock-banner__note">
          JIM will only choose films directed by this filmmaker.
        </p>
      </div>

      <div className="btn-row">
        <Link className="btn btn--gold" to="/roulette">
          Roll their films
        </Link>
        <button className="btn" onClick={props.onUnlockDirector}>
          Unlock director
        </button>
      </div>
    </aside>
  );
}

export default DirectorLockBanner;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Keeps the active Director Lock visible on every page.
PROPS:
- lockedDirector supplies the name and onUnlockDirector clears the lock.
STATE / HOOKS: None.
EVENTS:
- The unlock button calls the handler stored in App.jsx.
API / DATA: None.
CONNECTED FILES:
- App.jsx owns the lock state and Roulette.jsx uses it when choosing films.
TEAM EXPLANATION:
- This component conditionally returns nothing when there is no lock. When a director is locked, the same banner appears throughout the app so the mode is never confusing.
==================================================
*/
