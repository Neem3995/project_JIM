function FilterPanel(props) {
  function handleChange(event) {
    props.onFilterChange(event.target.name, event.target.value);
  }

  return (
    <form className="filter-form" onSubmit={props.onSubmit}>
      <div className="filter-panel">
        <label className="filter-panel__group">
          <span className="filter-panel__label">Genre</span>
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

        <label className="filter-panel__group">
          <span className="filter-panel__label">Decade</span>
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

        <label className="filter-panel__group">
          <span className="filter-panel__label">Minimum rating</span>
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

        <label className="filter-panel__group">
          <span className="filter-panel__label">Runtime</span>
          <select name="runtime" value={props.filters.runtime} onChange={handleChange}>
            <option value="">Any runtime</option>
            <option value="short">Up to 100 minutes</option>
            <option value="medium">101–150 minutes</option>
            <option value="long">151+ minutes</option>
          </select>
        </label>
      </div>

      <div className="roulette-spin">
        <p className="roulette-spin__count">Genre · Decade · Rating · Runtime</p>
        <button className="spin-button" disabled={props.loading} type="submit">
          {props.loading ? "Rolling…" : "Spin JIM"}
        </button>
      </div>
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
