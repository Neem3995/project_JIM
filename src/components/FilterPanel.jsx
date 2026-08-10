function FilterPanel(props) {
  function handleChange(event) {
    props.onFilterChange(event.target.name, event.target.value);
  }

  return (
    <form className="filterPanel" onSubmit={props.onSubmit}>
      <div className="filterHeading">
        <p className="eyebrow">Set the mood</p>
        <h2>Give JIM a few clues</h2>
      </div>

      <div className="filterGrid">
        <label>
          Genre
          <select name="genre" value={props.filters.genre} onChange={handleChange}>
            <option value="">Any genre</option>
            {props.genres.map(function (genre) {
              return (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              );
            })}
          </select>
        </label>

        <label>
          Decade
          <select name="decade" value={props.filters.decade} onChange={handleChange}>
            <option value="">Any decade</option>
            <option value="2020">2020s</option>
            <option value="2010">2010s</option>
            <option value="2000">2000s</option>
            <option value="1990">1990s</option>
            <option value="1980">1980s</option>
            <option value="1970">1970s</option>
            <option value="1960">1960s</option>
            <option value="1950">1950s</option>
          </select>
        </label>

        <label>
          Minimum rating
          <select
            name="minimumRating"
            value={props.filters.minimumRating}
            onChange={handleChange}
          >
            <option value="">Any rating</option>
            <option value="6">6 and up</option>
            <option value="7">7 and up</option>
            <option value="8">8 and up</option>
          </select>
        </label>

        <label>
          Runtime
          <select name="runtime" value={props.filters.runtime} onChange={handleChange}>
            <option value="">Any runtime</option>
            <option value="short">Up to 100 minutes</option>
            <option value="medium">101–150 minutes</option>
            <option value="long">151+ minutes</option>
          </select>
        </label>
      </div>

      <button className="primaryButton spinButton" disabled={props.loading} type="submit">
        {props.loading ? "Choosing..." : "Spin JIM"}
      </button>
    </form>
  );
}

export default FilterPanel;

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Collects the simple genre, decade, rating, and runtime roulette choices.
PROPS:
- filters supplies values, genres supplies options, and parent handlers receive changes and form submits.
STATE / HOOKS: None. Roulette owns the filter state.
EVENTS:
- onChange sends a field name and value; onSubmit starts the roulette.
API / DATA:
- Genre choices come from TMDB through Roulette.jsx.
CONNECTED FILES:
- Roulette.jsx renders this form and owns all of its state.
TEAM EXPLANATION:
- This is a controlled form because every select value comes from React state. A single change function uses each select's name to update the correct filter.
==================================================
*/
