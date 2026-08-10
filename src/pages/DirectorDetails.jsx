import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage.jsx";
import Loading from "../components/Loading.jsx";
import MovieCard from "../components/MovieCard.jsx";
import {
  getDirectorDetails,
  getDirectorMovies,
  getImageUrl,
} from "../services/tmdb.js";

function DirectorDetails(props) {
  const { directorId } = useParams();
  const [director, setDirector] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryNumber, setRetryNumber] = useState(0);

  useEffect(function () {
    async function loadDirector() {
      setLoading(true);
      setError("");

      try {
        const directorData = await getDirectorDetails(directorId);
        const movieData = await getDirectorMovies(directorId);
        const sortedMovies = [...movieData].sort(function (firstMovie, secondMovie) {
          return (secondMovie.release_date || "").localeCompare(firstMovie.release_date || "");
        });

        setDirector(directorData);
        setMovies(sortedMovies);
      } catch (requestError) {
        setError(`JIM could not open this director archive. ${requestError.message}`);
      } finally {
        setLoading(false);
      }
    }

    loadDirector();
  }, [directorId, retryNumber]);

  function handleRetry() {
    setRetryNumber(retryNumber + 1);
  }

  if (loading) {
    return <Loading message="Opening the director archive..." />;
  }

  if (error) {
    return (
      <div className="page shell simple-page">
        <ErrorMessage message={error} onRetry={handleRetry} />
      </div>
    );
  }

  if (!director) {
    return null;
  }

  const profileUrl = getImageUrl(director.profile_path);
  const directorIsLocked = props.lockedDirector?.id === director.id;

  return (
    <main className="page director-page">
      <div className="shell">
      <header className="director-page__hero">
        <div className="director-hero__portrait">
          {profileUrl ? (
            <img src={profileUrl} alt={`${director.name} portrait`} />
          ) : (
            <div className="imagePlaceholder">No portrait available</div>
          )}
        </div>

        <div className="director-hero__intro">
          <p className="eyebrow">Director archive</p>
          <h1 className="director-hero__name display">{director.name}</h1>
          {director.birthday && <p>Born {director.birthday}</p>}
          <p className="director-biography">
            {director.biography || "TMDB does not currently have a biography for this filmmaker."}
          </p>
          {directorIsLocked ? (
            <button className="btn" onClick={props.onUnlockDirector}>
              Unlock director
            </button>
          ) : (
            <button
              className="btn btn--gold"
              onClick={function () {
                props.onLockDirector(director);
              }}
            >
              Lock director
            </button>
          )}
        </div>
      </header>

      <section className="director-filmography">
        <div className="section-head filmography-head">
          <p className="eyebrow">A filmography</p>
          <h2>Directed works</h2>
          <p>{movies.length} movies found in the TMDB archive.</p>
        </div>

        {movies.length > 0 ? (
          <div className="favorite-grid archive-grid">
            {movies.map(function (movie) {
              return (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isFavorite={props.checkFavorite(movie.id)}
                  onToggleFavorite={props.onToggleFavorite}
                />
              );
            })}
          </div>
        ) : (
          <p className="vault-empty">No directed movies were found for this person.</p>
        )}
      </section>
      </div>
    </main>
  );
}

export default DirectorDetails;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Presents one filmmaker like an archive and reuses MovieCard for their directed films.
PROPS:
- Receives shared Director Lock and favorite values and handlers from App.jsx.
STATE / HOOKS:
- useParams reads the director id; useState stores the person, films, page status, and retry count; useEffect fetches when the id or retry count changes.
EVENTS:
- The main button locks or unlocks this director and each movie card can toggle a favorite.
API / DATA:
- TMDB supplies person details and movie credits filtered to the Director job.
CONNECTED FILES:
- App.jsx owns shared state, MovieCard displays each film, and tmdb.js performs requests.
TEAM EXPLANATION:
- The page makes two simple API calls: one for the person and one for their movie credits. It sorts a copied movie array by release date and maps it into reusable cards.
==================================================
*/
