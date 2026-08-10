import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage.jsx";
import FilterPanel from "../components/FilterPanel.jsx";
import Loading from "../components/Loading.jsx";
import MovieCard from "../components/MovieCard.jsx";
import {
  discoverMovies,
  findDirector,
  getDirectorMovies,
  getGenres,
  getImageUrl,
  getMovieCredits,
  getMovieDetails,
} from "../services/tmdb.js";

function Roulette(props) {
  const [filters, setFilters] = useState({
    genre: "",
    decade: "",
    minimumRating: "",
    runtime: "",
  });
  const [genres, setGenres] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedDirector, setSelectedDirector] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(function () {
    async function loadGenres() {
      try {
        const genreData = await getGenres();
        setGenres(genreData);
      } catch (requestError) {
        setError(`JIM could not load the movie genres. ${requestError.message}`);
      }
    }

    loadGenres();
  }, []);

  function handleFilterChange(name, value) {
    setFilters({
      ...filters,
      [name]: value,
    });
  }

  async function handleSpin(event) {
    if (event) {
      event.preventDefault();
    }

    setLoading(true);
    setError("");

    try {
      let movieOptions = [];

      if (props.lockedDirector) {
        movieOptions = await getDirectorMovies(props.lockedDirector.id);
      } else {
        movieOptions = await discoverMovies(filters);
      }

      if (movieOptions.length === 0) {
        throw new Error("No movies matched those choices. Try wider filters.");
      }

      // this is the simple random array index that powers the roulette
      const randomIndex = Math.floor(Math.random() * movieOptions.length);
      const randomMovie = movieOptions[randomIndex];
      const movieDetails = await getMovieDetails(randomMovie.id);
      const movieCredits = await getMovieCredits(randomMovie.id);
      const director = props.lockedDirector || findDirector(movieCredits);

      setSelectedMovie(movieDetails);
      setSelectedDirector(director);
    } catch (requestError) {
      setError(`JIM could not choose a movie. ${requestError.message}`);
    } finally {
      setLoading(false);
    }
  }

  const backdropUrl = selectedMovie
    ? getImageUrl(selectedMovie.backdrop_path, "original")
    : "";

  return (
    <main className="page roulette-page">
      <div className="shell">
        <header className="roulette-page__head">
          <div>
            <p className="eyebrow">Movie roulette</p>
            <h1 className="roulette-page__title display">
              {props.lockedDirector ? <>Stay with <em>{props.lockedDirector.name}.</em></> : <>Let JIM <em>decide.</em></>}
            </h1>
          </div>
          <p className="lede">Give JIM a direction or leave every filter open.</p>
        </header>

      {props.lockedDirector ? (
        <section className="director-lock-banner locked-roulette">
          <p className="eyebrow">Director-specific roulette</p>
          <h2>{props.lockedDirector.name}</h2>
          <p>JIM will only search movies directed by this filmmaker.</p>
          <div className="btn-row">
            <button className="btn btn--gold" disabled={loading} onClick={handleSpin}>
              {loading ? "Choosing..." : `Roll another ${props.lockedDirector.name} movie`}
            </button>
            <button className="btn" onClick={props.onUnlockDirector}>
              Unlock director
            </button>
          </div>
        </section>
      ) : (
        <FilterPanel
          filters={filters}
          genres={genres}
          loading={loading}
          onFilterChange={handleFilterChange}
          onSubmit={handleSpin}
        />
      )}

      {loading && <Loading message="JIM is searching the archive..." />}
      {error && <ErrorMessage message={error} onRetry={handleSpin} />}

      {!loading && selectedMovie && (
        <section
          className="roulette-result movie-reveal"
          style={backdropUrl ? { backgroundImage: `url(${backdropUrl})` } : undefined}
        >
          <div className="revealShade"></div>
          <div className="revealContent">
            <div className="revealHeading">
              <p className="eyebrow">JIM chose</p>
              <h2 className="display">{selectedMovie.title}</h2>
              <p>
                {selectedMovie.release_date
                  ? selectedMovie.release_date.slice(0, 4)
                  : "Year unknown"}
                {selectedMovie.runtime ? ` • ${selectedMovie.runtime} minutes` : ""}
              </p>
              <p className="directedBy">
                Directed by <strong>{selectedDirector?.name || "Director unavailable"}</strong>
              </p>
            </div>

            <MovieCard
              movie={selectedMovie}
              isFavorite={props.checkFavorite(selectedMovie.id)}
              onToggleFavorite={props.onToggleFavorite}
            />

            <div className="revealActions">
              {selectedDirector && (
                <Link className="btn" to={`/director/${selectedDirector.id}`}>
                  Explore director
                </Link>
              )}
              {selectedDirector && !props.lockedDirector && (
                <button
                  className="btn"
                  onClick={function () {
                    props.onLockDirector(selectedDirector);
                  }}
                >
                  Lock director
                </button>
              )}
              <button className="btn btn--gold" onClick={handleSpin}>
                Roll again
              </button>
            </div>
          </div>
        </section>
      )}
      </div>
    </main>
  );
}

export default Roulette;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Runs normal filtered roulette and director-specific roulette, then reveals one movie.
PROPS:
- Receives shared lock and favorite information plus their handlers from App.jsx.
STATE / HOOKS:
- useState stores filters, genres, the result, its director, loading, and errors.
- useEffect loads TMDB genres when this page first opens.
EVENTS:
- Form changes update filters; Spin JIM fetches options and selects a random index; buttons lock, unlock, favorite, or reroll.
API / DATA:
- Uses the TMDB service for genres, discover results, movie details, credits, and director films.
CONNECTED FILES:
- App.jsx owns shared state; FilterPanel and MovieCard receive page data through props.
TEAM EXPLANATION:
- Normal mode asks TMDB for movies that match the filters. Lock mode asks for one director's movies instead, but both modes use Math.random to choose one array item and store it in selectedMovie.
==================================================
*/
