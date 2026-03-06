import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI Movie Insight Builder — Movie Analysis with AI Sentiment",
  description:
    "Enter any IMDb Movie ID to get detailed movie data, audience reviews, and AI-powered sentiment analysis. Built with Next.js 14, Tailwind CSS, and Google Gemini.",
  keywords: [
    "movie analysis",
    "AI sentiment",
    "IMDb",
    "movie reviews",
    "audience sentiment",
  ],
  openGraph: {
    title: "AI Movie Insight Builder",
    description:
      "AI-powered movie analysis with audience sentiment insights.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
