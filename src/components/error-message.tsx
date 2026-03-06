"use client";

import { AlertTriangle, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface ErrorMessageProps {
    title?: string;
    message: string;
}

export function ErrorMessage({
    title = "Something went wrong",
    message,
}: ErrorMessageProps) {
    return (
        <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-destructive/20 bg-destructive/5 p-8 text-center animate-fade-in">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
                <AlertTriangle className="h-7 w-7 text-destructive" />
            </div>
            <h2 className="mb-2 text-xl font-bold">{title}</h2>
            <p className="mb-6 text-sm text-muted-foreground">{message}</p>
            <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
            </Link>
        </div>
    );
}
