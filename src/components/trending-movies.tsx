"use client";

import { useState, useEffect } from "react";
import { Star, TrendingUp, Loader2 } from "lucide-react";
import Link from "next/link";
import type { TrendingMovie } from "@/types/movie";
import { cn } from "@/lib/utils";

export function TrendingMovies() {
    const [movies, setMovies] = useState<TrendingMovie[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/trending")
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) setMovies(data);
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <h2 className="text-2xl font-bold">Trending Movies</h2>
                </div>
                <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            </section>
        );
    }

    if (movies.length === 0) return null;

    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="animate-fade-in">
                <div className="mb-8 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <h2 className="text-2xl font-bold">Trending Movies</h2>
                    <span className="ml-2 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                        Popular
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-6">
                    {movies.map((movie, i) => (
                        <div
                            key={movie.imdbID}
                            className={cn(
                                "animate-slide-up",
                            )}
                            style={{ animationDelay: `${i * 50}ms`, animationFillMode: "both" }}
                        >
                            <Link
                                href={`/movie/${movie.imdbID}`}
                                className="group block overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                            >
                                {/* Poster */}
                                <div className="relative aspect-[2/3] overflow-hidden">
                                    {movie.poster ? (
                                        <img
                                            src={movie.poster}
                                            alt={movie.title}
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center bg-muted">
                                            <span className="text-muted-foreground">No Poster</span>
                                        </div>
                                    )}
                                    {/* Rating badge */}
                                    <div className="absolute right-2 top-2 flex items-center gap-1 rounded-lg bg-black/70 px-2 py-1 backdrop-blur-sm">
                                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                        <span className="text-xs font-bold text-white">
                                            {movie.imdbRating}
                                        </span>
                                    </div>
                                </div>

                                {/* Info */}
                                <div className="p-3">
                                    <h3 className="line-clamp-1 text-sm font-semibold group-hover:text-primary transition-colors">
                                        {movie.title}
                                    </h3>
                                    <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                                        <span>{movie.year}</span>
                                        <span className="line-clamp-1 max-w-[60%] text-right">
                                            {movie.genre.split(",")[0]}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
