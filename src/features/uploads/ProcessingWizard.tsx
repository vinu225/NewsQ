import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CheckCircle2, Loader2, Circle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEPS = [
  { key: "extract", label: "Extracting text", detail: "OCR + parsing source content" },
  { key: "chunk", label: "Chunking & embedding", detail: "Building a retrievable index" },
  { key: "analyze", label: "Analyzing concepts", detail: "Identifying key claims and definitions" },
  { key: "summary", label: "Generating summary", detail: "Structuring an outline of the source" },
  { key: "quiz", label: "Building adaptive quiz", detail: "Drafting questions across archetypes" },
];

export function ProcessingWizard({ active }: { active: boolean }) {
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (!active) {
      setStep(-1);
      return;
    }
    setStep(0);
    const timers: ReturnType<typeof setTimeout>[] = [];
    STEPS.forEach((_, i) => {
      timers.push(setTimeout(() => setStep(i + 1), (i + 1) * 1400));
    });
    return () => timers.forEach(clearTimeout);
  }, [active]);

  if (!active) return null;
  const done = step >= STEPS.length;

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5" />
        Processing pipeline
      </div>
      <h3 className="mt-1 font-display text-2xl">
        {done ? "Your quiz is ready" : "Turning your source into questions"}
      </h3>

      <ol className="mt-6 space-y-3">
        {STEPS.map((s, i) => {
          const state: "done" | "active" | "pending" =
            i < step ? "done" : i === step ? "active" : "pending";
          return (
            <li
              key={s.key}
              className={cn(
                "flex items-start gap-3 rounded-lg border p-3 transition",
                state === "active" && "border-primary/40 bg-primary/5",
                state === "done" && "border-success/30 bg-success/5",
                state === "pending" && "border-border bg-background",
              )}
            >
              <div className="mt-0.5">
                {state === "done" && <CheckCircle2 className="h-5 w-5 text-success" />}
                {state === "active" && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
                {state === "pending" && <Circle className="h-5 w-5 text-muted-foreground/40" />}
              </div>
              <div className="flex-1">
                <div
                  className={cn(
                    "text-sm font-medium",
                    state === "pending" && "text-muted-foreground",
                  )}
                >
                  {s.label}
                </div>
                <div className="text-xs text-muted-foreground">{s.detail}</div>
              </div>
            </li>
          );
        })}
      </ol>

      {done && (
        <div className="mt-6 flex items-center justify-between gap-4 rounded-lg border border-success/30 bg-success/5 p-4">
          <div className="text-sm">
            <div className="font-medium">12 questions generated</div>
            <div className="text-muted-foreground text-xs">Mixed archetypes · source attribution attached</div>
          </div>
          <Button asChild>
            <Link to="/quiz">Open quiz workspace</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
