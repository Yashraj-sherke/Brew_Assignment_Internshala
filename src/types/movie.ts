// ============================================================
// Movie Domain Types – Single source of truth for the app
// ============================================================

/** Raw response shape from the OMDb API */
export interface OmdbMovieResponse {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: { Source: string; Value: string }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: string;
  DVD?: string;
  BoxOffice?: string;
  Production?: string;
  Website?: string;
  Response: string;
  Error?: string;
}

/** Normalised movie data used throughout the UI */
export interface Movie {
  title: string;
  year: string;
  rated: string;
  released: string;
  runtime: string;
  genre: string;
  director: string;
  writer: string;
  actors: string[];
  plot: string;
  language: string;
  country: string;
  awards: string;
  poster: string;
  ratings: { source: string; value: string }[];
  metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  type: string;
  boxOffice?: string;
}

/** Single audience review */
export interface Review {
  author: string;
  content: string;
  rating: number | null;
  createdAt: string;
}

/** Sentiment classification enum */
export type SentimentLabel = "Positive" | "Mixed" | "Negative";

/** AI-generated sentiment analysis result */
export interface SentimentResult {
  sentiment: SentimentLabel;
  summary: string;
  positivePercent: number;
  mixedPercent: number;
  negativePercent: number;
}

/** Full insight object returned by the /api/movie route */
export interface MovieInsight {
  movie: Movie;
  reviews: Review[];
  sentiment: SentimentResult;
}

/** Trending movie card (lightweight) */
export interface TrendingMovie {
  imdbID: string;
  title: string;
  year: string;
  poster: string;
  genre: string;
  imdbRating: string;
}

/** Search-history entry persisted in localStorage */
export interface SearchHistoryEntry {
  imdbId: string;
  title: string;
  poster: string;
  searchedAt: number; // epoch ms
}

/** Generic API error envelope */
export interface ApiError {
  error: string;
  details?: string;
}
