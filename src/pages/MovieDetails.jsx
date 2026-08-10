import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage.jsx";
import Loading from "../components/Loading.jsx";
import {
  findDirector,
  getImageUrl,
  getMovieCredits,
  getMovieDetails,
} from "../services/tmdb.js";

function MovieDetails(props) {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [director, setDirector] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryNumber, setRetryNumber] = useState(0);

  useEffect(function () {
    async function loadMovie() {
      setLoading(true);
      setError("");

      try {
        const movieData = await getMovieDetails(movieId);
        const creditData = await getMovieCredits(movieId);
        setMovie(movieData);
        setDirector(findDirector(creditData));
      } catch (requestError) {
        setError(`JIM could not open this movie. ${requestError.message}`);
      } finally {
        setLoading(false);
      }
    }

    loadMovie();
  }, [movieId, retryNumber]);

  function handleRetry() {
    setRetryNumber(retryNumber + 1);
  }

  if (loading) {
    return <Loading message="Loading the movie details..." />;
  }

  if (error) {
    return (
      <div className="page shell simple-page">
        <ErrorMessage message={error} onRetry={handleRetry} />
      </div>
    );
  }

  if (!movie) {
    return null;
  }

  const posterUrl = getImageUrl(movie.poster_path);
  const backdropUrl = getImageUrl(movie.backdrop_path, "original");
  const movieIsFavorite = props.checkFavorite(movie.id);

  return (
    <article className="page movie-page">
      <div
        className="movie-page__backdrop"
        style={backdropUrl ? { backgroundImage: `url(${backdropUrl})` } : undefined}
      ></div>

      <div className="movie-page__hero shell">
        <div className="detail-poster poster">
          {posterUrl ? (
            <img src={posterUrl} alt={`${movie.title} poster`} />
          ) : (
            <div className="imagePlaceholder">No poster available</div>
          )}
        </div>

        <div className="movie-page__content">
          <p className="eyebrow">Movie details</p>
          <h1 className="movie-page__title display">{movie.title}</h1>
          {movie.tagline && <p className="movieTagline">“{movie.tagline}”</p>}
          <div className="meta-strip">
            <span>{movie.release_date ? movie.release_date.slice(0, 4) : "Year unknown"}</span>
            <span>{movie.runtime ? `${movie.runtime} minutes` : "Runtime unknown"}</span>
            <span>★ {movie.vote_average ? movie.vote_average.toFixed(1) : "Not rated"}</span>
          </div>
          <p className="movie-page__overview">{movie.overview || "No overview is available for this movie."}</p>

          {movie.genres && movie.genres.length > 0 && (
            <ul className="genre-list" aria-label="Movie genres">
              {movie.genres.map(function (genre) {
                return <li key={genre.id}>{genre.name}</li>;
              })}
            </ul>
          )}

          <div className="director-credit">
            <span>Directed by</span>
            <strong>{director?.name || "Director unavailable"}</strong>
          </div>

          <div className="btn-row">
            <button
              className="btn btn--gold"
              aria-pressed={movieIsFavorite}
              onClick={function () {
                props.onToggleFavorite(movie);
              }}
            >
              {movieIsFavorite ? "♥ Remove favorite" : "♡ Add favorite"}
            </button>
            {director && (
              <Link className="btn" to={`/director/${director.id}`}>
                Explore director
              </Link>
            )}
            {director && (
              <button
                className="btn"
                onClick={function () {
                  props.onLockDirector(director);
                }}
              >
                Lock director
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default MovieDetails;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Displays one movie's full details and connects it to its director.
PROPS:
- Favorite and lock handlers come from App, along with the favorite check function.
STATE / HOOKS:
- useParams reads the movie id; useState stores API results, page status, and retry count; useEffect reloads when the id or retry count changes.
EVENTS:
- Buttons favorite the movie or lock the director, and Link opens the archive.
API / DATA:
- Fetches movie details and credits from TMDB, then finds the crew member with the Director job.
CONNECTED FILES:
- App.jsx owns shared state and tmdb.js performs the requests.
TEAM EXPLANATION:
- React Router puts the movie id in the URL. When that id changes, the effect fetches the matching movie and credits so the page can display both the film and its director.
==================================================
*/
