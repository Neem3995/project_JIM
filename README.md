# JIM — Journey Into Movies

> Discover a movie. Discover the filmmaker behind it. Follow the rabbit hole.

JIM is a React movie-roulette application for anyone who spends too long deciding what to watch. A user can set a few preferences, let JIM choose one TMDB movie, open its details, explore the director's filmography, and lock that director for a more focused roulette journey.

## Main features

- Cinematic interactive landing page
- Movie roulette with genre, decade, rating, and runtime filters
- Random selection from matching TMDB results
- Movie details and director credit lookup
- Director Archive with reusable movie cards
- Director Lock and director-specific rerolling
- Favorites saved in the current browser with `localStorage`
- Loading, error, empty, missing-image, and missing-director states
- Responsive SPA routes with no full-page reloads

## Tech stack

- React 19 with functional components and JSX
- JavaScript
- Vite
- React Compiler
- React Router
- TMDB API
- CSS with responsive media queries
- Netlify-ready SPA configuration

## Install and run

The official working directory for this group project is:

```text
%USERPROFILE%\Desktop\project_JIM
```

From PowerShell:

```powershell
cd "$env:USERPROFILE\Desktop\project_JIM"
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open the local address Vite prints in the terminal.

## Environment variable

Get a TMDB API Read Access Token from your own TMDB account. Open `.env.local` and replace the placeholder:

```text
VITE_TMDB_API_TOKEN=your_tmdb_token_here
```

Restart `npm run dev` after changing an environment file.

Important security rules:

- Never commit `.env.local`.
- Never paste a real token into source code, documentation, screenshots, or chat.
- `.gitignore` ignores files ending in `.local`.
- `.env.example` contains only a placeholder and is safe to commit.

## Routes

| Route | Page |
| --- | --- |
| `/` | Landing page and project journey |
| `/roulette` | Filters, random selection, result reveal, and Director Lock roulette |
| `/movie/:movieId` | One movie's details and director credit |
| `/director/:directorId` | Director biography and directed filmography |
| `/favorites` | Saved movies in this browser |
| `/about` | Purpose and plain-language project explanation |

Unknown routes display a custom 404 page.

## Project structure

```text
src/components   reusable interface pieces
src/pages        full views connected to routes
src/services     TMDB fetch functions
src/styles       shared, component, page, and animation CSS
docs             structure, presentation, review, and agent handoff notes
public           favicon and Netlify SPA redirect
```

See [`docs/PROJECT_STRUCTURE.md`](docs/PROJECT_STRUCTURE.md) for the detailed tree.

## React concepts demonstrated

- `useState` for filters, movie results, API status, favorites, and Director Lock
- `useEffect` for API loading and favorite persistence
- Props for state values and event handlers
- `.map()` for genres, movie cards, genres, and favorites
- Conditional rendering for all important page states
- `onClick`, `onChange`, and `onSubmit` events
- `fetch()` with `async`/`await`
- `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, and `useParams`

## TMDB usage

All requests live in `src/services/tmdb.js`. JIM currently uses TMDB endpoints for:

- movie genres
- movie discovery
- movie details
- movie credits
- person details
- person movie credits

The service checks `response.ok`, converts successful responses to JSON, and throws readable errors. Pages catch those errors and keep the application running.

## Build and lint

```powershell
npm run lint
npm run build
```

The production build is created in `dist`.

## Live deployment

JIM is deployed at:

```text
https://jim-journey-into-movies.netlify.app
```

Netlify project name: `jim-journey-into-movies`

The repository includes:

- `netlify.toml` with `npm run build` and `dist`
- `public/_redirects` with the SPA fallback

Add `VITE_TMDB_API_TOKEN` through Netlify's environment-variable settings, then trigger a new production deploy to enable live TMDB results. Do not place a token in `netlify.toml`.

See [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) for the verified release record and redeployment steps.

## Known limitations

- A TMDB token is required for live movie and director results.
- Because this is a frontend-only class project, the browser must receive the TMDB token at build time. A server-side proxy is a future security hardening option.
- Favorites are saved only in one browser and do not sync between devices.
- Director Lock is session-only and clears on a page refresh.
- Search and advanced discover pagination are intentionally outside this MVP.

## Future improvements

- Add optional movie search after the main experience is fully reviewed.
- Add a small server-side API proxy in a later course scope.
- Add more visual polish and CSS-only roulette movement.
- Add user-controlled persistence for Director Lock.
- Complete live TMDB browser QA with a locally configured token.

## Documentation

- [`docs/PROJECT_STRUCTURE.md`](docs/PROJECT_STRUCTURE.md)
- [`docs/PRESENTATION_GUIDE.md`](docs/PRESENTATION_GUIDE.md)
- [`docs/REVIEW_FLAGS.md`](docs/REVIEW_FLAGS.md)
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md)
- [`docs/agent-handoffs/01_CODEX_TO_CLAUDE.md`](docs/agent-handoffs/01_CODEX_TO_CLAUDE.md)
- [`docs/agent-handoffs/04_CODEX_RELEASE_TO_TEAM.md`](docs/agent-handoffs/04_CODEX_RELEASE_TO_TEAM.md)

This product uses the TMDB API but is not endorsed or certified by TMDB.
