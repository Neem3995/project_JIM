import { Link } from "react-router-dom";

const posterMovies = [
  { title: "Interstellar", year: "2014", rating: "8.7", tone: "ice" },
  { title: "Memento", year: "2000", rating: "8.4", tone: "ash" },
  { title: "The Prestige", year: "2006", rating: "8.5", tone: "gold" },
  { title: "Following", year: "1998", rating: "7.5", tone: "steel" },
  { title: "Inception", year: "2010", rating: "8.8", tone: "crimson" },
  { title: "Oppenheimer", year: "2023", rating: "8.1", tone: "ember" },
];

const steps = [
  { number: "01", title: "Choose", text: "Tell JIM what kind of movie you want tonight." },
  { number: "02", title: "Roll", text: "JIM searches the archive and stops on one frame." },
  { number: "03", title: "Discover", text: "Meet your movie with its story and credits." },
  { number: "04", title: "Explore", text: "Enter the archive of the filmmaker behind it." },
  { number: "05", title: "Lock", text: "Stay inside their filmography until you're done." },
];

function PosterFrame(props) {
  return (
    <div className={`poster tone-${props.movie.tone}`}>
      <span className="poster__perf poster__perf--left"></span>
      <span className="poster__perf poster__perf--right"></span>
      <h3 className="poster__title">{props.movie.title}</h3>
      <div className="poster__sub">
        <span>{props.movie.year}</span>
        <span>{props.movie.rating}</span>
      </div>
    </div>
  );
}

function Home() {
  return (
    <main>
      <section className="home-hero">
        <div className="home-hero__media" aria-hidden="true">
          <div className="home-hero__projector"></div>
        </div>
        <div className="home-hero__beam" aria-hidden="true"></div>
        <div className="home-hero__wall" aria-hidden="true">
          {posterMovies.map(function (movie) {
            return <PosterFrame key={movie.title} movie={movie} />;
          })}
        </div>

        <p className="home-hero__index">Archive · TMDB titles · filmmakers</p>
        <h1 className="home-hero__title display anim-rise">J<em>I</em>M</h1>
        <p className="home-hero__sub anim-rise anim-delay-1">Journey into movies</p>
        <h2 className="home-hero__claim display anim-rise anim-delay-2">
          Find your next obsession.
        </h2>
        <p className="lede anim-rise anim-delay-3">
          Discover a movie. Discover the filmmaker behind it. Follow the rabbit hole.
        </p>

        <div className="home-hero__foot anim-rise anim-delay-4">
          <div className="btn-row">
            <Link className="btn btn--gold" to="/roulette">Enter roulette</Link>
            <a className="btn" href="#how">How JIM works</a>
          </div>
          <p className="eyebrow">Scroll · 01 → 05</p>
        </div>
      </section>

      <div className="film-strip" aria-hidden="true">
        <div className="film-strip__track">
          {[...posterMovies, ...posterMovies].map(function (movie, index) {
            return (
              <span className="film-strip__item" key={`${movie.title}-${index}`}>
                {movie.title}<span>{movie.year}</span>
              </span>
            );
          })}
        </div>
      </div>

      <section className="shell" id="how">
        <div className="home-steps">
          <div className="section-head">
            <p className="eyebrow">How JIM works</p>
            <p className="eyebrow">Five moves</p>
          </div>
          {steps.map(function (step) {
            return (
              <article className="home-step" key={step.number}>
                <span className="home-step__num">{step.number}</span>
                <h3 className="home-step__title">{step.title}</h3>
                <p className="home-step__text">{step.text}</p>
              </article>
            );
          })}
        </div>

        <div className="home-closing">
          <h2 className="home-closing__title display display--italic">The archive is open.</h2>
          <Link className="btn btn--gold" to="/roulette">Let JIM decide</Link>
        </div>
      </section>
    </main>
  );
}

export default Home;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Introduces JIM with the Lovable visual system and sends users into Roulette.
PROPS: None.
STATE / HOOKS: None.
EVENTS:
- React Router links open Roulette and the anchor scrolls to the journey steps.
API / DATA:
- The home poster wall is decorative. Real movie data still comes from TMDB on the app pages.
CONNECTED FILES:
- App.jsx maps the / route here and the shared CSS creates the projector, poster wall, and film strip.
TEAM EXPLANATION:
- Home uses simple arrays and map to repeat the poster art and five journey steps. The visual complexity stays in CSS.
==================================================
*/
