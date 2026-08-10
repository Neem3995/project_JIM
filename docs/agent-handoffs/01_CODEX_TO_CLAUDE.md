# CODEX → CLAUDE CODE HANDOFF

## PROJECT

JIM — Journey Into Movies

## DIRECTORY

```text
%USERPROFILE%\Desktop\project_JIM
```

## REPOSITORY

```text
Neem3995/project_JIM
```

## CURRENT GIT STATUS

- Branch: `agent/jim-react-foundation`
- Remote: `origin` → `https://github.com/Neem3995/project_JIM.git`
- The remote was empty at the beginning of Phase 1.
- Expected working tree after the Codex documentation commit: clean.
- Never create a nested `project_JIM/project_JIM` directory.

## WHAT CODEX COMPLETED

- [x] Cloned the existing empty GitHub repository into the required desktop directory
- [x] Preserved the original `.git` directory and verified `origin`
- [x] Initialized Vite, React 19, JavaScript, and React Compiler
- [x] Installed React Router
- [x] Created a simple component/page/service/style structure
- [x] Added Home, Roulette, Movie Details, Director Details, Favorites, About, and 404 routes
- [x] Centralized TMDB `fetch()` requests in `src/services/tmdb.js`
- [x] Added genre, decade, rating, and runtime filters
- [x] Added understandable random array-index selection
- [x] Added movie credit lookup for a person whose job is Director
- [x] Added Director Archive and mapped reusable MovieCard components
- [x] Added Director Lock, global lock banner, director-specific roulette, and unlock controls
- [x] Added favorite add/remove behavior with immutable array updates and localStorage
- [x] Added loading, error, retry, empty, missing-image, and missing-director states
- [x] Added responsive dark cinematic CSS and reduced-motion support
- [x] Added semantic labels, focus styles, alt text, buttons, and status roles
- [x] Added required bottom `FILE NOTES` to all 22 handwritten `.jsx`, `.js`, and `.css` files
- [x] Added README, project structure guide, presentation guide, and review flags
- [x] Added Netlify build settings and SPA fallback

## CURRENT ARCHITECTURE

`main.jsx` starts React and BrowserRouter. `App.jsx` owns favorites and the currently locked director because several routes need them. Route pages own their page-specific API results, filters, loading, and errors. Pages use named functions in `src/services/tmdb.js` and pass movie objects into reusable components. This is intentional simple prop drilling; there is no Context, custom hook, state library, backend, or service class.

## WORKING FEATURES

- [x] Landing page and SPA navigation
- [x] Controlled roulette filters
- [x] Random movie selection logic
- [x] Movie details route
- [x] Director credit lookup
- [x] Director details and directed-film archive
- [x] Director Lock state and director-only reroll logic
- [x] Favorite add/remove and browser persistence
- [x] Missing-token error and retry
- [x] Empty Favorites page
- [x] Responsive desktop and mobile foundation
- [x] Netlify direct-route fallback configuration

Live TMDB success flows require the local token described in Review Flag 001.

## KNOWN ISSUES

- [ ] Live TMDB movie/director flows were not browser-tested because no credential was available.
- [ ] Browser-side Vite environment variables are not truly secret; a proxy remains future hardening outside current course scope.
- [ ] Director Lock is intentionally session-only.
- [ ] Discover uses one reasonable result page rather than advanced pagination.

## REVIEW FLAGS

Read [`docs/REVIEW_FLAGS.md`](../REVIEW_FLAGS.md) before changing API or deployment behavior. Do not delete open flags. Resolve them in place with evidence.

## FILES CLAUDE SHOULD REVIEW FIRST

1. `docs/REVIEW_FLAGS.md`
2. `src/App.jsx`
3. `src/pages/Roulette.jsx`
4. `src/services/tmdb.js`
5. `src/pages/MovieDetails.jsx`
6. `src/pages/DirectorDetails.jsx`
7. `src/components/MovieCard.jsx`
8. `src/styles/global.css`
9. `src/styles/components.css`
10. `src/styles/pages.css`
11. `README.md`
12. `docs/PRESENTATION_GUIDE.md`

## DO NOT CHANGE

- Preserve the beginner-readable React level and regular function style.
- Preserve App ownership of favorites and Director Lock unless there is a proven bug.
- Preserve the named TMDB service functions unless a real API issue requires a small correction.
- Preserve the bottom `FILE NOTES` sections.
- Preserve the CSS-class hooks for the later Antigravity visual pass.
- Do not add TypeScript, Context, Redux, custom hooks, Axios, Tailwind, Framer Motion, a backend, or authentication.
- Do not redesign the application visually during the Claude review phase.
- Do not commit `.env.local` or expose a TMDB token.

## RECOMMENDED CLAUDE PRIORITIES

1. Inspect Git status, branch, remote, and all handoff documents.
2. Configure a local ignored TMDB token only if one is already safely available to the developer; never request it in chat.
3. Run the full live journey: filters → spin → movie → director → lock → reroll → unlock → favorite.
4. Check TMDB response assumptions, especially person movie credits and missing fields.
5. Review state ownership, effect dependencies, props, naming, comments, and component boundaries against course scope.
6. Check desktop, tablet, and phone behavior plus keyboard focus.
7. Fix only confirmed bugs or clarity problems with simple code.
8. Update review flags with exact evidence.
9. Run lint and build again.
10. Commit/push safe reviewed changes and create the Antigravity handoff and complete prompt.

## TEST RESULTS

- `npm run lint`: initial run found two effect dependency warnings; retry logic was corrected. Final rerun is recorded in the latest Codex task summary.
- `npm run build`: PASS; Vite generated `dist` successfully.
- `git diff --check`: PASS.
- File-note scan: PASS; 22 of 22 handwritten source/style files contain `FILE NOTES`.
- Credential file staging check: PASS; only `.env.example` was staged.
- Browser QA: PASS for Home, Roulette navigation, controlled decade select, missing-token error/retry, Favorites empty state, About route, 390×844 responsive layout, and zero console warnings/errors.
- Live TMDB success flow: NOT RUN; see Review Flag 001.

## LAST IMPLEMENTATION COMMIT

```text
83b8686 build movie roulette foundation
```

The documentation and this handoff are included in the following focused documentation commit.
