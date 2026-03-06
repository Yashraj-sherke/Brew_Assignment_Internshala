# 🎬 AI Movie Insight Builder

A **production-ready full-stack web application** that provides comprehensive movie analysis powered by AI. Enter any IMDb Movie ID and instantly get movie details, audience reviews, and AI-generated sentiment analysis.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss)
![Google Gemini](https://img.shields.io/badge/Gemini_AI-2.0-4285F4?style=flat-square&logo=google)

---

## ✨ Features

- 🎥 **Movie Data** — Poster, title, year, rating, cast, plot, director, and more via OMDb API
- 📝 **Audience Reviews** — Up to 20 reviews fetched from TMDB API
- 🤖 **AI Sentiment Analysis** — Powered by Google Gemini with structured classification (Positive / Mixed / Negative)
- 📊 **Sentiment Pie Chart** — Visual breakdown with Recharts
- 🔥 **Trending Movies** — Curated popular movie suggestions on homepage
- 🕐 **Search History** — Recent searches persisted in localStorage
- 🌗 **Dark / Light Mode** — Smooth theme toggle with `next-themes`
- ⚡ **Loading States** — Skeleton loaders matching exact layout
- 🔒 **Error Handling** — Friendly UI for invalid IDs, API failures, and missing data
- 📱 **Fully Responsive** — Optimized for desktop, tablet, and mobile

---

## 🏗 Architecture

```
src/
├── app/                    # Next.js 14 App Router
│   ├── api/
│   │   ├── movie/route.ts  # Orchestrates OMDb + TMDB + Gemini
│   │   └── trending/route.ts
│   ├── movie/[id]/page.tsx # Dynamic results page
│   ├── layout.tsx          # Root layout + ThemeProvider
│   ├── page.tsx            # Homepage
│   └── globals.css         # Design tokens + themes
├── components/             # Reusable UI components
│   ├── hero-search.tsx
│   ├── movie-card.tsx
│   ├── cast-list.tsx
│   ├── sentiment-section.tsx
│   ├── reviews-list.tsx
│   ├── trending-movies.tsx
│   ├── skeleton-loader.tsx
│   ├── error-message.tsx
│   ├── header.tsx
│   ├── footer.tsx
│   └── theme-toggle.tsx
├── hooks/                  # Custom React hooks
├── services/               # External API integrations
│   ├── omdb.ts             # OMDb movie metadata
│   ├── tmdb.ts             # TMDB reviews
│   └── sentiment.ts        # Gemini AI sentiment analysis
├── lib/                    # Utilities + constants
├── types/                  # TypeScript interfaces
└── __tests__/              # Jest + React Testing Library
```

**Design principles**: Clean modular code, strict TypeScript typing, server-side caching, graceful error degradation, environment-based config.

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### 1. Clone & Install

```bash
cd ai-movie-insight-builder
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your API keys:

| Variable | Source | Required |
|---|---|---|
| `OMDB_API_KEY` | [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx) | ✅ Yes |
| `TMDB_API_KEY` | [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api) | Optional (for reviews) |
| `GEMINI_API_KEY` | [aistudio.google.com](https://aistudio.google.com/apikey) | Optional (fallback heuristic) |

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Run Tests

```bash
npm test
```

---

## 🧪 Testing

| Suite | File | What it tests |
|---|---|---|
| Component | `hero-search.test.tsx` | Search input, validation, navigation |
| API Route | `movie.test.ts` | Input validation, error handling, orchestration |
| Service | `sentiment.test.ts` | Fallback sentiment analysis logic |

---

## 🌐 Deploy to Vercel

1. Push your repo to GitHub
2. Import in [Vercel Dashboard](https://vercel.com/new)
3. Add environment variables in Vercel project settings
4. Deploy — done!

---

## 🛠 Tech Stack Justification

| Technology | Why |
|---|---|
| **Next.js 14** | App Router, API routes, server-side caching, optimal DX |
| **TypeScript** | Type safety, better IDE support, fewer runtime errors |
| **Tailwind CSS** | Rapid styling, design tokens, dark mode support |
| **Framer Motion** | Smooth, declarative animations |
| **Recharts** | Lightweight, composable chart library |
| **Google Gemini** | Free tier, fast inference, structured JSON output |
| **next-themes** | Flicker-free dark mode with system preference |
| **Jest + RTL** | Standard React testing stack, fast feedback |

---

## 📄 License

MIT
