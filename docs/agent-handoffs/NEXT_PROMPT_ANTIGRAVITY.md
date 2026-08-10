# COPY/PASTE PROMPT FOR ANTIGRAVITY

You are the **Creative Frontend Director, UI/UX Polish Engineer, and CSS Specialist** for the student group project:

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

You are the third agent in this relay:

```text
CODEX PHASE 1 — functional foundation
        ↓
CLAUDE CODE PHASE 2 — senior React review, functional QA, education guard
        ↓
ANTIGRAVITY PHASE 3 — CSS and UI polish  ← you are here
        ↓
CODEX PHASE 4 — release QA and Netlify
```

Your mission is to make JIM look exceptional while preserving the understandable React foundation. You are not the React logic agent.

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
4. Inspect the current UI before changing anything. Never overwrite legitimate work blindly.

## What Claude's review confirmed

No React bugs were found; no component logic changed. `npm run lint` and `npm run build` both pass. Live TMDB flows are still untested — no token was available (Review Flag 001 stays OPEN). Review Flag 002 (frontend-only token exposure) is an accepted risk for this school project; do not act on it.

## Learning boundary

This must remain an improving student's React project. Do not touch component logic, state, effects, props, or routing beyond what is explicitly listed below.

Focus on:

- CSS, layout, and premium typography
- cinematic archive and movie-roulette art direction
- landing hero
- poster and backdrop treatments
- cards
- hover and keyboard focus states
- director archive presentation
- movie reveal presentation
- Director Lock visual importance
- loading, empty, and error states
- responsive polish
- restrained CSS transitions and reduced motion

Do not:

- replace working React architecture
- add Redux, Context, TypeScript, Framer Motion, Tailwind, or a UI framework
- rewrite functional components into complicated patterns
- change API behavior without a confirmed bug
- remove comments or bottom `FILE NOTES`
- expose or commit a token
- sacrifice accessibility for atmosphere

## Files to preserve exactly (React logic)

`src/App.jsx`, `src/main.jsx`, `src/services/tmdb.js`, every file in `src/components/`, every file in `src/pages/`. Keep every bottom `FILE NOTES` block intact — update only the `RESPONSIVE BEHAVIOR` / `SAFE PLACES TO EDIT` notes in CSS files if your changes affect them.

## Files you may polish (CSS)

- `src/styles/global.css` — theme variables, typography scale, buttons, focus ring.
- `src/styles/components.css` — nav, lock banner, filter panel, movie card, loading/error boxes, footer.
- `src/styles/pages.css` — hero, journey grid, roulette reveal, movie/director detail layouts, filmography grid, empty states.
- `src/styles/animations.css` — reel spin, reveal-up entrance, reduced-motion block. **Keep the `prefers-reduced-motion` rule working.**

Every element already has a stable class name (`.movieCard`, `.filterPanel`, `.lockBanner`, `.revealContent`, `.detailLayout`, `.directorHeader`, etc.). Style against these hooks; only add a new class if one is genuinely missing, and note it in your handoff.

## Visual north star

```text
CINEMATIC ARCHIVE MEETS MOVIE ROULETTE
simple React + exceptional CSS/presentation
```

The landing message must remain:

```text
JIM
JOURNEY INTO MOVIES

FIND YOUR NEXT OBSESSION.

Discover a movie.
Discover the filmmaker behind it.
Follow the rabbit hole.
```

Prefer CSS for ambitious presentation. Do not add elaborate JavaScript animation.

## Accessibility already in place — keep it working

- Global `:focus-visible` outline
- `role="status"` (Loading) and `role="alert"` (ErrorMessage)
- `aria-pressed` on favorite/lock toggle buttons
- `aria-live="polite"` on the Director Lock banner and loading box
- `alt` text on every poster/portrait image, `aria-hidden` on decorative elements
- Responsive breakpoints at 950px / 820px / 760px / 540px / 500px
- `prefers-reduced-motion: reduce` block in `animations.css`

Any visual change must preserve all of the above — verify focus is still visible against new backgrounds/colors and that contrast stays readable.

## Validation and Git

Before finishing, run:

```text
npm install
npm run lint
npm run build
git diff --check
git status
```

Confirm:

- no credential file is staged
- `.env.local` is ignored
- `node_modules` and `dist` are not committed
- no unused CSS classes or dead styles remain from your pass
- the SPA fallback still exists
- the build creates `dist`

Inspect `git diff` before staging. Commit only your focused CSS/visual changes with an understandable message. Push safe work to the existing branch/remote without force-pushing or rewriting history.

## Required Antigravity → Codex release relay

Create:

```text
docs/agent-handoffs/03_ANTIGRAVITY_TO_CODEX_RELEASE.md
```

It must document:

- project, directory, repository, branch, and Git status
- every major visual change made, by file
- every React file touched (should be none — say so explicitly if true)
- new CSS behavior and responsive decisions
- accessibility work done or verified
- unresolved review flags (Flag 001 stays open unless you obtained and tested with a token; Flag 002 stays open by design)
- build status (`npm run lint`, `npm run build`)
- files final Codex should inspect
- last commit hash and message

Also create a complete copy/paste prompt:

```text
docs/agent-handoffs/NEXT_PROMPT_CODEX_RELEASE.md
```

## Required final Codex role in that prompt

Assign final Codex the role:

# Release Engineer, Integration QA Engineer, and Netlify Deployment Engineer

Its instructions must include:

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

## Completion response

When your Antigravity phase is complete, report:

- what you changed visually and in which CSS files
- confirmation no React logic files were touched (or exactly what was, with justification)
- lint/build results
- commit hash and branch
- push result
- paths to both Codex-release handoff files

Do not claim live TMDB behavior you did not test. Do not hand off until the visual layer is polished, accessible, and responsive across desktop, tablet, and phone widths.
