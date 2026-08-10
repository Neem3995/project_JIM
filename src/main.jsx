import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/pages.css";
import "./styles/animations.css";
import "./styles/responsive.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Connects React to the HTML page and starts the router.
PROPS: None.
STATE / HOOKS: None.
EVENTS: None.
API / DATA: None.
CONNECTED FILES:
- Loads App.jsx and every main stylesheet.
TEAM EXPLANATION:
- This is the entry point for JIM. BrowserRouter lets the routes change without reloading the whole web page.
==================================================
*/
