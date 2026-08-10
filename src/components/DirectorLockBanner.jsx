import { Link } from "react-router-dom";

function DirectorLockBanner(props) {
  if (!props.lockedDirector) {
    return null;
  }

  return (
    <aside className="lockBanner" aria-live="polite">
      <div>
        <span className="lockLabel">Director locked</span>
        <strong>{props.lockedDirector.name}</strong>
      </div>

      <div className="lockActions">
        <Link className="smallButton" to="/roulette">
          Roll their films
        </Link>
        <button className="textButton" onClick={props.onUnlockDirector}>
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
