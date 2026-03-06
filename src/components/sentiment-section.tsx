"use client";

import { useEffect, useState } from "react";
import { Brain, TrendingUp, TrendingDown, Minus, Sparkles } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { SentimentResult } from "@/types/movie";
import { cn } from "@/lib/utils";

interface SentimentSectionProps {
    sentiment: SentimentResult;
}

const COLORS: Record<string, string> = {
    Positive: "#10b981",
    Mixed: "#f59e0b",
    Negative: "#ef4444",
};

const ICONS: Record<string, React.ReactNode> = {
    Positive: <TrendingUp className="h-4 w-4" />,
    Mixed: <Minus className="h-4 w-4" />,
    Negative: <TrendingDown className="h-4 w-4" />,
};

export function SentimentSection({ sentiment }: SentimentSectionProps) {
    const [barWidths, setBarWidths] = useState({ positive: 0, mixed: 0, negative: 0 });

    const chartData = [
        { name: "Positive", value: sentiment.positivePercent, color: COLORS.Positive },
        { name: "Mixed", value: sentiment.mixedPercent, color: COLORS.Mixed },
        { name: "Negative", value: sentiment.negativePercent, color: COLORS.Negative },
    ];

    // Animate bars after mount
    useEffect(() => {
        const timer = setTimeout(() => {
            setBarWidths({
                positive: sentiment.positivePercent,
                mixed: sentiment.mixedPercent,
                negative: sentiment.negativePercent,
            });
        }, 300);
        return () => clearTimeout(timer);
    }, [sentiment]);

    return (
        <div
            className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm animate-fade-in"
            style={{ animationDelay: "200ms", animationFillMode: "both" }}
        >
            {/* Header bar */}
            <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-6 py-4">
                <Brain className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold">AI Sentiment Analysis</h2>
                <Sparkles className="h-4 w-4 text-primary/60" />
            </div>

            <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-start">
                {/* Left: Badge + Summary */}
                <div className="flex-1 space-y-4">
                    {/* Sentiment badge */}
                    <div className="inline-flex items-center gap-2">
                        <span
                            className={cn(
                                "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold text-white",
                            )}
                            style={{ backgroundColor: COLORS[sentiment.sentiment] }}
                        >
                            {ICONS[sentiment.sentiment]}
                            {sentiment.sentiment}
                        </span>
                        <span className="text-sm text-muted-foreground">Overall Audience Sentiment</span>
                    </div>

                    {/* Summary */}
                    <p className="leading-relaxed text-muted-foreground">
                        {sentiment.summary}
                    </p>

                    {/* Legend bars */}
                    <div className="space-y-3 pt-2">
                        {chartData.map((item) => {
                            const key = item.name.toLowerCase() as keyof typeof barWidths;
                            return (
                                <div key={item.name} className="space-y-1">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium">{item.name}</span>
                                        <span className="text-muted-foreground">{item.value}%</span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                                        <div
                                            className="h-full rounded-full transition-all duration-800 ease-out"
                                            style={{
                                                width: `${barWidths[key]}%`,
                                                backgroundColor: item.color,
                                                transitionDuration: "800ms",
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right: Pie Chart */}
                <div className="flex h-56 w-full items-center justify-center lg:w-64 animate-fade-in"
                    style={{ animationDelay: "400ms", animationFillMode: "both" }}
                >
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                cx="50%"
                                cy="50%"
                                innerRadius={55}
                                outerRadius={85}
                                paddingAngle={4}
                                dataKey="value"
                                animationBegin={300}
                                animationDuration={800}
                            >
                                {chartData.map((entry) => (
                                    <Cell
                                        key={entry.name}
                                        fill={entry.color}
                                        stroke="transparent"
                                    />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    borderRadius: "12px",
                                    border: "1px solid hsl(var(--border))",
                                    background: "hsl(var(--popover))",
                                    color: "hsl(var(--popover-foreground))",
                                    fontSize: "13px",
                                }}
                                formatter={(value?: number | string) => [`${value}%`]}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
