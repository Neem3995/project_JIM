function ErrorMessage(props) {
  return (
    <div className="error-message" role="alert">
      <h2 className="error-message__title display">The projector stopped.</h2>
      <p className="lede error-message__text">{props.message}</p>
      {props.onRetry && (
        <div className="btn-row error-message__actions">
          <button className="btn btn--gold" onClick={props.onRetry}>Try again</button>
        </div>
      )}
    </div>
  );
}

export default ErrorMessage;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Shows readable API or page errors without crashing the application.
PROPS:
- message explains the problem and onRetry optionally adds a retry button.
STATE / HOOKS: None.
EVENTS:
- The retry button calls the parent page function when one is provided.
API / DATA: None.
CONNECTED FILES:
- API pages use this after catching an error.
TEAM EXPLANATION:
- The parent decides what failed and what retry means. This component only keeps the error presentation consistent.
==================================================
*/
