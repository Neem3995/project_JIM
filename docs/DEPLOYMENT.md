# JIM Deployment Record

## Release status

**LIVE WITH REVIEW FLAG 001**

The React application, routes, responsive design, and missing-token behavior are live. Real TMDB results require the environment variable described below.

## Netlify project

```text
Site name: jim-journey-into-movies
Production URL: https://jim-journey-into-movies.netlify.app
Admin URL: https://app.netlify.com/projects/jim-journey-into-movies
Deployment date: 2026-08-10
Production deploy ID: 6a7a34f4bf6499ee9bb01134
```

Verified preview:

```text
https://6a7a344797b2b4f00f637c3e--jim-journey-into-movies.netlify.app
```

## Git source

```text
Repository: Neem3995/project_JIM
Branch: agent/jim-react-foundation
Deployed application commit: ffbb36b
Commit message: polish cinematic CSS theme and document Codex release handoff
```

The final release-documentation commit was created after the production upload. It does not change the deployed React or CSS files.

## Build configuration

Netlify reads `netlify.toml`:

```text
Build command: npm run build
Publish directory: dist
```

`public/_redirects` contains the SPA fallback so direct addresses such as `/roulette`, `/favorites`, `/movie/123`, and `/director/456` return `index.html` instead of a Netlify 404.

## Release verification

- `npm install`: PASS, zero reported vulnerabilities
- `npm run lint`: PASS, zero warnings or errors
- `npm run build`: PASS
- Production CSS: 19.82 kB before gzip
- Production JavaScript: 253.81 kB before gzip, 80.13 kB gzip
- `git diff --check`: PASS
- 22 of 22 handwritten `.jsx`, `.js`, and `.css` files include `FILE NOTES`
- No credential-like JWT was found
- `.env.local`, `node_modules`, `dist`, and `.netlify` are not tracked
- Desktop local browser QA: PASS
- 390x844 mobile browser QA: PASS
- Netlify preview Home and direct routes: PASS
- Netlify production Home, About, and Roulette: PASS
- Production browser console: no warnings or errors

## Required TMDB environment variable

The Netlify site does not currently have a verified TMDB credential. To enable real results:

1. Open the Netlify project dashboard.
2. Open the environment-variable settings.
3. Add `VITE_TMDB_API_TOKEN` using the team's TMDB API Read Access Token.
4. Do not paste the value into Git, source files, screenshots, logs, or documentation.
5. Trigger a new production deploy.
6. Test filter, spin, movie, director, Director Lock, reroll, unlock, and favorite behavior.
7. Update Review Flag 001 with the test evidence.

## Safe redeployment

From `%USERPROFILE%\Desktop\project_JIM`:

```powershell
npm install
npm run lint
npm run build
npx netlify status
npx netlify deploy
```

Test the preview URL first. When the preview is correct:

```powershell
npx netlify deploy --prod
```

Never deploy production after a failed lint or build. Never put a credential in `netlify.toml`.

## Known limitations

- Live TMDB success flows remain unverified without the token.
- Favorites are stored only in the current browser.
- Director Lock clears after a full page refresh.
- The frontend build can expose a Vite environment value to determined visitors; this is an accepted class-project limitation.
