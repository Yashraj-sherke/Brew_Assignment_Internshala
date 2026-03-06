// ============================================================
// GET /api/movie?imdbId=tt0133093
// Orchestrates OMDb + TMDB + Gemini to return a MovieInsight
// Falls back to DEMO DATA when API keys are missing
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { fetchMovieByImdbId } from "@/services/omdb";
import { fetchTmdbIdFromImdb, fetchReviews } from "@/services/tmdb";
import { analyzeSentiment } from "@/services/sentiment";
import { isValidImdbId } from "@/lib/utils";
import type { MovieInsight, ApiError, Review, Movie, SentimentResult } from "@/types/movie";

// ── Demo / mock data for when API keys are not configured ────

const DEMO_MOVIES: Record<string, Movie> = {
    tt0133093: {
        title: "The Matrix",
        year: "1999",
        rated: "R",
        released: "31 Mar 1999",
        runtime: "136 min",
        genre: "Action, Sci-Fi",
        director: "Lana Wachowski, Lilly Wachowski",
        writer: "Lilly Wachowski, Lana Wachowski",
        actors: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"],
        plot: "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence. Thomas A. Anderson is a man living two lives. By day he is an average computer programmer and by night a hacker known as Neo. Neo has always questioned his reality, but the truth is far beyond his imagination.",
        language: "English",
        country: "United States, Australia",
        awards: "Won 4 Oscars. 42 wins & 52 nominations total",
        poster: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZDYxZjlhYjVjXkEyXkFqcGc@._V1_SX300.jpg",
        ratings: [{ source: "Internet Movie Database", value: "8.7/10" }, { source: "Rotten Tomatoes", value: "83%" }, { source: "Metacritic", value: "73/100" }],
        metascore: "73",
        imdbRating: "8.7",
        imdbVotes: "2,100,000",
        imdbID: "tt0133093",
        type: "movie",
        boxOffice: "$172,076,928",
    },
    tt1375666: {
        title: "Inception",
        year: "2010",
        rated: "PG-13",
        released: "16 Jul 2010",
        runtime: "148 min",
        genre: "Action, Adventure, Sci-Fi",
        director: "Christopher Nolan",
        writer: "Christopher Nolan",
        actors: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
        plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O., but his tragic past may doom the project and his team to disaster. Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction.",
        language: "English, Japanese, French",
        country: "United States, United Kingdom",
        awards: "Won 4 Oscars. 159 wins & 220 nominations total",
        poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
        ratings: [{ source: "Internet Movie Database", value: "8.8/10" }, { source: "Rotten Tomatoes", value: "87%" }, { source: "Metacritic", value: "74/100" }],
        metascore: "74",
        imdbRating: "8.8",
        imdbVotes: "2,500,000",
        imdbID: "tt1375666",
        type: "movie",
        boxOffice: "$292,576,195",
    },
    tt0468569: {
        title: "The Dark Knight",
        year: "2008",
        rated: "PG-13",
        released: "18 Jul 2008",
        runtime: "152 min",
        genre: "Action, Crime, Drama",
        director: "Christopher Nolan",
        writer: "Jonathan Nolan, Christopher Nolan, David S. Goyer",
        actors: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"],
        plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice. With the help of Lieutenant Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations.",
        language: "English, Mandarin",
        country: "United States, United Kingdom",
        awards: "Won 2 Oscars. 162 wins & 164 nominations total",
        poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
        ratings: [{ source: "Internet Movie Database", value: "9.0/10" }, { source: "Rotten Tomatoes", value: "94%" }, { source: "Metacritic", value: "84/100" }],
        metascore: "84",
        imdbRating: "9.0",
        imdbVotes: "2,800,000",
        imdbID: "tt0468569",
        type: "movie",
        boxOffice: "$533,345,358",
    },
    tt0111161: {
        title: "The Shawshank Redemption",
        year: "1994",
        rated: "R",
        released: "14 Oct 1994",
        runtime: "142 min",
        genre: "Drama",
        director: "Frank Darabont",
        writer: "Stephen King, Frank Darabont",
        actors: ["Tim Robbins", "Morgan Freeman", "Bob Gunton", "William Sadler"],
        plot: "Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion. Andy Dufresne, a banker who is sentenced to two consecutive life terms in Shawshank State Penitentiary for the murders of his wife and her lover.",
        language: "English",
        country: "United States",
        awards: "Nominated for 7 Oscars. 21 wins & 42 nominations total",
        poster: "https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_SX300.jpg",
        ratings: [{ source: "Internet Movie Database", value: "9.3/10" }, { source: "Rotten Tomatoes", value: "91%" }, { source: "Metacritic", value: "82/100" }],
        metascore: "82",
        imdbRating: "9.3",
        imdbVotes: "2,900,000",
        imdbID: "tt0111161",
        type: "movie",
        boxOffice: "$28,767,189",
    },
    tt0137523: {
        title: "Fight Club",
        year: "1999",
        rated: "R",
        released: "15 Oct 1999",
        runtime: "139 min",
        genre: "Drama",
        director: "David Fincher",
        writer: "Chuck Palahniuk, Jim Uhls",
        actors: ["Brad Pitt", "Edward Norton", "Meat Loaf", "Zach Grenier"],
        plot: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more. A nameless first person narrator attends support groups in attempt to subdue his emotional state and relieve his insomniac state.",
        language: "English",
        country: "United States, Germany",
        awards: "Nominated for 1 Oscar. 11 wins & 38 nominations total",
        poster: "https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_SX300.jpg",
        ratings: [{ source: "Internet Movie Database", value: "8.8/10" }, { source: "Rotten Tomatoes", value: "79%" }, { source: "Metacritic", value: "66/100" }],
        metascore: "66",
        imdbRating: "8.8",
        imdbVotes: "2,300,000",
        imdbID: "tt0137523",
        type: "movie",
        boxOffice: "$37,030,102",
    },
};

