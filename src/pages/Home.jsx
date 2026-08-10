import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="homePage">
      <section className="homeHero">
        <div className="heroContent pageWidth">
          <p className="eyebrow">Journey Into Movies</p>
          <h1>Find your next obsession.</h1>
          <p className="heroTagline">
            Discover a movie. Discover the filmmaker behind it. Follow the rabbit hole.
          </p>
          <Link className="primaryButton" to="/roulette">
            Enter roulette
          </Link>
        </div>
        <div className="heroFrames" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </section>

      <section className="journeySection pageWidth">
        <div className="sectionHeading">
          <p className="eyebrow">The journey</p>
          <h2>One movie opens another door.</h2>
        </div>

        <div className="journeyGrid">
          <article>
            <span>01</span>
            <h3>Set the mood</h3>
            <p>Choose a genre, decade, rating, or runtime—or leave everything open.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Let JIM choose</h3>
            <p>Spin the roulette and get one movie from the matching TMDB results.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Follow the director</h3>
            <p>Open the archive, lock the filmmaker, and keep rolling through their work.</p>
          </article>
        </div>
      </section>
    </div>
  );
}

export default Home;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Introduces JIM and sends users into the main roulette experience.
PROPS: None.
STATE / HOOKS: None.
EVENTS:
- The React Router Link opens Roulette without reloading the page.
API / DATA: None.
CONNECTED FILES:
- App.jsx maps the / route here and Roulette.jsx is the next step.
TEAM EXPLANATION:
- Home is an interactive landing page made from semantic sections and one route link. The three cards explain the same user path the code supports.
==================================================
*/
