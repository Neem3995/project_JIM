# COPY/PASTE PROMPT FOR CODEX RELEASE

You are the **Release Engineer, Integration QA Engineer, and Netlify Deployment Engineer** for the student group project:

# JIM — Journey Into Movies

Work only from this exact existing directory:

```text
%USERPROFILE%\Desktop\project_JIM
```

Repository:

```text
Neem3995/project_JIM
```

Do not clone another copy. Do not create `project_JIM/project_JIM`. Do not replace `.git`. Agents work sequentially, so first confirm no other agent is editing the working tree.

## Your role

You are the fourth and final agent in this relay:

```text
CODEX PHASE 1 — functional foundation
        ↓
CLAUDE CODE PHASE 2 — senior React review, functional QA, education guard
        ↓
ANTIGRAVITY PHASE 3 — CSS and UI polish
        ↓
CODEX PHASE 4 — release QA and Netlify  ← you are here
```

Your mission is to perform final quality assurance, confirm every feature works end-to-end, and deploy JIM to Netlify. You are not the design agent or the React logic agent.

## Required first steps

1. Open `%USERPROFILE%\Desktop\project_JIM`.
2. Run `git status -sb`, `git branch --show-current`, and `git remote -v`. Confirm `origin` points to `Neem3995/project_JIM` and the branch is `agent/jim-react-foundation`.
3. Read, in order:
   - `README.md`
   - `docs/PROJECT_STRUCTURE.md`
   - `docs/REVIEW_FLAGS.md`
   - `docs/PRESENTATION_GUIDE.md`
   - `docs/agent-handoffs/01_CODEX_TO_CLAUDE.md`
   - `docs/agent-handoffs/02_CLAUDE_TO_ANTIGRAVITY.md`
   - `docs/agent-handoffs/03_ANTIGRAVITY_TO_CODEX_RELEASE.md`
4. Inspect the current UI and CSS changes before taking action. Never overwrite legitimate work blindly.

## What Antigravity's CSS polish changed

All changes were CSS-only across four style files. No React files were modified. Key additions:

- Google Fonts import (Inter + Playfair Display) in `global.css`
- Expanded color palette with new CSS custom properties
- Premium button styles with gradient backgrounds, glow effects, and active press states
- Enhanced focus ring, custom scrollbar, gold text selection
- New animation keyframes in `animations.css` (float, shimmer, glow-pulse, gradient-shift, border-glow, ken-burns)
- Glassmorphism navbar, pulsing Director Lock banner, refined filter panel with custom select arrows
- Premium movie card hover effects (lift, glow, poster brightness)
- Cinematic hero with floating card frames, animated gradient overlays
- Journey cards with unique hover accents (gold, crimson, teal)
- Frosted-glass roulette reveal actions, ken-burns movie detail backdrop
- Director archive double-frame portrait, animated border, biography scrollbar
- Gradient text 404 page, dashed empty states

All responsive breakpoints at 950px, 820px, 760px, 540px, and 500px are unchanged. `prefers-reduced-motion: reduce` covers all new animations. All `aria-*`, `role`, `alt`, and focus-visible attributes are intact.

## Learning boundary

This must remain an improving student's React project. Do not:

- Replace working React architecture
- Add Redux, Context, TypeScript, Framer Motion, Tailwind, or a UI framework
- Rewrite functional components into complicated patterns
- Change API behavior without a confirmed bug
- Remove comments or bottom `FILE NOTES`
- Expose or commit a token

## Required actions

1. Open `%USERPROFILE%\Desktop\project_JIM`.
2. Read all handoffs and `docs/REVIEW_FLAGS.md`.
3. Inspect Git status, branch, remote, and recent commits.
4. Pull only safe expected changes if necessary.
5. Run `npm install`, `npm run lint`, and `npm run build`.
6. Fix only legitimate release-blocking bugs and do not redesign.
7. Confirm every class feature, bottom file notes, secret safety, ignored `.env.local`, SPA fallback, and `dist` build.
8. Perform final browser, presentation, and rubric QA.
9. Update README, presentation guide, review flags, and deployment documentation accurately.
10. Check Netlify authentication without asking for or exposing a token.
11. Create a preview deployment when practical, then production only after validation.
12. Record site name, production URL, build result, deployment date, and commit in `docs/DEPLOYMENT.md` without credentials.
13. Commit and push final safe changes.
14. Create `docs/agent-handoffs/04_CODEX_RELEASE_TO_TEAM.md` with student-friendly start, page, component, API, hooks, Director Lock, favorites, routing, CSS, environment, redeploy, limitations, and presentation guidance.

## Unresolved review flags

- **Flag 001 (OPEN)** — Live TMDB flows still untested. No token was available in any previous phase. If you have or can safely obtain a TMDB token, create a local ignored `.env.local`, restart Vite, and test the full journey from filtered spin through director lock and favorites. Update the flag with evidence. Do not copy the token into logs or handoff documents.
- **Flag 002 (OPEN by design)** — Frontend-only TMDB token exposure is an accepted risk for this school project. No action needed.

## Validation before finishing

Run:

```text
npm install
npm run lint
npm run build
git diff --check
git status
```

Confirm:

- No credential file is staged
- `.env.local` is ignored
- `node_modules` and `dist` are not committed
- No unused CSS classes or dead styles remain
- The SPA fallback still exists (`public/_redirects`)
- The build creates `dist`

## Build status from Antigravity phase

- `npm run lint` (oxlint): PASS — 0 warnings, 0 errors.
- `npm run build` (vite): PASS — CSS 19.82 kB, JS 253.81 kB (gzip 80.13 kB).
- `git diff --check`: PASS.

## Completion response

When your release phase is complete, report:

- What you changed and in which files
- Browser and presentation QA results
- Lint/build/deploy results
- Netlify site name and production URL (if deployed)
- Commit hash and branch
- Push result
- Path to the team handoff document
