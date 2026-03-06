"use client";

import { cn } from "@/lib/utils";

export function SkeletonLoader() {
    return (
        <div className="mx-auto w-full max-w-5xl animate-pulse space-y-6 px-4 py-8 sm:px-6 lg:px-8">
            {/* Movie card skeleton */}
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="flex flex-col md:flex-row">
                    {/* Poster */}
                    <div className="h-64 w-full skeleton-shimmer md:h-auto md:w-72 lg:w-80" />
                    {/* Details */}
                    <div className="flex-1 space-y-4 p-6 lg:p-8">
                        <SkeletonBar className="h-8 w-3/4" />
                        <SkeletonBar className="h-4 w-1/2" />
                        <div className="flex gap-2">
                            <SkeletonBar className="h-6 w-16 rounded-full" />
                            <SkeletonBar className="h-6 w-20 rounded-full" />
                            <SkeletonBar className="h-6 w-14 rounded-full" />
                        </div>
                        <SkeletonBar className="h-4 w-full" />
                        <SkeletonBar className="h-4 w-full" />
                        <SkeletonBar className="h-4 w-2/3" />
                        <div className="grid grid-cols-2 gap-3 pt-2">
                            <SkeletonBar className="h-16 rounded-lg" />
                            <SkeletonBar className="h-16 rounded-lg" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Cast skeleton */}
            <div className="rounded-2xl border border-border bg-card p-6">
                <SkeletonBar className="mb-4 h-6 w-20" />
                <div className="flex flex-wrap gap-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <SkeletonBar key={i} className="h-10 w-32 rounded-full" />
                    ))}
                </div>
            </div>

            {/* Sentiment skeleton */}
            <div className="rounded-2xl border border-border bg-card p-6">
                <SkeletonBar className="mb-4 h-6 w-56" />
                <div className="flex flex-col gap-6 lg:flex-row">
                    <div className="flex-1 space-y-3">
                        <SkeletonBar className="h-8 w-32 rounded-full" />
                        <SkeletonBar className="h-4 w-full" />
                        <SkeletonBar className="h-4 w-4/5" />
                        <SkeletonBar className="h-2 w-full rounded-full" />
                        <SkeletonBar className="h-2 w-full rounded-full" />
                        <SkeletonBar className="h-2 w-full rounded-full" />
                    </div>
                    <SkeletonBar className="h-56 w-full rounded-xl lg:w-64" />
                </div>
            </div>
        </div>
    );
}

function SkeletonBar({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                "skeleton-shimmer rounded-md bg-muted",
                className
            )}
        />
    );
}
