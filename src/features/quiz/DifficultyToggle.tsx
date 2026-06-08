import { cn } from "@/lib/utils";
import type { Difficulty } from "@/services/mockData";

const opts: { value: Difficulty; label: string; desc: string }[] = [
  { value: "easy", label: "Easy", desc: "Recall & definitions" },
  { value: "medium", label: "Medium", desc: "Application & comparison" },
  { value: "hard", label: "Hard", desc: "Synthesis & scenarios" },
];

export function DifficultyToggle({
  value,
  onChange,
}: {
  value: Difficulty;
  onChange: (d: Difficulty) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {opts.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              "rounded-xl border p-4 text-left transition",
              active
                ? "border-primary bg-primary/5 ring-2 ring-primary/30"
                : "border-border hover:border-primary/40 hover:bg-accent/40",
            )}
          >
            <div className="font-display text-xl">{o.label}</div>
            <div className="mt-1 text-xs text-muted-foreground">{o.desc}</div>
          </button>
        );
      })}
    </div>
  );
}
