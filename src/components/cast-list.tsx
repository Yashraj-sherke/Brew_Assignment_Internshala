"use client";

import { User } from "lucide-react";

interface CastListProps {
    actors: string[];
}

export function CastList({ actors }: CastListProps) {
    if (actors.length === 0) return null;

    return (
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm animate-fade-in"
            style={{ animationDelay: "150ms", animationFillMode: "both" }}
        >
            <h2 className="mb-4 text-lg font-semibold">Cast</h2>
            <div className="flex flex-wrap gap-2">
                {actors.map((actor, i) => (
                    <div
                        key={actor}
                        className="flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-2 text-sm font-medium transition-colors hover:border-primary/30 hover:bg-primary/5 animate-slide-up"
                        style={{ animationDelay: `${200 + i * 50}ms`, animationFillMode: "both" }}
                    >
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                            <User className="h-3 w-3 text-primary" />
                        </div>
                        {actor}
                    </div>
                ))}
            </div>
        </div>
    );
}
