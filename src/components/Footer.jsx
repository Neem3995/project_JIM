function Footer() {
  return (
    <footer className="site-footer">
      <p>JIM — Journey Into Movies</p>
      <p>Movie data provided by TMDB.</p>
    </footer>
  );
}

export default Footer;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Finishes every page with the project name and required data credit.
PROPS: None.
STATE / HOOKS: None.
EVENTS: None.
API / DATA:
- The text credits TMDB as the movie data provider.
CONNECTED FILES:
- App.jsx places Footer below the page routes.
TEAM EXPLANATION:
- The footer is reusable layout content, so App renders it once instead of every page repeating it.
==================================================
*/
