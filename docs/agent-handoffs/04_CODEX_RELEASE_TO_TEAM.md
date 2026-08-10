# Final Codex Release → JIM Team

## Project status

JIM is built, documented, pushed to GitHub, and deployed to Netlify.

```text
Project: JIM — Journey Into Movies
Local folder: %USERPROFILE%\Desktop\project_JIM
Repository: Neem3995/project_JIM
Branch: agent/jim-react-foundation
Live site: https://jim-journey-into-movies.netlify.app
```

The site layout and routes are production-ready. Real movie results require the team to add its TMDB token to Netlify and redeploy. Review Flag 001 stays open until that live API journey is tested.

## Start the project locally

Open PowerShell:

```powershell
cd "$env:USERPROFILE\Desktop\project_JIM"
npm install
Copy-Item .env.example .env.local
npm run dev
```

Replace the placeholder inside `.env.local` with the team's TMDB API Read Access Token. Never commit `.env.local`.

## What each page does

- **Home `/`** introduces JIM and links into Roulette.
- **Roulette `/roulette`** collects filters and randomly chooses a movie.
- **Movie Details `/movie/:movieId`** shows one movie and finds its director from credits.
- **Director Archive `/director/:directorId`** shows a biography and mapped filmography cards.
- **Favorites `/favorites`** shows movies saved in this browser.
- **About `/about`** explains the project and Director Lock.
- Unknown routes show the custom Lost Reel 404 page.

## Where the main code lives

```text
src/App.jsx          shared favorites, Director Lock, and routes
src/components/      reusable navigation, cards, filters, loading, and errors
src/pages/           one component for each full page
src/services/tmdb.js every TMDB fetch function and image URL helper
src/styles/          global, component, page, and animation CSS
```

See `docs/PROJECT_STRUCTURE.md` for the complete tree.

## Components and props

`MovieCard` is the clearest reusable-props example. Roulette, Director Archive, and Favorites each pass a different movie object into the same card. The card also receives the favorite state and click handler through props.

`FilterPanel`, `DirectorLockBanner`, `Loading`, `ErrorMessage`, `Navbar`, and `Footer` keep repeated interface responsibilities out of the page files.

## Hooks

- `useState` stores favorites, Director Lock, filters, results, loading, errors, and API data.
- `useEffect` loads API information after route IDs change and saves favorites to `localStorage`.
- `useParams` reads movie and director IDs from the route.

There is no Redux, Context, TypeScript, custom-hook system, or advanced state library.

## How API requests work

`src/services/tmdb.js` contains regular named functions that:

1. build a TMDB URL
2. call `fetch()`
3. check `response.ok`
4. convert the response to JSON
5. return the data or throw a readable error

The file reads `VITE_TMDB_API_TOKEN`. The source contains no real token.

## How Director Lock works

`App.jsx` stores a small director object with an ID and name. Roulette checks that state:

- no locked director → use normal movie discovery and filters
- locked director → fetch that director's movies and choose from that array

Unlock sets the shared state back to `null`, which restores normal roulette.

## How favorites work

The favorite handler checks movie IDs. It uses `filter()` to remove a movie and the spread operator to add one without mutating the array. An effect saves the array in this browser's `localStorage`.

## How routing works

`BrowserRouter` starts in `src/main.jsx`. `App.jsx` connects paths to pages with `Routes` and `Route`. `Link` and `NavLink` change views without reloading the whole page. Netlify's redirect file supports direct route visits.

## Where visual styles live

- `global.css`: Lovable color variables, Bodoni/Archivo typography, atmosphere, buttons, focus ring
- `components.css`: navigation, filters, poster cards, lock banner, loading, errors, film strip, footer
- `pages.css`: projector hero, roulette reveal, movie details, director archive, vault, and about layouts
- `animations.css`: visual keyframes and reduced-motion protection
- `responsive.css`: Lovable's 1200, 900, and 600 pixel layout changes

The final Lovable visual transfer keeps the visual complexity in CSS. The React behavior was preserved.

## Environment variables

Local development uses `.env.local`:

```text
VITE_TMDB_API_TOKEN=your_tmdb_token_here
```

Production uses the same variable name in Netlify's environment settings. After adding or changing it, create a new production deploy because Vite reads it during the build.

## Redeploy safely

```powershell
cd "$env:USERPROFILE\Desktop\project_JIM"
npm install
npm run lint
npm run build
npx netlify status
npx netlify deploy
```

Open and test the preview URL. If it passes:

```powershell
npx netlify deploy --prod
```

Full deployment evidence is in `docs/DEPLOYMENT.md`.

## Known limitations

- The current production site needs the TMDB variable before live movie data works.
- Favorites do not sync across browsers or devices.
- Director Lock is session-only and clears on refresh.
- Search and advanced discover pagination are intentionally outside the MVP.
- A frontend Vite token is visible to a determined visitor; the class project accepts this limitation.

## Presentation talking points

- JIM solves choice overload by returning one movie instead of another endless list.
- State in `App.jsx` is shared only when several pages need it.
- Props make `MovieCard` reusable.
- Effects load route data and save favorites.
- The Director job is found from the movie crew array.
- Director Lock changes the roulette's data source, not its random-index logic.
- React Router changes pages without a full reload.
- CSS creates the ambitious presentation while React stays explainable.

Use `docs/PRESENTATION_GUIDE.md` for the full demo order.

## Final verified results

- Lint: PASS
- Production build: PASS
- Desktop and mobile QA: PASS
- Netlify preview: PASS
- Netlify production routes: PASS
- Browser console: clean
- Secret scan: PASS
- Live TMDB success flow: PENDING TOKEN, recorded in Review Flag 001

## Safe editing rules

- Keep all bottom `FILE NOTES` sections.
- Do not commit `.env.local`, `.netlify`, `node_modules`, or `dist`.
- Do not replace the simple React architecture with an advanced pattern.
- Run lint and build before every deployment.
- Update review flags with evidence instead of guessing.
