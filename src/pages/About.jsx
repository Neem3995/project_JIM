import { Link } from "react-router-dom";

function About() {
  return (
    <main className="page about-page">
      <div className="shell">
      <header>
        <p className="eyebrow">About the project</p>
        <h1 className="about-page__title display">A movie picker with a point of view.</h1>
      </header>

      <div className="about-columns">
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

      <p className="about-quote">Discover a movie. Discover the filmmaker. Follow the rabbit hole.</p>
      <Link className="btn btn--gold" to="/roulette">
        Start the journey
      </Link>
      </div>
    </main>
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
