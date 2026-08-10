import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

function Navbar(props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(function () {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return function () {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(function () {
    setOpen(false);
  }, [location.pathname]);

  function getLinkClass(linkInfo) {
    return linkInfo.isActive ? "navbar__link is-active" : "navbar__link";
  }

  return (
    <>
      <header className={scrolled ? "navbar navbar--scrolled" : "navbar"}>
        <NavLink className="navbar__brand" to="/">
          JIM<span>Journey into movies</span>
        </NavLink>

        <nav className="navbar__links" aria-label="Main navigation">
          {props.lockedDirector && (
            <NavLink className="navbar__lock" to={`/director/${props.lockedDirector.id}`}>
              <small>Locked to</small>
              <strong>{props.lockedDirector.name}</strong>
            </NavLink>
          )}
          <NavLink className={getLinkClass} to="/">Home</NavLink>
          <NavLink className={getLinkClass} to="/roulette">Roulette</NavLink>
          <NavLink className={getLinkClass} to="/favorites">
            Favorites
            {props.favorites.length > 0 && (
              <span className="navbar__count">{props.favorites.length}</span>
            )}
          </NavLink>
          <NavLink className={getLinkClass} to="/about">About</NavLink>
        </nav>

        <button
          type="button"
          className={open ? "navbar__toggle is-open" : "navbar__toggle"}
          aria-label="Menu"
          aria-expanded={open}
          onClick={function () {
            setOpen(!open);
          }}
        >
          <i></i><i></i>
        </button>
      </header>

      {open && (
        <nav className="mobile-menu" aria-label="Mobile navigation">
          <NavLink className="mobile-menu__link" to="/">Home <em>01</em></NavLink>
          <NavLink className="mobile-menu__link" to="/roulette">Roulette <em>02</em></NavLink>
          <NavLink className="mobile-menu__link" to="/favorites">Favorites <em>03</em></NavLink>
          <NavLink className="mobile-menu__link" to="/about">About <em>04</em></NavLink>
        </nav>
      )}
    </>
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
