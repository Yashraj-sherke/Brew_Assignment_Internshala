/**
 * @jest-environment jsdom
 */
/* eslint-disable react/display-name, @typescript-eslint/no-unused-vars */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";

// ── Mocks ────────────────────────────────────────────────────
// Mock next/navigation
const mockPush = jest.fn();
jest.mock("next/navigation", () => ({
    useRouter: () => ({ push: mockPush }),
}));

// Mock framer-motion to render plain HTML elements
jest.mock("framer-motion", () => {
    const createMotionComponent = (Tag: string) => {
        const Component = (props: Record<string, unknown>) => {
            const {
                children, initial, animate, transition,
                whileHover, whileTap, whileInView,
                ...rest
            } = props;
            return React.createElement(Tag, rest, children as React.ReactNode);
        };
        Component.displayName = `Motion${Tag}`;
        return Component;
    };

    return {
        motion: {
            div: createMotionComponent("div"),
            h1: createMotionComponent("h1"),
            p: createMotionComponent("p"),
            form: createMotionComponent("form"),
            span: createMotionComponent("span"),
        },
        AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    };
});

// Mock useSearchHistory hook
jest.mock("@/hooks/useSearchHistory", () => ({
    useSearchHistory: () => ({
        history: [],
        addEntry: jest.fn(),
        clearHistory: jest.fn(),
    }),
}));

import { HeroSearch } from "@/components/hero-search";

describe("HeroSearch", () => {
    beforeEach(() => {
        mockPush.mockClear();
    });

    it("renders the search input and button", () => {
        render(<HeroSearch />);
        expect(screen.getByPlaceholderText(/enter imdb id/i)).toBeInTheDocument();
        expect(screen.getByRole("button", { name: /analyze/i })).toBeInTheDocument();
    });

    it("shows an error for empty input", () => {
        render(<HeroSearch />);
        fireEvent.click(screen.getByRole("button", { name: /analyze/i }));
        expect(screen.getByText(/please enter an imdb id/i)).toBeInTheDocument();
    });

    it("shows an error for invalid IMDb ID format", () => {
        render(<HeroSearch />);
        const input = screen.getByPlaceholderText(/enter imdb id/i);
        fireEvent.change(input, { target: { value: "invalid123" } });
        fireEvent.click(screen.getByRole("button", { name: /analyze/i }));
        expect(screen.getByText(/invalid format/i)).toBeInTheDocument();
    });

    it("navigates to /movie/:id for a valid IMDb ID", () => {
        render(<HeroSearch />);
        const input = screen.getByPlaceholderText(/enter imdb id/i);
        fireEvent.change(input, { target: { value: "tt0133093" } });
        fireEvent.click(screen.getByRole("button", { name: /analyze/i }));
        expect(mockPush).toHaveBeenCalledWith("/movie/tt0133093");
    });
});
