const API_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p";

function getToken() {
  const token = import.meta.env.VITE_TMDB_API_TOKEN;

  if (!token) {
    throw new Error(
      "TMDB token is missing. Add VITE_TMDB_API_TOKEN to a .env.local file.",
    );
  }

  return token.replace(/^Bearer\s+/i, "").trim();
}

async function requestTmdb(path, parameters = {}) {
  const search = new URLSearchParams(parameters);
  const url = `${API_URL}${path}?${search.toString()}`;
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}.`);
  }

  return response.json();
}

export function getImageUrl(imagePath, size = "w500") {
  if (!imagePath) {
    return "";
  }

  return `${IMAGE_URL}/${size}${imagePath}`;
}

export async function getGenres() {
  const data = await requestTmdb("/genre/movie/list", {
    language: "en-US",
  });

  return data.genres;
}

export async function discoverMovies(filters = {}) {
  const parameters = {
    language: "en-US",
    sort_by: "popularity.desc",
    include_adult: "false",
    include_video: "false",
    "vote_count.gte": "100",
  };

  if (filters.genre) {
    parameters.with_genres = filters.genre;
  }

  if (filters.decade) {
    const endingYear = Number(filters.decade) + 9;
    parameters["primary_release_date.gte"] = `${filters.decade}-01-01`;
    parameters["primary_release_date.lte"] = `${endingYear}-12-31`;
  }

  if (filters.minimumRating) {
    parameters["vote_average.gte"] = filters.minimumRating;
  }

  if (filters.runtime === "short") {
    parameters["with_runtime.lte"] = "100";
  }

  if (filters.runtime === "medium") {
    parameters["with_runtime.gte"] = "101";
    parameters["with_runtime.lte"] = "150";
  }

  if (filters.runtime === "long") {
    parameters["with_runtime.gte"] = "151";
  }

  const data = await requestTmdb("/discover/movie", parameters);
  return data.results;
}

export async function getMovieDetails(movieId) {
  return requestTmdb(`/movie/${movieId}`, {
    language: "en-US",
  });
}

export async function getMovieCredits(movieId) {
  return requestTmdb(`/movie/${movieId}/credits`, {
    language: "en-US",
  });
}

export function findDirector(credits) {
  if (!credits || !credits.crew) {
    return null;
  }

  return credits.crew.find(function (person) {
    return person.job === "Director";
  });
}

export async function getDirectorDetails(directorId) {
  return requestTmdb(`/person/${directorId}`, {
    language: "en-US",
  });
}

export async function getDirectorMovies(directorId) {
  const data = await requestTmdb(`/person/${directorId}/movie_credits`, {
    language: "en-US",
  });
  const directedMovies = data.crew.filter(function (movie) {
    return movie.job === "Director";
  });

  // one movie can appear more than once in credits, so this keeps one card per id
  return directedMovies.filter(function (movie, index, movies) {
    return (
      movies.findIndex(function (otherMovie) {
        return otherMovie.id === movie.id;
      }) === index
    );
  });
}

// NEW FUNCTION: Fetch popular movies by page
export async function getPopularMovies(page = 1) {
  const data = await requestTmdb("/movie/popular", {
    language: "en-US",
    page: page.toString(),
  });
  return data.results;
}

/*
==================================================
FILE NOTES
==================================================
PURPOSE:
- Keeps every TMDB fetch request and image URL in one easy-to-find service file.
PROPS: None.
STATE / HOOKS: None.
EVENTS: None.
API / DATA:
- Reads the TMDB read-access token from VITE_TMDB_API_TOKEN and returns movie, credit, genre, and director data.
CONNECTED FILES:
- Roulette.jsx, MovieDetails.jsx, DirectorDetails.jsx, and MovieCard.jsx use these functions.
TEAM EXPLANATION:
- Each named function builds one TMDB request and returns the JSON data a page needs. Keeping fetch here prevents the same request setup from being copied into every component.
==================================================
*/
