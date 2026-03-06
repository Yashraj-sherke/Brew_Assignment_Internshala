/**
 * Tests for the sentiment analysis service.
 * Validates the fallback heuristic when Gemini API key is absent.
 */
import { analyzeSentiment } from "@/services/sentiment";
import type { Review } from "@/types/movie";

// Ensure no API key is set
delete process.env.GEMINI_API_KEY;

const makeReview = (
    rating: number | null,
    content = "A test review."
): Review => ({
    author: "TestUser",
    content,
    rating,
    createdAt: new Date().toISOString(),
});

describe("analyzeSentiment (fallback mode)", () => {
    it("returns Mixed when no reviews are provided", async () => {
        const result = await analyzeSentiment([]);
        expect(result.sentiment).toBe("Mixed");
        expect(result.summary).toContain("No audience reviews");
    });

    it("returns Positive for high-rated reviews", async () => {
        const reviews = [
            makeReview(9),
            makeReview(8),
            makeReview(10),
            makeReview(7),
        ];
        const result = await analyzeSentiment(reviews);
        expect(result.sentiment).toBe("Positive");
        expect(result.positivePercent + result.mixedPercent + result.negativePercent).toBe(100);
    });

    it("returns Negative for low-rated reviews", async () => {
        const reviews = [
            makeReview(2),
            makeReview(1),
            makeReview(3),
            makeReview(2),
        ];
        const result = await analyzeSentiment(reviews);
        expect(result.sentiment).toBe("Negative");
    });

    it("returns Mixed for varied ratings", async () => {
        const reviews = [
            makeReview(9),
            makeReview(3),
            makeReview(5),
            makeReview(6),
        ];
        const result = await analyzeSentiment(reviews);
        expect(result.sentiment).toBe("Mixed");
    });

    it("handles reviews without ratings", async () => {
        const reviews = [makeReview(null), makeReview(null)];
        const result = await analyzeSentiment(reviews);
        expect(result.sentiment).toBe("Mixed");
        expect(result.summary).toContain("varied");
    });
});
