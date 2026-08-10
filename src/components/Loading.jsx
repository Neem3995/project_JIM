function Loading(props) {
  return (
    <div className="loading" role="status" aria-live="polite">
      <div className="loading__shutter" aria-hidden="true">
        <i></i><i></i><i></i>
      </div>
      <p className="loading__label">{props.message || "Opening the archive..."}</p>
      <div className="loading__bar" aria-hidden="true"><i></i></div>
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
