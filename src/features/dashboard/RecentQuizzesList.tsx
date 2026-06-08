import { FileText, Youtube, Type as TypeIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { recentQuizzes, type SourceType, type Difficulty } from "@/services/mockData";

const sourceIcon: Record<SourceType, React.ComponentType<{ className?: string }>> = {
  pdf: FileText,
  video: Youtube,
  text: TypeIcon,
};

const sourceLabel: Record<SourceType, string> = {
  pdf: "PDF",
  video: "Video",
  text: "Text",
};

const diffStyle: Record<Difficulty, string> = {
  easy: "bg-success/15 text-success border-success/30",
  medium: "bg-warning/20 text-warning-foreground border-warning/40",
  hard: "bg-destructive/15 text-destructive border-destructive/30",
};

function timeAgo(iso: string) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  const days = Math.floor(diff / 86400);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  if (days < 7) return `${days}d ago`;
  return `${Math.floor(days / 7)}w ago`;
}

export function RecentQuizzesList() {
  return (
    <Card className="border-border">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Recent Quizzes</div>
            <h2 className="mt-1 font-display text-2xl">Picking up where you left off</h2>
          </div>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {recentQuizzes.map((q) => {
            const Icon = sourceIcon[q.source];
            return (
              <div
                key={q.id}
                className="group flex items-start gap-3 rounded-lg border border-border bg-card p-4 hover:border-primary/40 hover:bg-accent/40 transition"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground group-hover:text-primary">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-medium text-sm truncate">{q.title}</div>
                    {typeof q.score === "number" && (
                      <span className="text-xs font-mono text-muted-foreground">
                        {Math.round(q.score * 100)}%
                      </span>
                    )}
                  </div>
                  <div className="mt-1 truncate text-xs text-muted-foreground">{q.sourceName}</div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wide">
                      {sourceLabel[q.source]}
                    </Badge>
                    <Badge variant="outline" className={`text-[10px] uppercase tracking-wide ${diffStyle[q.difficulty]}`}>
                      {q.difficulty}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">{q.questionCount} questions</span>
                    <span className="ml-auto text-[10px] text-muted-foreground">{timeAgo(q.createdAt)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
