import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes safely — resolves conflicts
 * e.g. cn("px-2 py-1", "px-4") → "py-1 px-4"
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/**
 * Validate that a string looks like an IMDb ID (tt followed by 7-8 digits).
 */
export function isValidImdbId(id: string): boolean {
    return /^tt\d{7,8}$/.test(id.trim());
}

/**
 * Truncate text to a max length, appending "…" if needed.
 */
export function truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength).trimEnd() + "…";
}
