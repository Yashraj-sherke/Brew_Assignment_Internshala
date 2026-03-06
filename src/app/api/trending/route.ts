// ============================================================
// GET /api/trending – Return metadata for curated trending movies
// ============================================================

import { NextResponse } from "next/server";
import { fetchMovieByImdbId } from "@/services/omdb";
import { TRENDING_MOVIE_IDS } from "@/lib/constants";
import type { TrendingMovie, ApiError } from "@/types/movie";

export async function GET() {
    try {
        // Fetch a subset in parallel (limit to 8 to avoid rate-limiting)
        const ids = TRENDING_MOVIE_IDS.slice(0, 8);

        const results = await Promise.allSettled(
            ids.map((id) => fetchMovieByImdbId(id))
        );

        const movies: TrendingMovie[] = results
            .filter((r) => r.status === "fulfilled")
            .map((r) => {
                const m = (r as PromiseFulfilledResult<Awaited<ReturnType<typeof fetchMovieByImdbId>>>).value;
                return {
                    imdbID: m.imdbID,
                    title: m.title,
                    year: m.year,
                    poster: m.poster,
                    genre: m.genre,
                    imdbRating: m.imdbRating,
                };
            });

        return NextResponse.json(movies, {
            headers: { "Cache-Control": "s-maxage=3600, stale-while-revalidate=1800" },
        });
    } catch (err) {
        console.error("Trending API error:", err);
        return NextResponse.json<ApiError>(
            { error: "Failed to fetch trending movies" },
            { status: 500 }
        );
    }
}
