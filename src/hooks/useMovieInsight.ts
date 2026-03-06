"use client";

// ============================================================
// useMovieInsight – fetch movie insight from our API route
// ============================================================

import { useState, useCallback } from "react";
import type { MovieInsight } from "@/types/movie";

interface UseMovieInsightReturn {
    data: MovieInsight | null;
    loading: boolean;
    error: string | null;
    fetchInsight: (imdbId: string) => Promise<MovieInsight | null>;
    reset: () => void;
}

export function useMovieInsight(): UseMovieInsightReturn {
    const [data, setData] = useState<MovieInsight | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchInsight = useCallback(async (imdbId: string) => {
        setLoading(true);
        setError(null);
        setData(null);

        try {
            const res = await fetch(`/api/movie?imdbId=${encodeURIComponent(imdbId)}`);
            const json = await res.json();

            if (!res.ok) {
                throw new Error(json.error ?? "Failed to fetch movie data");
            }

            setData(json as MovieInsight);
            return json as MovieInsight;
        } catch (err) {
            const message =
                err instanceof Error ? err.message : "Something went wrong";
            setError(message);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const reset = useCallback(() => {
        setData(null);
        setError(null);
        setLoading(false);
    }, []);

    return { data, loading, error, fetchInsight, reset };
}
