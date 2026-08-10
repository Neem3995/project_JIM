# Review Flags

## REVIEW FLAG 001

Status:
OPEN

Area:
API / Functional QA

File:
`src/services/tmdb.js` and all API pages

Issue:
No `.env.local` file or process-level `VITE_TMDB_API_TOKEN` was available during Codex Phase 1. Live TMDB responses, movie reveal content, director filmography data, Director Lock rerolls, and favorites created from live results could not be browser-verified.

Confidence:
Medium

What I verified:

- API functions use the documented TMDB v3 paths and a Bearer token header.
- Every request checks `response.ok` and returns JSON.
- `npm run lint` and `npm run build` pass after the warning fix.
- Browser navigation, filters, missing-token error, retry control, empty Favorites page, About page, responsive mobile layout, and browser console were tested.

Current safe implementation:
The UI stays usable when the token is missing and tells the developer exactly which local environment variable to configure. No credential is hardcoded or committed.

Why I did not go further:
A real credential must not be invented, requested in chat, exposed in a command, or committed.

Recommended next-agent action:
Create a local ignored `.env.local` using the developer's own TMDB token, restart Vite, and test the full journey from filtered spin through director lock and favorites. Do not copy the token into logs or handoff documents.

Claude review pass (still no token available):

- Read all 22 handwritten `.jsx`/`.js`/`.css` files against the DO-NOT-CHANGE rules and course scope. No confirmed bugs found; no code changes made.
- `npm run lint`: PASS (oxlint, no warnings).
- `npm run build`: PASS, `dist` generated (253.81 kB JS / 12.67 kB CSS before gzip).
- Confirmed `src/services/tmdb.js` fails safely with a clear message when the token is missing, and every API function checks `response.ok`.
- Live TMDB success flow (filter → spin → movie → director → lock → reroll → unlock → favorite) is still NOT RUN. Flag stays OPEN until a token is added.

---

## REVIEW FLAG 002

Status:
OPEN

Area:
Security / Deployment

File:
`.env.example`, `src/services/tmdb.js`, and future Netlify settings

Issue:
Vite environment variables are included in frontend build output. `.env.local` prevents accidental Git exposure, but it does not make a browser-side TMDB token secret from a determined site visitor.

Confidence:
Medium

What I verified:
The current class-project specification explicitly keeps this phase frontend-only and says not to add a backend or Netlify Function without approval.

Current safe implementation:
The token is read only from `VITE_TMDB_API_TOKEN`; real environment files are ignored; no token appears in source, documentation, or commits.

Why I did not go further:
A server-side proxy would increase architecture and move the application beyond the current course scope.

Recommended next-agent action:
Preserve the current implementation for class scope. Record a server-side proxy as a future hardening task and only implement one after Joseph explicitly approves the expanded scope.

Claude review pass:
Joseph confirmed this is a school project and the TMDB key's secrecy is not a concern for this phase; he does not need a proxy implemented now. Recommendation stands: keep current implementation, defer any proxy work indefinitely unless scope changes.

---

## FINAL CODEX RELEASE AUDIT — 2026-08-10

Review Flag 001 remains **OPEN**.

- No `.env.local` file or process-level TMDB token was available.
- Local and hosted Home, About, Roulette, Favorites, custom 404, direct-route SPA fallback, missing-token error/retry, desktop layout, 390x844 mobile layout, and browser console were verified.
- Production is live at `https://jim-journey-into-movies.netlify.app`.
- Live TMDB success flow is still NOT RUN. Production shows the readable setup error until `VITE_TMDB_API_TOKEN` is configured in Netlify and a new deploy is created.

Review Flag 002 remains **OPEN by design**.

- No proxy or advanced architecture was added.
- Secret scanning found no JWT-like credential.
- `.env.local` remains ignored, and Netlify local state is ignored through `.netlify`.
- The accepted frontend-only class-project security decision is unchanged.

## LOVABLE VISUAL INTEGRATION AUDIT — 2026-08-10

- Connected Lovable project: `Cinematech Journeys`.
- Lovable source commit reviewed: `4b077e2cfc392df02f34f2c330c40f7f4451d66d`.
- No Lovable credits were spent; source files and the generated style guides were read without sending a build prompt.
- The Lovable CSS tokens, typography, atmosphere, component language, page composition, motion, and responsive rules were adapted to the existing JIM React components.
- JIM's existing React Router, TMDB service, favorites, roulette, and Director Lock behavior were preserved.
- Local lint/build, desktop browser QA, 390x844 mobile QA, Netlify preview QA, production route QA, and browser-console checks passed.
- Netlify environment-key inspection confirmed that `VITE_TMDB_API_TOKEN` is still absent. Review Flag 001 therefore remains OPEN.
- Production visual release: `https://jim-journey-into-movies.netlify.app`.
- Production deploy ID: `6a7a437e5ae74b74b9fc1f48`.
