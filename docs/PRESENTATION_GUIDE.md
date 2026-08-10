# JIM Presentation Guide

## Application

### What does JIM do?

JIM helps a user choose a movie instead of endlessly scrolling. The user can set simple preferences, spin the roulette, see one movie, learn who directed it, explore that filmmaker's work, and lock the director for more focused random choices.

### Who uses it?

The primary user is a movie fan who wants a useful surprise and may enjoy following one filmmaker's work after the first discovery.

## Components

The project has more than the required five components:

- `Navbar` keeps navigation consistent.
- `Footer` keeps the TMDB credit on every page.
- `FilterPanel` controls the roulette choices.
- `MovieCard` displays the same kind of movie in Roulette, Director Archive, and Favorites.
- `DirectorLockBanner` keeps the current lock visible.
- `Loading` and `ErrorMessage` keep API states reusable.

They are separate because each piece has one clear responsibility and is reused or keeps a page easier to read.

## Hooks

### `useState`

- `App.jsx`: favorites and Director Lock
- `Roulette.jsx`: filters, genres, selected movie, selected director, loading, and error
- `MovieDetails.jsx`: movie, director, loading, error, and retry number
- `DirectorDetails.jsx`: director, films, loading, error, and retry number

### `useEffect`

- `App.jsx`: saves favorites to `localStorage` whenever the array changes
- `Roulette.jsx`: loads genre choices once when the page opens
- `MovieDetails.jsx`: fetches when the route movie ID or retry number changes
- `DirectorDetails.jsx`: fetches when the route director ID or retry number changes

The effects have intentional dependency arrays so they do not run in loops.

## Props

`App.jsx` passes shared values and handler functions to pages. A clear example is `MovieCard`, which receives a `movie`, an `isFavorite` boolean, and an `onToggleFavorite` function. That lets the same component display different movie objects without owning duplicate state.

## API

JIM uses The Movie Database (TMDB). It fetches genres, discover results, movie details, movie credits, person details, and person movie credits.

The service file creates URLs, calls `fetch()`, checks `response.ok`, converts the response to JSON, and returns the data. The pages use `async`/`await` and catch request errors so the app does not crash.

## Navigation

`BrowserRouter` wraps the app in `main.jsx`. `Routes` and `Route` connect URL paths to page components in `App.jsx`. `Link` and `NavLink` update the route without asking the browser to reload the full HTML page. `useParams` reads movie and director IDs from detail URLs.

## Director Lock

When a lock button is clicked, `App.jsx` stores a small director object containing the ID and name. Roulette checks that prop before fetching:

- no lock: call `discoverMovies(filters)`
- director locked: call `getDirectorMovies(directorId)`

Both paths return a movie array. Roulette uses `Math.floor(Math.random() * movieOptions.length)` to choose one item. Unlocking sets the shared value back to `null`.

## Favorites

The favorite handler checks whether the movie ID already exists. It uses `filter()` to remove a saved movie or the spread operator to create a new array with the movie added. A separate effect saves the updated array in the current browser.

## Conditional rendering

Useful examples include:

- the lock banner returns `null` when there is no director lock
- loading and error components appear only in those states
- missing posters and portraits use placeholders
- missing directors display a readable fallback
- Favorites displays an empty state when the array has no movies
- Roulette changes between its normal filters and director-specific mode

## Actual project challenges

### Empty repository

The GitHub repository contained no commits. The solution was to initialize Vite inside the existing cloned repository so its `.git` directory and correct remote stayed intact.

### Current Vite React Compiler setup

The current Vite React plugin uses a separate Babel integration for React Compiler. The setup follows the official React documentation and keeps that build detail out of the student components.

### Hook dependency warnings

The first lint run warned about detail-page loading functions. Retry was changed to a simple counter, and each effect now depends on the route ID and retry number. The next lint run should stay clean.

### Live API verification

No local TMDB token was available during Phase 1. The no-token error and retry interface were browser-tested, but live movie, director, lock, and favorite flows must be repeated with a locally configured token. This is recorded in `docs/REVIEW_FLAGS.md` instead of being presented as verified.

### Netlify release

The project had no existing Netlify site, so final Codex created and linked `jim-journey-into-movies`. A preview deployment was tested before production. Home, About, Roulette, and direct nested routes were verified on the hosted build with a clean browser console.

Production URL:

```text
https://jim-journey-into-movies.netlify.app
```

The interface is live, but TMDB results still require `VITE_TMDB_API_TOKEN` in Netlify's environment-variable settings. This limitation should be explained during a demo instead of presenting live API behavior as verified.

## Suggested live demo order

1. Show Home and explain the project problem.
2. Open Roulette and change two filters.
3. Spin JIM and point to `selectedMovie` state.
4. Favorite the result.
5. Open Movie Details and identify the director.
6. Open Director Archive and point to the mapped `MovieCard` components.
7. Lock the director and return to Roulette.
8. Reroll to demonstrate the data-source change.
9. Open Favorites.
10. Briefly show `App.jsx`, `Roulette.jsx`, and `tmdb.js` in the editor.

## One-sentence closing

JIM combines simple React state, props, routing, and fetch requests to turn one random movie into a journey through a filmmaker's work.
