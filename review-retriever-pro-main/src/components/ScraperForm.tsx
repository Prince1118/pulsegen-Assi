import { useState } from "react";
import { Calendar, Search, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { scraperApi, type ReviewSource, type Review, type ScrapeResponse } from "@/lib/api/scraper";

const sources: { value: ReviewSource; label: string; color: string }[] = [
  { value: "g2", label: "G2", color: "bg-orange-500" },
  { value: "capterra", label: "Capterra", color: "bg-blue-500" },
  { value: "trustpilot", label: "Trustpilot", color: "bg-green-500" },
];

interface ScraperFormProps {
  onResults: (response: ScrapeResponse) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export function ScraperForm({ onResults, isLoading, setIsLoading }: ScraperFormProps) {
  const { toast } = useToast();
  const [companyName, setCompanyName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedSource, setSelectedSource] = useState<ReviewSource>("g2");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!companyName.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a company name",
        variant: "destructive",
      });
      return;
    }

    if (!startDate || !endDate) {
      toast({
        title: "Validation Error",
        description: "Please select both start and end dates",
        variant: "destructive",
      });
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      toast({
        title: "Validation Error",
        description: "Start date must be before end date",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await scraperApi.scrapeReviews({
        companyName: companyName.trim(),
        startDate,
        endDate,
        source: selectedSource,
      });

      onResults(response);

      if (response.success) {
        toast({
          title: "Scraping Complete",
          description: `Found ${response.reviews.length} reviews from ${selectedSource.toUpperCase()}`,
        });
      } else {
        toast({
          title: "Scraping Failed",
          description: response.error || "Unable to fetch reviews",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
      onResults({ success: false, reviews: [], error: "Unexpected error" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="glass p-6 animate-fade-in">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Company Name */}
        <div className="space-y-2">
          <Label htmlFor="company" className="text-sm font-medium text-foreground">
            Company Name
          </Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="company"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g., Slack, Zoom, Notion..."
              className="pl-10 bg-input border-border focus:border-primary focus:ring-primary"
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Date Range */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="startDate" className="text-sm font-medium text-foreground">
              Start Date
            </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="pl-10 bg-input border-border focus:border-primary focus:ring-primary"
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="endDate" className="text-sm font-medium text-foreground">
              End Date
            </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="pl-10 bg-input border-border focus:border-primary focus:ring-primary"
                disabled={isLoading}
              />
            </div>
          </div>
        </div>

        {/* Source Selection */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-foreground">Review Source</Label>
          <div className="grid grid-cols-3 gap-3">
            {sources.map((source) => (
              <button
                key={source.value}
                type="button"
                onClick={() => setSelectedSource(source.value)}
                disabled={isLoading}
                className={`
                  relative p-4 rounded-xl border-2 transition-all duration-200 text-center font-medium
                  ${
                    selectedSource === source.value
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-secondary/50 text-muted-foreground hover:border-primary/50 hover:bg-secondary"
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
              >
                <div
                  className={`w-3 h-3 rounded-full ${source.color} mx-auto mb-2`}
                />
                {source.label}
                {selectedSource === source.value && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                    <svg
                      className="w-2.5 h-2.5 text-primary-foreground"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="glow"
          size="lg"
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Scraping Reviews...
            </>
          ) : (
            <>
              <Search className="h-5 w-5" />
              Scrape Reviews
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
