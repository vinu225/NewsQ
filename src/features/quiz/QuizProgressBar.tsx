import { Progress } from "@/components/ui/progress";

export function QuizProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.min(100, Math.round((current / Math.max(total, 1)) * 100));
  return (
    <div className="sticky top-14 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="flex items-center gap-4 px-6 py-3">
        <div className="text-xs uppercase tracking-widest text-muted-foreground whitespace-nowrap">
          Question {Math.min(current + 1, total)} / {total}
        </div>
        <Progress value={pct} className="h-1.5 flex-1" />
        <div className="text-xs font-mono text-muted-foreground">{pct}%</div>
      </div>
    </div>
  );
}
