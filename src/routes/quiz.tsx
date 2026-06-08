import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuizSession } from "@/context/QuizSessionContext";
import { DifficultyToggle } from "@/features/quiz/DifficultyToggle";
import { QuizProgressBar } from "@/features/quiz/QuizProgressBar";
import { QuestionRenderer } from "@/features/quiz/QuestionRenderer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BrainCircuit, Trophy, RotateCcw, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Quiz · Quiz Muse" },
      { name: "description", content: "Adaptive quiz workspace across MCQ, scenario, fill-in-the-blank, and true/false archetypes." },
      { property: "og:title", content: "Active Learning Workspace · Quiz Muse" },
      { property: "og:description", content: "Adaptive quiz workspace across MCQ, scenario, fill-in-the-blank, and true/false archetypes." },
    ],
  }),
  component: QuizPage,
});

function QuizPage() {
  const session = useQuizSession();
  const navigate = useNavigate();

  if (!session.started) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-12 space-y-8">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Pre-quiz</div>
          <h1 className="mt-1 font-display text-4xl">Calibrate your session.</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Choose the conceptual depth. Quiz Muse will weight question selection accordingly.
          </p>
        </div>

        <DifficultyToggle value={session.difficulty} onChange={session.setDifficulty} />

        <Card className="border-border bg-accent/30">
          <CardContent className="p-5 flex items-start gap-3">
            <BrainCircuit className="h-5 w-5 text-primary mt-0.5" />
            <div className="text-sm">
              <div className="font-medium">{session.questions.length} questions queued</div>
              <div className="text-muted-foreground text-xs mt-1">
                Mixed archetypes: MCQ, scenario, fill-in-the-blank, true/false. Source attribution attached to each.
              </div>
            </div>
          </CardContent>
        </Card>

        <Button size="lg" className="w-full" onClick={session.start}>
          Start session
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    );
  }

  if (session.finished) {
    const correctCount = session.answers.filter((a) => a.correct).length;
    const pct = Math.round((correctCount / session.questions.length) * 100);
    return (
      <div className="mx-auto max-w-2xl px-6 py-16 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Trophy className="h-8 w-8" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Session complete</div>
          <h1 className="mt-2 font-display text-5xl">{pct}%</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {correctCount} of {session.questions.length} correct
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link to="/review">Review answers & sources</Link>
          </Button>
          <Button variant="outline" size="lg" onClick={() => { session.reset(); navigate({ to: "/quiz" }); }}>
            <RotateCcw className="mr-2 h-4 w-4" />
            New session
          </Button>
        </div>
      </div>
    );
  }

  const q = session.questions[session.currentIndex];
  return (
    <div>
      <QuizProgressBar current={session.currentIndex} total={session.questions.length} />
      <QuestionRenderer
        key={q.id}
        question={q}
        index={session.currentIndex}
        total={session.questions.length}
        onAnswered={(correct, userAnswer) =>
          session.recordAnswer({ questionId: q.id, correct, userAnswer })
        }
        onNext={() => session.next()}
      />
    </div>
  );
}
