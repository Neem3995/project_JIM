import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPopularMovies, getImageUrl } from "../services/tmdb";

// Fallback movies with full poster paths
const fallbackMovies = [
  { 
    title: "Interstellar", 
    year: "2014", 
    rating: "8.7", 
    tone: "ice", 
    poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" 
  },
  { 
    title: "The Dark Knight", 
    year: "2008", 
    rating: "9.0", 
    tone: "ash", 
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg" 
  },
  { 
    title: "Pulp Fiction", 
    year: "1994", 
    rating: "8.9", 
    tone: "ember", 
    poster_path: "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg" 
  },
  { 
    title: "The Godfather", 
    year: "1972", 
    rating: "9.2", 
    tone: "gold", 
    poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg" 
  },
  { 
    title: "Inception", 
    year: "2010", 
    rating: "8.8", 
    tone: "crimson", 
    poster_path: "/oYuLE291o21B132R21I8f36qJ3g.jpg" 
  },
  { 
    title: "Fight Club", 
    year: "1999", 
    rating: "8.4", 
    tone: "steel", 
    poster_path: "/pB8O2333P8GF2333.jpg" 
  }
];

const tones = ["ice", "ash", "gold", "steel", "crimson", "ember"];

const steps = [
  { number: "01", title: "Choose", text: "Tell JIM what kind of movie you want tonight." },
  { number: "02", title: "Roll", text: "JIM searches the archive and stops on one frame." },
  { number: "03", title: "Discover", text: "Meet your movie with its story and credits." },
  { number: "04", title: "Explore", text: "Enter the archive of the filmmaker behind it." },
  { number: "05", title: "Lock", text: "Stay inside their filmography until you're done." },
];

const shuffleArray = (array) => {
  return [...array].sort(() => 0.5 - Math.random());
};

function PosterFrame({ movie, index }) {
  const year = movie.release_date ? movie.release_date.substring(0, 4) : (movie.year || "");
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : (movie.rating || "");
  const toneClass = movie.tone || tones[index % tones.length];
  
  // Use getImageUrl helper from tmdb.js
  const posterUrl = movie.poster_path ? getImageUrl(movie.poster_path, "w500") : null;

  return (
    <div className={`poster tone-${toneClass}`} style={{ overflow: "hidden", position: "relative" }}>
      <span className="poster__perf poster__perf--left"></span>
      <span className="poster__perf poster__perf--right"></span>

      {posterUrl && (
        <img
          src={posterUrl}
          alt=""
          onError={(e) => { e.target.style.display = 'none'; }}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.55,
            zIndex: 0,
          }}
        />
      )}

      {/* Gradient overlay to preserve text legibility */}
      <div 
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 100%)",
          zIndex: 1
        }} 
      />

      <h3 className="poster__title" style={{ position: "relative", zIndex: 2 }}>{movie.title}</h3>
      <div className="poster__sub" style={{ position: "relative", zIndex: 2 }}>
        <span>{year}</span>
        <span>★ {rating}</span>
      </div>
    </div>
  );
}

function Home() {
  const [movies, setMovies] = useState(() => shuffleArray(fallbackMovies).slice(0, 6));

  useEffect(() => {
    const loadLiveMovies = async () => {
      try {
        // Fetch a random page (1 through 10) from TMDB
        const randomPage = Math.floor(Math.random() * 10) + 1;
        const tmdbData = await getPopularMovies(randomPage);

        if (tmdbData && tmdbData.length > 0) {
          console.log("SUCCESS: Fetched TMDB movies!", tmdbData);
          const randomSix = shuffleArray(tmdbData).slice(0, 6);
          setMovies(randomSix);
        }
      } catch (error) {
        console.error("TMDB Fetch error (using randomized fallbacks):", error);
      }
    };

    loadLiveMovies();
  }, []);

  return (
    <main>
      <section className="home-hero">
        <div className="home-hero__media" aria-hidden="true">
          <div className="home-hero__projector"></div>
        </div>
        <div className="home-hero__beam" aria-hidden="true"></div>

        <div className="home-hero__wall" aria-hidden="true">
          {movies.map(function (movie, idx) {
            return <PosterFrame key={movie.id || `${movie.title}-${idx}`} movie={movie} index={idx} />;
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
          {[...movies, ...movies].map(function (movie, index) {
            const year = movie.release_date ? movie.release_date.substring(0, 4) : (movie.year || "");
            return (
              <span className="film-strip__item" key={`${movie.title}-${index}`}>
                {movie.title}<span>{year}</span>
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
