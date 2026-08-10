import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import DirectorLockBanner from "./components/DirectorLockBanner.jsx";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import About from "./pages/About.jsx";
import DirectorDetails from "./pages/DirectorDetails.jsx";
import Favorites from "./pages/Favorites.jsx";
import Home from "./pages/Home.jsx";
import MovieDetails from "./pages/MovieDetails.jsx";
import NotFound from "./pages/NotFound.jsx";
import Roulette from "./pages/Roulette.jsx";

function App() {
  // favorites and the director lock belong here because several pages use them
  const [favorites, setFavorites] = useState(function () {
    const savedFavorites = localStorage.getItem("jimFavorites");

    if (savedFavorites) {
      try {
        return JSON.parse(savedFavorites);
      } catch {
        return [];
      }
    }

    return [];
  });
  const [lockedDirector, setLockedDirector] = useState(null);

  useEffect(function () {
    localStorage.setItem("jimFavorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(function () {
    document.documentElement.classList.toggle("jim-locked", Boolean(lockedDirector));

    return function () {
      document.documentElement.classList.remove("jim-locked");
    };
  }, [lockedDirector]);

  function handleToggleFavorite(movie) {
    const movieIsSaved = favorites.some(function (favorite) {
      return favorite.id === movie.id;
    });

    if (movieIsSaved) {
      setFavorites(
        favorites.filter(function (favorite) {
          return favorite.id !== movie.id;
        }),
      );
    } else {
      setFavorites([...favorites, movie]);
    }
  }

  function checkFavorite(movieId) {
    return favorites.some(function (favorite) {
      return favorite.id === Number(movieId);
    });
  }

  function handleLockDirector(director) {
    setLockedDirector({
      id: director.id,
      name: director.name,
    });
  }

  function handleUnlockDirector() {
    setLockedDirector(null);
  }

  return (
    <div className="app-shell">
      <div className="jim-grain" aria-hidden="true"></div>
      <div className="jim-vignette" aria-hidden="true"></div>
      <Navbar favorites={favorites} lockedDirector={lockedDirector} />
      <DirectorLockBanner
        lockedDirector={lockedDirector}
        onUnlockDirector={handleUnlockDirector}
      />

      <div className="app-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/roulette"
            element={
              <Roulette
                lockedDirector={lockedDirector}
                onLockDirector={handleLockDirector}
                onUnlockDirector={handleUnlockDirector}
                onToggleFavorite={handleToggleFavorite}
                checkFavorite={checkFavorite}
              />
            }
          />
          <Route
            path="/movie/:movieId"
            element={
              <MovieDetails
                onLockDirector={handleLockDirector}
                onToggleFavorite={handleToggleFavorite}
                checkFavorite={checkFavorite}
              />
            }
          />
          <Route
            path="/director/:directorId"
            element={
              <DirectorDetails
                lockedDirector={lockedDirector}
                onLockDirector={handleLockDirector}
                onUnlockDirector={handleUnlockDirector}
                onToggleFavorite={handleToggleFavorite}
                checkFavorite={checkFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Owns shared favorites and Director Lock state, then connects every page route.
PROPS: None.
STATE / HOOKS:
- useState stores favorites and the currently locked director.
- useEffect saves favorites in localStorage when the array changes.
EVENTS:
- The handlers add or remove favorites and lock or unlock a director.
API / DATA:
- Movie data reaches App through page event handlers. App does not fetch TMDB directly.
CONNECTED FILES:
- Receives pages from src/pages and shared layout pieces from src/components.
TEAM EXPLANATION:
- App is the closest common parent for information used on more than one page. It passes that information and its handlers down through easy-to-follow props.
==================================================
*/
