import { useState } from "react";
import { Download, Copy, Check, Star, User, Calendar, FileJson, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { type ScrapeResponse, type Review } from "@/lib/api/scraper";

interface ReviewResultsProps {
  response: ScrapeResponse | null;
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <div
      className="p-4 bg-secondary/50 rounded-lg border border-border/50 animate-fade-in"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <h4 className="font-medium text-foreground line-clamp-2">{review.title}</h4>
        {review.rating && (
          <div className="flex items-center gap-1 shrink-0">
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-mono text-foreground">{review.rating.toFixed(1)}</span>
          </div>
        )}
      </div>
      <p className="text-sm text-muted-foreground line-clamp-3 mb-3">{review.description}</p>
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        {review.reviewer && (
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            <span>{review.reviewer}</span>
          </div>
        )}
        <div className="flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          <span>{review.date}</span>
        </div>
        <span className={`px-2 py-0.5 rounded text-xs font-medium uppercase
          ${review.source === 'g2' ? 'bg-orange-500/20 text-orange-400' : 
            review.source === 'capterra' ? 'bg-blue-500/20 text-blue-400' : 
            'bg-green-500/20 text-green-400'}`}>
          {review.source}
        </span>
      </div>
    </div>
  );
}

export function ReviewResults({ response }: ReviewResultsProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [showJson, setShowJson] = useState(false);

  if (!response) return null;

  const jsonOutput = JSON.stringify(response.reviews, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonOutput);
      setCopied(true);
      toast({ title: "Copied!", description: "JSON copied to clipboard" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Error", description: "Failed to copy", variant: "destructive" });
    }
  };

  const handleDownload = () => {
    const blob = new Blob([jsonOutput], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `reviews-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: "Downloaded!", description: "JSON file saved" });
  };

  if (!response.success) {
    return (
      <Card className="glass p-6 animate-fade-in border-destructive/50">
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-destructive/20 flex items-center justify-center">
            <svg className="w-8 h-8 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Scraping Failed</h3>
          <p className="text-muted-foreground">{response.error}</p>
        </div>
      </Card>
    );
  }

  if (response.reviews.length === 0) {
    return (
      <Card className="glass p-6 animate-fade-in">
        <div className="text-center py-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
            <FileJson className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No Reviews Found</h3>
          <p className="text-muted-foreground">No reviews matching your criteria were found. Try a different date range or company name.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="glass p-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Results
            <span className="ml-2 px-2 py-0.5 text-sm bg-primary/20 text-primary rounded-full font-mono">
              {response.reviews.length}
            </span>
          </h3>
          {response.scrapedAt && (
            <p className="text-xs text-muted-foreground mt-1 font-mono">
              Scraped at {new Date(response.scrapedAt).toLocaleString()}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowJson(!showJson)}
            className="text-muted-foreground hover:text-foreground"
          >
            {showJson ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            <span className="ml-1">{showJson ? "Cards" : "JSON"}</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="text-muted-foreground hover:text-foreground"
          >
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleDownload}
          >
            <Download className="h-4 w-4" />
            <span className="ml-1">Export</span>
          </Button>
        </div>
      </div>

      {/* Content */}
      {showJson ? (
        <div className="relative">
          <pre className="bg-background/80 rounded-lg p-4 overflow-auto max-h-[500px] text-xs font-mono text-foreground border border-border">
            {jsonOutput}
          </pre>
        </div>
      ) : (
        <div className="space-y-4 max-h-[500px] overflow-auto pr-2">
          {response.reviews.map((review, index) => (
            <ReviewCard key={index} review={review} index={index} />
          ))}
        </div>
      )}
    </Card>
  );
}
