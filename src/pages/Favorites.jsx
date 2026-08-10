import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard.jsx";

function Favorites(props) {
  return (
    <div className="favoritesPage pageWidth simplePage">
      <header className="pageIntro">
        <p className="eyebrow">Your watch shelf</p>
        <h1>Favorites</h1>
        <p>Movies stay here in this browser until you remove them.</p>
      </header>

      {props.favorites.length > 0 ? (
        <div className="movieGrid">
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
        <section className="emptyState">
          <p className="eyebrow">The shelf is empty</p>
          <h2>Save something worth remembering.</h2>
          <Link className="primaryButton" to="/roulette">
            Find a movie
          </Link>
        </section>
      )}
    </div>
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
