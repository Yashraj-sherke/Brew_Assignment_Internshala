/**
 * Tests for the /api/movie route handler.
 * Validates input validation and service orchestration.
 */
import { GET } from "@/app/api/movie/route";
import { NextRequest } from "next/server";

// ── Mocks ────────────────────────────────────────────────
jest.mock("@/services/omdb", () => ({
    fetchMovieByImdbId: jest.fn(),
}));
jest.mock("@/services/tmdb", () => ({
    fetchTmdbIdFromImdb: jest.fn(),
    fetchReviews: jest.fn(),
}));
jest.mock("@/services/sentiment", () => ({
    analyzeSentiment: jest.fn(),
}));

import { fetchMovieByImdbId } from "@/services/omdb";
import { fetchTmdbIdFromImdb, fetchReviews } from "@/services/tmdb";
import { analyzeSentiment } from "@/services/sentiment";

const mockedFetchMovie = fetchMovieByImdbId as jest.MockedFunction<typeof fetchMovieByImdbId>;
const mockedFetchTmdb = fetchTmdbIdFromImdb as jest.MockedFunction<typeof fetchTmdbIdFromImdb>;
const mockedFetchReviews = fetchReviews as jest.MockedFunction<typeof fetchReviews>;
const mockedAnalyze = analyzeSentiment as jest.MockedFunction<typeof analyzeSentiment>;

function makeRequest(url: string): NextRequest {
    return new NextRequest(new URL(url, "http://localhost:3000"));
}

describe("GET /api/movie", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("returns 400 for missing imdbId", async () => {
        const res = await GET(makeRequest("/api/movie"));
        expect(res.status).toBe(400);
        const body = await res.json();
        expect(body.error).toContain("Invalid IMDb ID");
    });

    it("returns 400 for invalid imdbId format", async () => {
        const res = await GET(makeRequest("/api/movie?imdbId=notvalid"));
        expect(res.status).toBe(400);
    });

    it("returns 500 when movie service throws", async () => {
        mockedFetchMovie.mockRejectedValueOnce(new Error("Movie not found"));
        const res = await GET(makeRequest("/api/movie?imdbId=tt0000000"));
        expect(res.status).toBe(500);
        const body = await res.json();
        expect(body.error).toBe("Movie not found");
    });

    it("returns 200 with full movie insight", async () => {
        const movie = {
            title: "The Matrix",
            year: "1999",
            rated: "R",
            released: "31 Mar 1999",
            runtime: "136 min",
            genre: "Action, Sci-Fi",
            director: "Lana Wachowski",
            writer: "Lana Wachowski",
            actors: ["Keanu Reeves"],
            plot: "A computer hacker learns...",
            language: "English",
            country: "USA",
            awards: "Won 4 Oscars",
            poster: "https://example.com/poster.jpg",
            ratings: [],
            metascore: "73",
            imdbRating: "8.7",
            imdbVotes: "1,800,000",
            imdbID: "tt0133093",
            type: "movie",
        };
        const sentiment = {
            sentiment: "Positive" as const,
            summary: "Great movie",
            positivePercent: 80,
            mixedPercent: 15,
            negativePercent: 5,
        };

        mockedFetchMovie.mockResolvedValueOnce(movie);
        mockedFetchTmdb.mockResolvedValueOnce(603);
        mockedFetchReviews.mockResolvedValueOnce([]);
        mockedAnalyze.mockResolvedValueOnce(sentiment);

        const res = await GET(makeRequest("/api/movie?imdbId=tt0133093"));
        expect(res.status).toBe(200);
        const body = await res.json();
        expect(body.movie.title).toBe("The Matrix");
        expect(body.sentiment.sentiment).toBe("Positive");
    });
});
