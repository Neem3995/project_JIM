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
