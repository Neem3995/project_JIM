import { NavLink } from "react-router-dom";

function Navbar() {
  function getLinkClass(linkInfo) {
    if (linkInfo.isActive) {
      return "navLink activeNavLink";
    }

    return "navLink";
  }

  return (
    <header className="siteHeader">
      <nav className="navbar" aria-label="Main navigation">
        <NavLink className="brand" to="/">
          <span className="brandName">JIM</span>
          <span className="brandMeaning">Journey Into Movies</span>
        </NavLink>

        <div className="navLinks">
          <NavLink className={getLinkClass} to="/">
            Home
          </NavLink>
          <NavLink className={getLinkClass} to="/roulette">
            Roulette
          </NavLink>
          <NavLink className={getLinkClass} to="/favorites">
            Favorites
          </NavLink>
          <NavLink className={getLinkClass} to="/about">
            About
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Shows the JIM name and links to every main page.
PROPS: None.
STATE / HOOKS: None.
EVENTS:
- NavLink handles route changes and marks the current page as active.
API / DATA: None.
CONNECTED FILES:
- App.jsx places Navbar above the page routes.
TEAM EXPLANATION:
- NavLink changes the browser route without a full refresh. Its isActive value lets CSS highlight the page the user is viewing.
==================================================
*/
