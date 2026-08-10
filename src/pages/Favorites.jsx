import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard.jsx";

function Favorites(props) {
  return (
    <main className="page">
      <div className="shell">
      <header className="vault-head">
        <div>
        <p className="eyebrow">Your watch shelf</p>
        <h1 className="vault-head__title display">Favorites</h1>
        <p>Movies stay here in this browser until you remove them.</p>
        </div>
        <p className="eyebrow">{props.favorites.length} saved</p>
      </header>

      {props.favorites.length > 0 ? (
        <div className="favorite-grid">
          {props.favorites.map(function (movie) {
            return (
              <MovieCard
                key={movie.id}
                movie={movie}
                isFavorite={true}
                onToggleFavorite={props.onToggleFavorite}
              />
            );
          })}
        </div>
      ) : (
        <section className="vault-empty">
          <p className="eyebrow">The shelf is empty</p>
          <h2 className="vault-empty__title display">Save something worth remembering.</h2>
          <Link className="btn btn--gold" to="/roulette">
            Find a movie
          </Link>
        </section>
      )}
      </div>
    </main>
  );
}

export default Favorites;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Displays saved movies or a useful empty state.
PROPS:
- favorites is the App array and onToggleFavorite removes a clicked movie.
STATE / HOOKS: None. App.jsx owns the data.
EVENTS:
- MovieCard buttons call the favorite handler; the empty-state Link opens Roulette.
API / DATA:
- Saved movie objects originally came from TMDB and are kept in localStorage by App.
CONNECTED FILES:
- App.jsx supplies the data and MovieCard displays each array item.
TEAM EXPLANATION:
- Favorites demonstrates props and array mapping without making a second copy of the state. Removing a favorite updates App, which immediately sends the smaller array back to this page.
==================================================
*/
