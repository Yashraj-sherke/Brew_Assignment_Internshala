"use client";

import { MessageSquare, Star, User } from "lucide-react";
import type { Review } from "@/types/movie";
import { truncate } from "@/lib/utils";

interface ReviewsListProps {
    reviews: Review[];
}

export function ReviewsList({ reviews }: ReviewsListProps) {
    if (reviews.length === 0) {
        return (
            <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm animate-fade-in"
                style={{ animationDelay: "250ms", animationFillMode: "both" }}
            >
                <MessageSquare className="mx-auto mb-3 h-10 w-10 text-muted-foreground/40" />
                <p className="font-medium text-muted-foreground">
                    No audience reviews available yet.
                </p>
                <p className="mt-1 text-sm text-muted-foreground/70">
                    Check back later for community insights.
                </p>
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-border bg-card shadow-sm animate-fade-in"
            style={{ animationDelay: "250ms", animationFillMode: "both" }}
        >
            <div className="flex items-center gap-2 border-b border-border px-6 py-4">
                <MessageSquare className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold">
                    Audience Reviews{" "}
                    <span className="text-sm font-normal text-muted-foreground">
                        ({reviews.length})
                    </span>
                </h2>
            </div>

            <div className="max-h-[600px] divide-y divide-border overflow-y-auto">
                {reviews.map((review, i) => (
                    <div
                        key={`${review.author}-${i}`}
                        className="px-6 py-4 hover:bg-muted/30 transition-colors animate-fade-in"
                        style={{ animationDelay: `${300 + i * 50}ms`, animationFillMode: "both" }}
                    >
                        <div className="mb-2 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                                    <User className="h-4 w-4 text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold">{review.author}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {new Date(review.createdAt).toLocaleDateString("en-US", {
                                            year: "numeric",
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </p>
                                </div>
                            </div>
                            {review.rating !== null && (
                                <span className="flex items-center gap-1 rounded-md bg-yellow-500/10 px-2 py-0.5 text-sm font-semibold text-yellow-600 dark:text-yellow-400">
                                    <Star className="h-3 w-3 fill-current" />
                                    {review.rating}/10
                                </span>
                            )}
                        </div>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                            {truncate(review.content, 500)}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
