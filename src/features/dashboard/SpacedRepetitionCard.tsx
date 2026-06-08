import { Link } from "@tanstack/react-router";
import { Brain, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { dueForReview } from "@/services/mockData";

export function SpacedRepetitionCard() {
  return (
    <Card className="overflow-hidden border-border bg-gradient-to-br from-card to-accent/40">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              <Brain className="h-3.5 w-3.5" />
              Spaced Repetition
            </div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-6xl text-foreground leading-none">{dueForReview}</span>
              <span className="text-sm text-muted-foreground">questions due today</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Your forgetting curve is climbing on a few concepts. A 10-minute session keeps them locked in.
            </p>
          </div>
        </div>
        <div className="mt-6">
          <Button asChild size="lg">
            <Link to="/quiz">
              Start Review Session
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
