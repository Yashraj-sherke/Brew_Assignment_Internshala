"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { useMovieInsight } from "@/hooks/useMovieInsight";
import { useSearchHistory } from "@/hooks/useSearchHistory";
import { MovieCard } from "@/components/movie-card";
import { CastList } from "@/components/cast-list";
import { SentimentSection } from "@/components/sentiment-section";
import { ReviewsList } from "@/components/reviews-list";
import { SkeletonLoader } from "@/components/skeleton-loader";
import { ErrorMessage } from "@/components/error-message";

/**
 * Movie insight results page.
 * Fetches all data client-side to show rich loading states.
 */
export default function MoviePage() {
    const params = useParams<{ id: string }>();
    const imdbId = params.id;
    const { data, loading, error, fetchInsight } = useMovieInsight();
    const { addEntry } = useSearchHistory();

    useEffect(() => {
        if (imdbId) {
            fetchInsight(imdbId).then((result) => {
                if (result?.movie) {
                    addEntry({
                        imdbId: result.movie.imdbID,
                        title: result.movie.title,
                        poster: result.movie.poster,
                    });
                }
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [imdbId]);

    // ── Loading ────────────────────────────────────────────
    if (loading) {
        return <SkeletonLoader />;
    }

    // ── Error ──────────────────────────────────────────────
    if (error) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center px-4 py-16">
                <ErrorMessage title="Movie Not Found" message={error} />
            </div>
        );
    }

    // ── No Data ────────────────────────────────────────────
    if (!data) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center px-4 py-16">
                <ErrorMessage title="No Data" message="No movie data to display." />
            </div>
        );
    }

    const { movie, reviews, sentiment } = data;

    return (
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
            {/* Back link */}
            <div className="mb-6 animate-fade-in">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to search
                </Link>
            </div>

            <div className="space-y-6">
                {/* Movie details */}
                <MovieCard movie={movie} />

                {/* Cast */}
                <CastList actors={movie.actors} />

                {/* AI Sentiment */}
                <SentimentSection sentiment={sentiment} />

                {/* Reviews */}
                <ReviewsList reviews={reviews} />
            </div>
        </div>
    );
}