const DEMO_REVIEWS: Review[] = [
    { author: "CinematicSoul", rating: 9, content: "An absolute masterpiece that redefined the genre. The storytelling is immaculate, the acting is phenomenal, and the cinematography takes your breath away. This is the kind of film that stays with you long after the credits roll.", createdAt: "2024-12-15" },
    { author: "MovieBuff42", rating: 8, content: "Brilliant film with a gripping narrative. Some pacing issues in the second act, but overall a fantastic cinematic experience. The performances are stellar and the direction is top-notch.", createdAt: "2024-11-20" },
    { author: "FilmCritic101", rating: 10, content: "One of the greatest films ever made. Period. Every frame is a work of art, every line of dialogue is meaningful, and the themes explored are timeless and deeply resonant.", createdAt: "2024-10-08" },
    { author: "PopcornLover", rating: 7, content: "Really enjoyed this one! Great entertainment with substance. The action sequences are thrilling and the story keeps you hooked. Would definitely watch again.", createdAt: "2024-09-25" },
    { author: "DeepDiveReviews", rating: 9, content: "A film that rewards multiple viewings. Each time you watch it, you notice something new — a subtle detail, a hidden metaphor, a brilliant piece of foreshadowing. Cinema at its finest.", createdAt: "2024-08-12" },
];

const DEMO_SENTIMENT: SentimentResult = {
    sentiment: "Positive",
    summary: "Audiences overwhelmingly praise this film for its exceptional storytelling, stunning visuals, and powerful performances. Movie-goers frequently highlight the film's ability to transcend its genre, offering both thrilling entertainment and deep thematic substance. Minor criticism focuses on pacing in certain sections, but the consensus is strongly favorable.",
    positivePercent: 78,
    mixedPercent: 14,
    negativePercent: 8,
};

function getDemoMovie(imdbId: string): Movie {
    return (
        DEMO_MOVIES[imdbId] ?? {
            ...DEMO_MOVIES["tt0133093"],
            title: `Demo Movie (${imdbId})`,
            imdbID: imdbId,
        }
    );
}

// ──────────────────────────────────────────────────────────────

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const imdbId = searchParams.get("imdbId")?.trim() ?? "";

    // ── Validate ────────────────────────────────────────────
    if (!imdbId || !isValidImdbId(imdbId)) {
        return NextResponse.json<ApiError>(
            { error: "Invalid IMDb ID. Please use the format tt1234567." },
            { status: 400 }
        );
    }

    const hasOmdbKey = !!process.env.OMDB_API_KEY;

    // ── DEMO MODE – no API keys ─────────────────────────────
    if (!hasOmdbKey) {
        console.log(`[DEMO MODE] Returning mock data for ${imdbId}`);
        const insight: MovieInsight = {
            movie: getDemoMovie(imdbId),
            reviews: DEMO_REVIEWS,
            sentiment: DEMO_SENTIMENT,
        };
        return NextResponse.json(insight);
    }

    // ── LIVE MODE – real API calls ──────────────────────────
    try {
        const movie = await fetchMovieByImdbId(imdbId);

        let reviews: Review[] = [];
        try {
            const tmdbId = await fetchTmdbIdFromImdb(imdbId);
            if (tmdbId) {
                reviews = await fetchReviews(tmdbId);
            }
        } catch (e) {
            console.warn("Could not fetch TMDB reviews:", e);
        }

        const sentiment = await analyzeSentiment(reviews);

        const insight: MovieInsight = { movie, reviews, sentiment };
        return NextResponse.json(insight);
    } catch (err) {
        const message =
            err instanceof Error ? err.message : "Something went wrong";
        console.error("Movie API error:", message);
        return NextResponse.json<ApiError>(
            { error: message },
            { status: 500 }
        );
    }
}
