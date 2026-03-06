"use client";

import Link from "next/link";
import { Film, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
    { label: "Features", href: "#features" },
    { label: "Analytics", href: "#analytics" },
    { label: "Pricing", href: "#pricing" },
    { label: "API", href: "#api" },
];

export function Header() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const isDark = mounted && theme === "dark";

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/30 bg-background/80 backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5 group" id="logo-link">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Film className="h-4 w-4" />
                    </div>
                    <span className="text-lg font-bold tracking-tight">
                        Movie<span className="text-primary">Insight</span>
                    </span>
                </Link>

                {/* Nav Links - hidden on mobile */}
                <nav className="hidden md:flex items-center gap-1">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="px-3.5 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/50"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    {/* Theme toggle */}
                    <button
                        id="theme-toggle"
                        onClick={() => setTheme(isDark ? "light" : "dark")}
                        className={cn(
                            "relative inline-flex h-9 w-9 items-center justify-center rounded-full",
                            "border border-border/50 bg-secondary/50 transition-all duration-300",
                            "hover:border-primary/40 hover:bg-secondary"
                        )}
                        aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
                    >
                        {mounted ? (
                            isDark ? (
                                <Moon className="h-4 w-4 text-muted-foreground" />
                            ) : (
                                <Sun className="h-4 w-4 text-muted-foreground" />
                            )
                        ) : (
                            <div className="h-4 w-4" />
                        )}
                    </button>

                    {/* Get Started button */}
                    <Link
                        href="#"
                        className={cn(
                            "hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold",
                            "bg-primary text-primary-foreground",
                            "hover:bg-primary/90 transition-all duration-200",
                            "shadow-lg shadow-primary/25"
                        )}
                    >
                        Get Started
                    </Link>
                </div>
            </div>
        </header>
    );
}
