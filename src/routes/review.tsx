import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuizSession } from "@/context/QuizSessionContext";
import { SourceViewerModal } from "@/features/review/SourceViewerModal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, FileText, Youtube, BookOpenCheck } from "lucide-react";
import type { Question } from "@/services/mockData";

export const Route = createFileRoute("/review")({
  head: () => ({
    meta: [
      { title: "Review · Quiz Muse" },
      { name: "description", content: "Click any answer to jump back to the exact PDF page or video timestamp it came from." },
      { property: "og:title", content: "Review & Source Attribution · Quiz Muse" },
      { property: "og:description", content: "Click any answer to jump back to the exact PDF page or video timestamp it came from." },
    ],
  }),
  component: ReviewPage,
});

function ReviewPage() {
  const session = useQuizSession();
  const [active, setActive] = useState<Question | null>(null);

  const items = session.questions.map((q) => {
    const ans = session.answers.find((a) => a.questionId === q.id);
    return { q, ans };
  });

  const answered = items.filter((i) => i.ans);

  if (answered.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <BookOpenCheck className="h-7 w-7" />
        </div>
        <h1 className="font-display text-3xl">No session to review yet</h1>
        <p className="text-sm text-muted-foreground">
          Complete a quiz session and the source-attribution viewer will unlock here.
        </p>
        <Button asChild>
          <Link to="/quiz">Start a quiz</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-8 space-y-6">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Review</div>
        <h1 className="mt-1 font-display text-4xl">Close the feedback loop.</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Every answer is linked back to the exact PDF page or video timestamp it was drawn from.
          Tap “View source” on any question to see the citation in context.
        </p>
      </div>

      <div className="space-y-3">
        {items.map(({ q, ans }) => (
          <Card key={q.id} className="border-border">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {ans?.correct ? (
                    <CheckCircle2 className="h-5 w-5 text-success" />
                  ) : ans ? (
                    <XCircle className="h-5 w-5 text-destructive" />
                  ) : (
                    <div className="h-5 w-5 rounded-full border border-border" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wide">
                      {labelFor(q.type)}
                    </Badge>
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wide">
                      {q.source.type === "pdf" ? (
                        <><FileText className="mr-1 h-3 w-3" /> PDF</>
                      ) : (
                        <><Youtube className="mr-1 h-3 w-3" /> Video</>
                      )}
                    </Badge>
                  </div>
                  <h3 className="mt-2 text-base font-medium leading-snug">{q.prompt}</h3>
                  <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{q.explanation}</p>
                </div>
                <Button
                  variant={ans?.correct ? "outline" : "default"}
                  size="sm"
                  onClick={() => setActive(q)}
                >
                  View source
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <SourceViewerModal
        question={active}
        open={!!active}
        onOpenChange={(v) => !v && setActive(null)}
      />
    </div>
  );
}

function labelFor(t: Question["type"]) {
  return {
    mcq: "Multiple choice",
    scenario: "Scenario",
    fill_blank: "Fill blank",
    true_false: "True / false",
  }[t];
}
