import { Link } from "react-router-dom";

function About() {
  return (
    <div className="aboutPage pageWidth simplePage">
      <header className="pageIntro">
        <p className="eyebrow">About the project</p>
        <h1>A movie picker with a point of view.</h1>
      </header>

      <div className="aboutGrid">
        <section>
          <h2>Why JIM exists</h2>
          <p>
            JIM helps people get past endless scrolling. It chooses one movie, introduces the
            filmmaker, and turns that discovery into a path through more films.
          </p>
        </section>
        <section>
          <h2>How it works</h2>
          <p>
            React manages the filters, result, favorites, and Director Lock. Fetch requests ask
            TMDB for current movie and filmmaker information.
          </p>
        </section>
        <section>
          <h2>What Director Lock does</h2>
          <p>
            Locking a director changes the roulette data source. Instead of discovering any
            matching movie, JIM randomly selects from that director's film credits.
          </p>
        </section>
      </div>

      <Link className="primaryButton" to="/roulette">
        Start the journey
      </Link>
    </div>
  );
}

export default About;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Explains the problem, the main React idea, and Director Lock in plain language.
PROPS: None.
STATE / HOOKS: None.
EVENTS:
- The Link moves to Roulette without a full page reload.
API / DATA: None.
CONNECTED FILES:
- App.jsx maps the /about route here.
TEAM EXPLANATION:
- About is a simple information page. It helps a visitor and an instructor understand why the project exists before looking at the source code.
==================================================
*/
