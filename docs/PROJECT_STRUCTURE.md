# JIM Project Structure

```text
project_JIM/
|
|-- public/
|   |-- _redirects                  Netlify SPA fallback
|   `-- favicon.svg                 JIM browser icon
|
|-- src/
|   |-- components/
|   |   |-- DirectorLockBanner.jsx  visible global lock status
|   |   |-- ErrorMessage.jsx        reusable API error and retry
|   |   |-- FilterPanel.jsx         controlled roulette form
|   |   |-- Footer.jsx              repeated page footer
|   |   |-- Loading.jsx             reusable loading status
|   |   |-- MovieCard.jsx           reusable movie summary card
|   |   `-- Navbar.jsx              SPA navigation links
|   |
|   |-- pages/
|   |   |-- About.jsx               project explanation
|   |   |-- DirectorDetails.jsx     director biography and filmography
|   |   |-- Favorites.jsx           saved movie shelf
|   |   |-- Home.jsx                landing page
|   |   |-- MovieDetails.jsx        one movie and its director
|   |   |-- NotFound.jsx            unmatched-route page
|   |   `-- Roulette.jsx            filters, random choice, and lock mode
|   |
|   |-- services/
|   |   `-- tmdb.js                 fetch functions and image URLs
|   |
|   |-- styles/
|   |   |-- animations.css          two small animations and reduced motion
|   |   |-- components.css          reusable component styling
|   |   |-- global.css              variables, reset, typography, and buttons
|   |   `-- pages.css               route layouts and responsive rules
|   |
|   |-- App.jsx                     shared state and route table
|   `-- main.jsx                    React, BrowserRouter, and CSS entry point
|
|-- docs/
|   |-- agent-handoffs/              sequential agent relay documents
|   |-- PRESENTATION_GUIDE.md        student demo and instructor answers
|   |-- PROJECT_STRUCTURE.md         this file
|   `-- REVIEW_FLAGS.md              verified uncertainties and next actions
|
|-- .env.example                     safe environment placeholder
|-- .gitignore                       generated and local-only exclusions
|-- index.html                       Vite HTML entry
|-- netlify.toml                     Netlify build configuration
|-- package.json                     scripts and dependencies
|-- README.md                        setup and project guide
`-- vite.config.js                   React and React Compiler configuration
```

## How data moves

1. `main.jsx` starts React and wraps `App` in `BrowserRouter`.
2. `App.jsx` owns favorites and the locked director because several pages need them.
3. `App.jsx` passes values and regular handler functions to route pages through props.
4. Pages call named functions in `src/services/tmdb.js` when they need API data.
5. Pages store the returned data with `useState` and conditionally render loading, error, empty, or success content.
6. Movie arrays are mapped into the same `MovieCard` component.

## Why state lives where it does

`favorites` and `lockedDirector` live in `App.jsx`. Roulette, Movie Details, Director Details, and Favorites need one or both values, so App is their closest simple common parent.

Filter choices, API responses, loading, and error messages stay inside the page that uses them. This prevents unrelated pages from receiving state they do not need.

## Safe team editing guide

- Change colors and typography in `src/styles/global.css`.
- Change shared card/form/header presentation in `src/styles/components.css`.
- Change route layout and responsive presentation in `src/styles/pages.css`.
- Keep class names synchronized if JSX and CSS are edited together.
- Add a new API request as a small named function in `src/services/tmdb.js`.
- Do not move favorites or Director Lock into Context unless the project becomes much larger.
- Keep the bottom `FILE NOTES` section when editing handwritten `.jsx`, `.js`, or `.css` files.
