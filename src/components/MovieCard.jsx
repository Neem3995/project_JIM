import { Link } from "react-router-dom";
import { getImageUrl } from "../services/tmdb.js";

function MovieCard(props) {
  const movie = props.movie;
  const title = movie.title || "Untitled movie";
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "Year unknown";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "Not rated";
  const posterUrl = getImageUrl(movie.poster_path);

  return (
    <article className="movie-card">
      <Link className="movie-card__poster poster" to={`/movie/${movie.id}`}>
        <span className="poster__perf poster__perf--left" aria-hidden="true"></span>
        <span className="poster__perf poster__perf--right" aria-hidden="true"></span>
        {posterUrl ? (
          <img className="poster__image" src={posterUrl} alt={`${title} poster`} loading="lazy" />
        ) : (
          <div className="imagePlaceholder" role="img" aria-label={`No poster for ${title}`}>
            <span>No poster available</span>
          </div>
        )}
        <div className="movie-card__hover">
          <p className="movie-card__director">Open the archive</p>
        </div>
      </Link>

      <div className="movie-card__content">
        <p className="eyebrow">{year}</p>
        <h3>{title}</h3>
        <p className="movie-card__rating">★ {rating}</p>

        <div className="movie-card__actions">
          <Link className="btn btn--ghost" to={`/movie/${movie.id}`}>
            View movie
          </Link>
          {props.onToggleFavorite && (
            <button
              className="btn btn--ghost favorite-button"
              aria-pressed={props.isFavorite}
              onClick={function () {
                props.onToggleFavorite(movie);
              }}
            >
              {props.isFavorite ? "♥ Remove" : "♡ Favorite"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default MovieCard;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Reuses one movie poster, title, rating, details link, and favorite control.
PROPS:
- movie provides TMDB fields; isFavorite changes the button; onToggleFavorite handles the click.
STATE / HOOKS: None.
EVENTS:
- The favorite button sends the whole movie back to App through the prop function.
API / DATA:
- Movie fields come from TMDB and getImageUrl builds the poster address.
CONNECTED FILES:
- Roulette, DirectorDetails, and Favorites map movie arrays into MovieCard.
TEAM EXPLANATION:
- One component can show movies in several pages because the changing information arrives through props. Missing posters use a safe placeholder instead of a broken image.
==================================================
*/
