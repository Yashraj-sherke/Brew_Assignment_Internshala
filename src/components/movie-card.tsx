"use client";

import { Star, Calendar, Clock, Award, Globe } from "lucide-react";
import type { Movie } from "@/types/movie";
import { cn } from "@/lib/utils";

interface MovieCardProps {
    movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
    return (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm animate-fade-in">
            <div className="flex flex-col md:flex-row">
                {/* Poster */}
                <div className="relative shrink-0 overflow-hidden md:w-72 lg:w-80">
                    {movie.poster ? (
                        <img
                            src={movie.poster}
                            alt={`${movie.title} poster`}
                            className="h-full w-full object-cover md:min-h-[440px]"
                            loading="lazy"
                        />
                    ) : (
                        <div className="flex h-full min-h-[300px] items-center justify-center bg-muted md:min-h-[440px]">
                            <span className="text-muted-foreground">No Poster</span>
                        </div>
                    )}
                    {/* Rating overlay */}
                    <div className="absolute left-3 top-3 flex items-center gap-1 rounded-lg bg-black/70 px-3 py-1.5 backdrop-blur-sm">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-bold text-white">
                            {movie.imdbRating}
                        </span>
                        <span className="text-xs text-white/70">/10</span>
                    </div>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-6 lg:p-8">
                    {/* Title + Year */}
                    <div className="mb-4">
                        <h1 className="text-2xl font-bold tracking-tight lg:text-3xl">
                            {movie.title}
                        </h1>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" /> {movie.year}
                            </span>
                            <span className="flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" /> {movie.runtime}
                            </span>
                            <span className="rounded-md border border-border px-2 py-0.5 text-xs font-medium">
                                {movie.rated}
                            </span>
                        </div>
                    </div>

                    {/* Genre tags */}
                    <div className="mb-4 flex flex-wrap gap-2">
                        {movie.genre.split(",").map((g) => (
                            <span
                                key={g.trim()}
                                className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                            >
                                {g.trim()}
                            </span>
                        ))}
                    </div>

                    {/* Plot */}
                    <p className="mb-6 flex-1 leading-relaxed text-muted-foreground">
                        {movie.plot}
                    </p>

                    {/* Meta grid */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <MetaItem icon={<Award className="h-4 w-4" />} label="Director" value={movie.director} />
                        <MetaItem icon={<Globe className="h-4 w-4" />} label="Language" value={movie.language} />
                        {movie.boxOffice && (
                            <MetaItem
                                icon={<span className="text-sm">💰</span>}
                                label="Box Office"
                                value={movie.boxOffice}
                            />
                        )}
                        {movie.awards !== "N/A" && (
                            <MetaItem
                                icon={<span className="text-sm">🏆</span>}
                                label="Awards"
                                value={movie.awards}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

function MetaItem({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
}) {
    return (
        <div
            className={cn(
                "flex items-start gap-2 rounded-lg bg-muted/50 px-3 py-2 text-sm"
            )}
        >
            <span className="mt-0.5 text-muted-foreground">{icon}</span>
            <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="font-medium">{value}</p>
            </div>
        </div>
    );
}
