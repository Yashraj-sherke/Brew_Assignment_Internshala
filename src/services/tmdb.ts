// ============================================================
// TMDB API Service – find TMDB ID & fetch audience reviews
// ============================================================

import type { Review } from "@/types/movie";

const TMDB_BASE = "https://api.themoviedb.org/3";

/**
 * Find the TMDB movie ID from an IMDb ID.
 */
export async function fetchTmdbIdFromImdb(imdbId: string): Promise<number | null> {
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) return null;

    const url = `${TMDB_BASE}/find/${encodeURIComponent(imdbId)}?api_key=${apiKey}&external_source=imdb_id`;

    const res = await fetch(url, { next: { revalidate: 86400 } });
    if (!res.ok) return null;

    const data = await res.json();
    const results = data.movie_results ?? [];
    return results.length > 0 ? results[0].id : null;
}

/**
 * Fetch up to 20 audience reviews for a TMDB movie ID.
 */
export async function fetchReviews(tmdbId: number): Promise<Review[]> {
    const apiKey = process.env.TMDB_API_KEY;
    if (!apiKey) return [];

    const url = `${TMDB_BASE}/movie/${tmdbId}/reviews?api_key=${apiKey}&language=en-US&page=1`;

    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return [];

    const data = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const reviews: Review[] = (data.results ?? []).slice(0, 20).map((r: any) => ({
        author: r.author ?? "Anonymous",
        content: r.content ?? "",
        rating: r.author_details?.rating ?? null,
        createdAt: r.created_at ?? new Date().toISOString(),
    }));

    return reviews;
}
