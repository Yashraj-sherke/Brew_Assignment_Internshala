"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, Sparkles, X, Clock, ArrowRight } from "lucide-react";
import { cn, isValidImdbId } from "@/lib/utils";
import { useSearchHistory } from "@/hooks/useSearchHistory";

const EXAMPLE_IDS = [
    { id: "tt0468569", label: "tt0468569" },
    { id: "tt1375666", label: "tt1375666" },
    { id: "tt0137523", label: "tt0137523" },
];

export function HeroSearch() {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [error, setError] = useState("");
    const [mounted, setMounted] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const { history, clearHistory } = useSearchHistory();

    const showHistory = isFocused && history.length > 0 && query === "";

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (inputRef.current && !inputRef.current.parentElement?.parentElement?.contains(e.target as Node)) {
                setIsFocused(false);
            }
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const id = query.trim().toLowerCase();
        if (!id) {
            setError("Please enter an IMDb ID");
            return;
        }
        if (!isValidImdbId(id)) {
            setError("Invalid format. Use IMDb ID like tt0133093");
            return;
        }
        setError("");
        router.push(`/movie/${id}`);
    }

    function handleHistoryClick(imdbId: string) {
        setQuery(imdbId);
        setIsFocused(false);
        router.push(`/movie/${imdbId}`);
    }

    function handleExampleClick(id: string) {
        router.push(`/movie/${id}`);
    }

    return (
        <section className="relative overflow-hidden hero-gradient">
            {/* Decorative grid lines */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        "linear-gradient(hsl(262 83% 58%) 1px, transparent 1px), linear-gradient(90deg, hsl(262 83% 58%) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="relative mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 sm:pb-32 sm:pt-36 lg:px-8">
                {/* AI Badge */}
                <div
                    className={cn(
                        "mb-8 flex justify-center transition-all duration-700",
                        mounted ? "opacity-100 translate-y-0" : "opacity-100"
                    )}
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                        <Sparkles className="h-3.5 w-3.5" />
                        AI-Powered Movie Analysis
                    </span>
                </div>

                {/* Heading */}
                <h1
                    className={cn(
                        "text-center text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl transition-all duration-700 delay-100",
                        mounted ? "opacity-100 translate-y-0" : "opacity-100"
                    )}
                >
                    <span className="bg-gradient-to-r from-primary via-purple-400 to-primary bg-clip-text text-transparent">
                        Discover Movie Insights
                    </span>
                    <br />
                    <span className="text-foreground">with Advanced AI</span>
                </h1>

                <p
                    className={cn(
                        "mx-auto mt-6 max-w-xl text-center text-base text-muted-foreground sm:text-lg transition-all duration-700 delay-200",
                        mounted ? "opacity-100 translate-y-0" : "opacity-100"
                    )}
                >
                    Enter any IMDb Movie ID to get detailed movie data, audience reviews,
                    and AI-powered sentiment analysis instantly.
                </p>

                {/* Search form */}
                <form
                    onSubmit={handleSubmit}
                    className={cn(
                        "relative mx-auto mt-10 max-w-lg transition-all duration-700 delay-300",
                        mounted ? "opacity-100 translate-y-0" : "opacity-100"
                    )}
                >
                    <div
                        className={cn(
                            "relative flex items-center rounded-full border backdrop-blur-sm transition-all duration-300",
                            "bg-background/80 shadow-sm dark:bg-secondary/50 dark:shadow-none",
                            isFocused
                                ? "border-primary shadow-lg shadow-primary/15 ring-2 ring-primary/20"
                                : "border-border hover:border-primary/30 hover:shadow-md"
                        )}
                    >
                        <Search className="ml-5 h-5 w-5 shrink-0 text-muted-foreground" />
                        <input
                            ref={inputRef}
                            id="imdb-search-input"
                            type="text"
                            placeholder="Enter IMDb ID (e.g., tt0111161)"
                            value={query}
                            onChange={(e) => {
                                setQuery(e.target.value);
                                if (error) setError("");
                            }}
                            onFocus={() => setIsFocused(true)}
                            className="h-13 w-full bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-muted-foreground/50 sm:text-base"
                            autoComplete="off"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => {
                                    setQuery("");
                                    setError("");
                                    inputRef.current?.focus();
                                }}
                                className="mr-2 rounded-full p-1 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        )}
                        <button
                            id="search-button"
                            type="submit"
                            className={cn(
                                "mr-1.5 flex h-9 items-center gap-1.5 rounded-full px-5 text-sm font-semibold transition-all duration-300",
                                "bg-primary text-primary-foreground",
                                "hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30",
                                "active:scale-95"
                            )}
                        >
                            Analyze
                            <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="mt-3 text-center text-sm text-destructive animate-fade-in">
                            {error}
                        </p>
                    )}

                    {/* Search history dropdown */}
                    {showHistory && (
                        <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-hidden rounded-xl border border-border/50 bg-card p-2 shadow-2xl animate-fade-in">
                            <div className="mb-1 flex items-center justify-between px-2">
                                <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                                    <Clock className="h-3 w-3" /> Recent Searches
                                </span>
                                <button
                                    type="button"
                                    onClick={clearHistory}
                                    className="text-xs text-muted-foreground hover:text-destructive transition-colors"
                                >
                                    Clear
                                </button>
                            </div>
                            {history.map((entry) => (
                                <button
                                    key={entry.imdbId}
                                    type="button"
                                    onClick={() => handleHistoryClick(entry.imdbId)}
                                    className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm hover:bg-secondary transition-colors"
                                >
                                    {entry.poster ? (
                                        <img src={entry.poster} alt="" className="h-8 w-6 rounded object-cover" />
                                    ) : (
                                        <div className="h-8 w-6 rounded bg-muted" />
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate font-medium">{entry.title}</p>
                                        <p className="text-xs text-muted-foreground">{entry.imdbId}</p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </form>

                {/* Example chips */}
                <div
                    className={cn(
                        "mt-6 flex flex-wrap items-center justify-center gap-2 transition-all duration-700 delay-500",
                        mounted ? "opacity-100" : "opacity-100"
                    )}
                >
                    <span className="text-xs text-muted-foreground mr-1">TRY:</span>
                    {EXAMPLE_IDS.map((ex) => (
                        <button
                            key={ex.id}
                            type="button"
                            onClick={() => handleExampleClick(ex.id)}
                            className="rounded-full border border-border/50 bg-secondary/50 px-3.5 py-1 text-xs font-medium text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
                        >
                            {ex.label}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
