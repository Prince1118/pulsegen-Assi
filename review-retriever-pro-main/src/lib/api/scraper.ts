import { supabase } from "@/integrations/supabase/client";

export type ReviewSource = "g2" | "capterra" | "trustpilot";

export interface Review {
  title: string;
  description: string;
  date: string;
  rating?: number;
  reviewer?: string;
  helpful_votes?: number;
  source: ReviewSource;
}

export interface ScrapeRequest {
  companyName: string;
  startDate: string;
  endDate: string;
  source: ReviewSource;
}

export interface ScrapeResponse {
  success: boolean;
  reviews: Review[];
  error?: string;
  totalFound?: number;
  scrapedAt?: string;
}

export const scraperApi = {
  async scrapeReviews(request: ScrapeRequest): Promise<ScrapeResponse> {
    try {
      const { data, error } = await supabase.functions.invoke("scrape-reviews", {
        body: request,
      });

      if (error) {
        console.error("Scrape error:", error);
        return {
          success: false,
          reviews: [],
          error: error.message || "Failed to scrape reviews",
        };
      }

      return data;
    } catch (err) {
      console.error("Unexpected error:", err);
      return {
        success: false,
        reviews: [],
        error: err instanceof Error ? err.message : "An unexpected error occurred",
      };
    }
  },
};
