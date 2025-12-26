import { useState } from "react";
import { Helmet } from "react-helmet";
import { ScraperForm } from "@/components/ScraperForm";
import { ReviewResults } from "@/components/ReviewResults";
import { type ScrapeResponse } from "@/lib/api/scraper";

const Index = () => {
  const [results, setResults] = useState<ScrapeResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      <Helmet>
        <title>Pulse Scraper | SaaS Review Aggregator</title>
        <meta name="description" content="Scrape and aggregate product reviews from G2, Capterra, and Trustpilot. Export reviews as JSON for analysis." />
      </Helmet>

      <div className="min-h-screen bg-background relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--border)) 1px, transparent 0)`,
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <header className="border-b border-border/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center glow">
                    <svg
                      className="w-6 h-6 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-foreground">Pulse</h1>
                    <p className="text-xs text-muted-foreground font-mono">Review Scraper</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground font-mono hidden sm:block">v1.0.0</span>
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section className="container mx-auto px-4 pt-12 pb-8 text-center">
            <div className="animate-fade-in">
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-mono text-primary bg-primary/10 rounded-full border border-primary/20">
                G2 • Capterra • Trustpilot
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 tracking-tight">
                SaaS Review
                <span className="gradient-text block">Aggregator</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Scrape product reviews from major SaaS review platforms. 
                Filter by company, date range, and export as structured JSON.
              </p>
            </div>
          </section>

          {/* Main Content */}
          <main className="container mx-auto px-4 pb-16">
            <div className="max-w-4xl mx-auto space-y-8">
              {/* Form */}
              <ScraperForm
                onResults={setResults}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />

              {/* Loading State */}
              {isLoading && (
                <div className="glass rounded-xl p-8 animate-fade-in">
                  <div className="flex flex-col items-center justify-center">
                    <div className="relative w-20 h-20 mb-4">
                      <div className="absolute inset-0 rounded-full border-2 border-border" />
                      <div className="absolute inset-0 rounded-full border-2 border-t-primary animate-spin" />
                      <div className="absolute inset-3 rounded-full bg-primary/20 animate-pulse" />
                    </div>
                    <p className="text-foreground font-medium">Scraping reviews...</p>
                    <p className="text-sm text-muted-foreground mt-1 font-mono">This may take a moment</p>
                  </div>
                </div>
              )}

              {/* Results */}
              {!isLoading && results && <ReviewResults response={results} />}
            </div>
          </main>

          {/* Footer */}
          <footer className="border-t border-border/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
                <p className="font-mono">Pulse Coding Assignment</p>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    All systems operational
                  </span>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};

export default Index;
