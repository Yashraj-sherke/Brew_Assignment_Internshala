"use client";

// ============================================================
// useSearchHistory – persist and manage recent searches
// ============================================================

import { useState, useCallback, useEffect } from "react";
import type { SearchHistoryEntry } from "@/types/movie";
import { SEARCH_HISTORY_KEY, MAX_SEARCH_HISTORY } from "@/lib/constants";

export function useSearchHistory() {
    const [history, setHistory] = useState<SearchHistoryEntry[]>([]);

    // Hydrate from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(SEARCH_HISTORY_KEY);
            if (stored) setHistory(JSON.parse(stored));
        } catch {
            // ignore corrupt data
        }
    }, []);

    const addEntry = useCallback(
        (entry: Omit<SearchHistoryEntry, "searchedAt">) => {
            setHistory((prev) => {
                const filtered = prev.filter((e) => e.imdbId !== entry.imdbId);
                const next = [
                    { ...entry, searchedAt: Date.now() },
                    ...filtered,
                ].slice(0, MAX_SEARCH_HISTORY);
                localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(next));
                return next;
            });
        },
        []
    );

    const clearHistory = useCallback(() => {
        setHistory([]);
        localStorage.removeItem(SEARCH_HISTORY_KEY);
    }, []);

    return { history, addEntry, clearHistory };
}
