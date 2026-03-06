// ============================================================
// OMDb API Service – fetch movie metadata by IMDb ID
// ============================================================

import type { Movie, OmdbMovieResponse } from "@/types/movie";

const OMDB_BASE = "https://www.omdbapi.com";

/**
 * Fetch detailed movie data from the OMDb API.
 * Throws on invalid / missing movies.
 */
export async function fetchMovieByImdbId(imdbId: string): Promise<Movie> {
    const apiKey = process.env.OMDB_API_KEY;
    if (!apiKey) {
        throw new Error("OMDB_API_KEY is not configured");
    }

    const url = `${OMDB_BASE}/?apikey=${apiKey}&i=${encodeURIComponent(imdbId)}&plot=full`;

    const res = await fetch(url, { next: { revalidate: 3600 } }); // cache 1 h
    if (!res.ok) {
        throw new Error(`OMDb request failed: ${res.status}`);
    }

    const data: OmdbMovieResponse = await res.json();

    if (data.Response === "False") {
        throw new Error(data.Error ?? "Movie not found");
    }

    return normalise(data);
}

/** Map the OMDb response to our normalised Movie type */
function normalise(raw: OmdbMovieResponse): Movie {
    return {
        title: raw.Title,
        year: raw.Year,
        rated: raw.Rated,
        released: raw.Released,
        runtime: raw.Runtime,
        genre: raw.Genre,
        director: raw.Director,
        writer: raw.Writer,
        actors: raw.Actors.split(",").map((a) => a.trim()),
        plot: raw.Plot,
        language: raw.Language,
        country: raw.Country,
        awards: raw.Awards,
        poster: raw.Poster !== "N/A" ? raw.Poster : "",
        ratings: raw.Ratings.map((r) => ({ source: r.Source, value: r.Value })),
        metascore: raw.Metascore,
        imdbRating: raw.imdbRating,
        imdbVotes: raw.imdbVotes,
        imdbID: raw.imdbID,
        type: raw.Type,
        boxOffice: raw.BoxOffice,
    };
}
