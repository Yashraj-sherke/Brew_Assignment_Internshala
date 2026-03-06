// ============================================================
// AI Sentiment Analysis Service – Google Gemini
// ============================================================

import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Review, SentimentResult } from "@/types/movie";
import { MAX_REVIEWS_FOR_AI } from "@/lib/constants";

/**
 * Analyse audience reviews using Google Gemini and return structured
 * sentiment classification + summary.
 *
 * Falls back to a heuristic result when the API key is missing or
 * the model call fails, so the app remains usable without AI.
 */
export async function analyzeSentiment(
    reviews: Review[]
): Promise<SentimentResult> {
    // ── Guard: no reviews ──────────────────────────────────────
    if (reviews.length === 0) {
        return {
            sentiment: "Mixed",
            summary:
                "No audience reviews are available for this movie yet. Check back later for community insights.",
            positivePercent: 33,
            mixedPercent: 34,
            negativePercent: 33,
        };
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return fallbackSentiment(reviews);
    }

    // ── Build truncated review text ────────────────────────────
    const trimmed = reviews
        .slice(0, MAX_REVIEWS_FOR_AI)
        .map((r, i) => `Review ${i + 1} (by ${r.author}): ${r.content.slice(0, 500)}`)
        .join("\n\n");

    const prompt = `You are a film critic AI. Analyze the following movie audience reviews and provide a JSON response with EXACTLY this structure (no markdown, no code fences, just raw JSON):

{
  "sentiment": "Positive" | "Mixed" | "Negative",
  "summary": "A 3-4 sentence summary explaining the overall audience opinion.",
  "positivePercent": <number 0-100>,
  "mixedPercent": <number 0-100>,
  "negativePercent": <number 0-100>
}

The three percent values must sum to 100.

Reviews:
${trimmed}`;

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        // Strip possible markdown fences
        const cleaned = text
            .replace(/```json\s*/gi, "")
            .replace(/```\s*/g, "")
            .trim();

        const parsed: SentimentResult = JSON.parse(cleaned);

        // Validate required fields
        if (!parsed.sentiment || !parsed.summary) {
            throw new Error("Incomplete AI response");
        }

        return {
            sentiment: parsed.sentiment,
            summary: parsed.summary,
            positivePercent: parsed.positivePercent ?? 50,
            mixedPercent: parsed.mixedPercent ?? 30,
            negativePercent: parsed.negativePercent ?? 20,
        };
    } catch (err) {
        console.error("Gemini sentiment analysis failed, using fallback:", err);
        return fallbackSentiment(reviews);
    }
}

// ── Heuristic fallback ─────────────────────────────────────

function fallbackSentiment(reviews: Review[]): SentimentResult {
    const rated = reviews.filter((r) => r.rating !== null);
    if (rated.length === 0) {
        return {
            sentiment: "Mixed",
            summary:
                "Audience opinions are varied. Some viewers enjoyed the film while others had reservations about certain aspects.",
            positivePercent: 40,
            mixedPercent: 35,
            negativePercent: 25,
        };
    }

    const avg = rated.reduce((s, r) => s + (r.rating ?? 5), 0) / rated.length;
    const positive = rated.filter((r) => (r.rating ?? 5) >= 7).length;
    const negative = rated.filter((r) => (r.rating ?? 5) <= 4).length;


    const total = rated.length || 1;
    const posP = Math.round((positive / total) * 100);
    const negP = Math.round((negative / total) * 100);
    const mixP = 100 - posP - negP;

    let sentiment: SentimentResult["sentiment"] = "Mixed";
    if (avg >= 7) sentiment = "Positive";
    else if (avg <= 4) sentiment = "Negative";

    return {
        sentiment,
        summary: `Based on ${rated.length} rated reviews, the average audience rating is ${avg.toFixed(1)}/10. ${sentiment === "Positive"
            ? "Most viewers praised the film for its quality and storytelling."
            : sentiment === "Negative"
                ? "Many viewers expressed disappointment with the film."
                : "Audience opinions are divided, with both praise and criticism."
            }`,
        positivePercent: posP,
        mixedPercent: mixP,
        negativePercent: negP,
    };
}
