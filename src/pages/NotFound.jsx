import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="notFoundPage pageWidth simplePage">
      <p className="eyebrow">404 — Lost reel</p>
      <h1>This page is not in the archive.</h1>
      <Link className="primaryButton" to="/">
        Return home
      </Link>
    </div>
  );
}

export default NotFound;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Catches unknown routes and gives the user a safe way home.
PROPS: None.
STATE / HOOKS: None.
EVENTS:
- The Link returns to the Home route.
API / DATA: None.
CONNECTED FILES:
- App.jsx uses this for its final wildcard route.
TEAM EXPLANATION:
- React Router sends any unmatched address to this page. This prevents a blank screen when a URL is typed incorrectly.
==================================================
*/
