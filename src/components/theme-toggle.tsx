"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);
    if (!mounted) return <div className="h-9 w-9" />;

    const isDark = theme === "dark";

    return (
        <button
            id="theme-toggle"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className={cn(
                "relative inline-flex h-9 w-9 items-center justify-center rounded-full",
                "border border-border bg-background/80 backdrop-blur-sm",
                "transition-all duration-300 hover:scale-110 hover:shadow-lg",
                "hover:border-primary/50"
            )}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
        >
            <Sun
                className={cn(
                    "h-4 w-4 transition-all duration-300",
                    isDark ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
                )}
            />
            <Moon
                className={cn(
                    "absolute h-4 w-4 transition-all duration-300",
                    isDark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
                )}
            />
        </button>
    );
}
