function Loading(props) {
  return (
    <div className="loadingBox" role="status" aria-live="polite">
      <span className="loadingReel" aria-hidden="true"></span>
      <p>{props.message || "Opening the archive..."}</p>
    </div>
  );
}

export default Loading;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Gives API requests one reusable visible loading state.
PROPS:
- message can replace the default loading sentence.
STATE / HOOKS: None.
EVENTS: None.
API / DATA: None.
CONNECTED FILES:
- Roulette and detail pages display this component while fetch is waiting.
TEAM EXPLANATION:
- Pages pass a short message through props. The status role also announces the loading update to assistive technology.
==================================================
*/
