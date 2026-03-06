// ============================================================
// App-wide constants
// ============================================================

/** Curated list of iconic IMDb IDs shown as trending suggestions */
export const TRENDING_MOVIE_IDS: string[] = [
    "tt0111161", // The Shawshank Redemption
    "tt0068646", // The Godfather
    "tt0468569", // The Dark Knight
    "tt0133093", // The Matrix
    "tt0109830", // Forrest Gump
    "tt1375666", // Inception
    "tt0167260", // LOTR: Return of the King
    "tt0137523", // Fight Club
    "tt0120737", // LOTR: Fellowship of the Ring
    "tt0816692", // Interstellar
    "tt6751668", // Parasite
    "tt1853728", // Django Unchained
];

/** Number of reviews to send to the AI model */
export const MAX_REVIEWS_FOR_AI = 20;

/** Search history – max entries stored in localStorage */
export const MAX_SEARCH_HISTORY = 10;

/** LocalStorage key for search history */
export const SEARCH_HISTORY_KEY = "movie-insight-search-history";

/** OMDb poster placeholder when none exists */
export const POSTER_PLACEHOLDER = "/poster-placeholder.svg";
