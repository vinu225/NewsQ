import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, XCircle, ArrowRight, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Question } from "@/services/mockData";

function renderInlineMarkdown(text: string) {
  // Tiny markdown: **bold**, *italic*
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((p, i) => {
    if (/^\*\*[^*]+\*\*$/.test(p)) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (/^\*[^*]+\*$/.test(p)) return <em key={i}>{p.slice(1, -1)}</em>;
    return <span key={i}>{p}</span>;
  });
}

function MarkdownBlock({ text }: { text: string }) {
  const paragraphs = text.split(/\n\n+/);
  return (
    <div className="space-y-3 text-sm leading-relaxed text-foreground/90">
      {paragraphs.map((p, i) => (
        <p key={i}>{renderInlineMarkdown(p)}</p>
      ))}
    </div>
  );
}

export function QuestionRenderer({
  question,
  index,
  total,
  onAnswered,
  onNext,
}: {
  question: Question;
  index: number;
  total: number;
  onAnswered: (correct: boolean, answer: string | number | boolean) => void;
  onNext: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [choice, setChoice] = useState<string | number | boolean | null>(null);

  const submit = (answer: string | number | boolean, isCorrect: boolean) => {
    setChoice(answer);
    setCorrect(isCorrect);
    setSubmitted(true);
    onAnswered(isCorrect, answer);
  };

  const reset = () => {
    setSubmitted(false);
    setCorrect(false);
    setChoice(null);
    onNext();
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
        {labelFor(question.type)} · {index + 1} of {total}
      </div>

      {question.type === "scenario" && (
        <Card className="mb-5 border-border bg-accent/30">
          <CardContent className="p-5">
            <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              <BookOpen className="h-3.5 w-3.5" />
              Scenario
            </div>
            <MarkdownBlock text={question.scenarioMarkdown} />
          </CardContent>
        </Card>
      )}

      <h2 className="font-display text-3xl leading-tight text-foreground">
        {question.type === "fill_blank" ? renderFillBlank(question.prompt) : question.prompt}
      </h2>

      <div className="mt-6">
        {question.type === "mcq" && (
          <MCQOptions
            options={question.options}
            correctIndex={question.correctIndex}
            submitted={submitted}
            choice={choice as number | null}
            onSubmit={(i) => submit(i, i === question.correctIndex)}
          />
        )}
        {question.type === "scenario" && (
          <MCQOptions
            options={question.options}
            correctIndex={question.correctIndex}
            submitted={submitted}
            choice={choice as number | null}
            onSubmit={(i) => submit(i, i === question.correctIndex)}
          />
        )}
        {question.type === "fill_blank" && (
          <FillBlankInput
            submitted={submitted}
            correctSet={question.acceptableAnswers}
            onSubmit={(v, ok) => submit(v, ok)}
          />
        )}
        {question.type === "true_false" && (
          <TrueFalseButtons
            submitted={submitted}
            correct={question.correct}
            onSubmit={(v) => submit(v, v === question.correct)}
          />
        )}
      </div>

      {submitted && (
        <Card
          className={cn(
            "mt-6 border-2",
            correct ? "border-success/50 bg-success/5" : "border-destructive/40 bg-destructive/5",
          )}
        >
          <CardContent className="p-5">
            <div className="flex items-center gap-2">
              {correct ? (
                <CheckCircle2 className="h-5 w-5 text-success" />
              ) : (
                <XCircle className="h-5 w-5 text-destructive" />
              )}
              <span className="font-medium">
                {correct ? "Correct" : "Not quite"}
              </span>
            </div>
            <div className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">
              AI Justification
            </div>
            <p className="mt-1 text-sm leading-relaxed text-foreground/90">{question.explanation}</p>
            <div className="mt-5 flex justify-end">
              <Button onClick={reset}>
                {index + 1 === total ? "Finish" : "Next question"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function labelFor(t: Question["type"]) {
  return {
    mcq: "Multiple choice",
    scenario: "Scenario",
    fill_blank: "Fill in the blank",
    true_false: "True or false",
  }[t];
}

function renderFillBlank(prompt: string) {
  const parts = prompt.split("___");
  return (
    <span>
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && (
            <span className="inline-block mx-1 h-1 w-20 border-b-2 border-foreground align-middle" />
          )}
        </span>
      ))}
    </span>
  );
}

function MCQOptions({
  options,
  correctIndex,
  submitted,
  choice,
  onSubmit,
}: {
  options: string[];
  correctIndex: number;
  submitted: boolean;
  choice: number | null;
  onSubmit: (i: number) => void;
}) {
  return (
    <div className="space-y-2">
      {options.map((opt, i) => {
        const isChoice = choice === i;
        const isCorrect = submitted && i === correctIndex;
        const isWrong = submitted && isChoice && i !== correctIndex;
        return (
          <button
            key={i}
            disabled={submitted}
            onClick={() => onSubmit(i)}
            className={cn(
              "w-full rounded-lg border bg-card p-4 text-left text-sm transition",
              !submitted && "hover:border-primary/40 hover:bg-accent/40",
              isCorrect && "border-success/60 bg-success/10",
              isWrong && "border-destructive/60 bg-destructive/10",
              !submitted && isChoice && "border-primary",
            )}
          >
            <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full border border-border text-xs font-mono">
              {String.fromCharCode(65 + i)}
            </span>
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function FillBlankInput({
  submitted,
  correctSet,
  onSubmit,
}: {
  submitted: boolean;
  correctSet: string[];
  onSubmit: (val: string, ok: boolean) => void;
}) {
  const [v, setV] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (submitted || !v.trim()) return;
        const ok = correctSet.some(
          (a) => a.trim().toLowerCase() === v.trim().toLowerCase(),
        );
        onSubmit(v, ok);
      }}
      className="flex gap-2"
    >
      <Input
        value={v}
        onChange={(e) => setV(e.target.value)}
        disabled={submitted}
        placeholder="Type your answer…"
        className="h-12 text-base"
        autoFocus
      />
      <Button type="submit" disabled={submitted || !v.trim()} size="lg">
        Check
      </Button>
    </form>
  );
}

function TrueFalseButtons({
  submitted,
  correct,
  onSubmit,
}: {
  submitted: boolean;
  correct: boolean;
  onSubmit: (v: boolean) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {[false, true].map((v) => {
        const isCorrect = submitted && v === correct;
        const isWrong = submitted && !isCorrect && v !== correct ? false : false;
        return (
          <button
            key={String(v)}
            disabled={submitted}
            onClick={() => onSubmit(v)}
            className={cn(
              "rounded-xl border p-6 text-center font-display text-2xl transition",
              !submitted && "hover:border-primary/40 hover:bg-accent/40",
              isCorrect && "border-success/60 bg-success/10 text-success",
              submitted && !isCorrect && "opacity-60",
              isWrong && "border-destructive/60 bg-destructive/10",
            )}
          >
            {v ? "True" : "False"}
          </button>
        );
      })}
    </div>
  );
}
