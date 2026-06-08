import { useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { generateStreakData } from "@/services/mockData";
import { Flame } from "lucide-react";

function bucket(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count === 0) return 0;
  if (count <= 1) return 1;
  if (count <= 3) return 2;
  if (count <= 5) return 3;
  return 4;
}

const bucketClass: Record<number, string> = {
  0: "bg-streak-0",
  1: "bg-streak-1",
  2: "bg-streak-2",
  3: "bg-streak-3",
  4: "bg-streak-4",
};

export function StreakCalendar() {
  const days = useMemo(() => generateStreakData(), []);

  const { weeks, total, streak } = useMemo(() => {
    // Pad to start of week (Sunday = 0)
    const first = new Date(days[0].date + "T00:00:00Z");
    const padStart = first.getUTCDay();
    const padded = [
      ...Array.from({ length: padStart }, () => null as null | typeof days[0]),
      ...days,
    ];
    const weeks: (typeof days[0] | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      weeks.push(padded.slice(i, i + 7));
    }
    const total = days.reduce((s, d) => s + d.count, 0);
    // current streak
    let streak = 0;
    for (let i = days.length - 1; i >= 0; i--) {
      if (days[i].count > 0) streak++;
      else break;
    }
    return { weeks, total, streak };
  }, [days]);

  const monthLabels = useMemo(() => {
    const labels: { idx: number; label: string }[] = [];
    let lastMonth = -1;
    weeks.forEach((w, idx) => {
      const firstDay = w.find((d) => d);
      if (!firstDay) return;
      const m = new Date(firstDay.date + "T00:00:00Z").getUTCMonth();
      if (m !== lastMonth) {
        labels.push({ idx, label: new Date(firstDay.date + "T00:00:00Z").toLocaleString("en", { month: "short" }) });
        lastMonth = m;
      }
    });
    return labels;
  }, [weeks]);

  return (
    <Card className="border-border">
      <CardContent className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
              <Flame className="h-3.5 w-3.5" />
              Learning Streak
            </div>
            <div className="mt-3 flex items-baseline gap-4">
              <div>
                <span className="font-display text-4xl text-foreground">{streak}</span>
                <span className="ml-2 text-sm text-muted-foreground">day streak</span>
              </div>
              <div>
                <span className="font-display text-4xl text-foreground">{total}</span>
                <span className="ml-2 text-sm text-muted-foreground">sessions / year</span>
              </div>
            </div>
          </div>
        </div>

        <TooltipProvider delayDuration={50}>
          <div className="mt-6 overflow-x-auto pb-2">
            <div className="inline-block min-w-full">
              <div className="flex gap-[3px] pl-7 mb-1">
                {weeks.map((_, i) => {
                  const label = monthLabels.find((m) => m.idx === i);
                  return (
                    <div key={i} className="w-[11px] text-[10px] text-muted-foreground">
                      {label ? label.label : ""}
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-[3px]">
                <div className="flex flex-col gap-[3px] pr-1 text-[10px] text-muted-foreground">
                  <div className="h-[11px]" />
                  <div className="h-[11px]">M</div>
                  <div className="h-[11px]" />
                  <div className="h-[11px]">W</div>
                  <div className="h-[11px]" />
                  <div className="h-[11px]">F</div>
                  <div className="h-[11px]" />
                </div>
                {weeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {Array.from({ length: 7 }).map((_, di) => {
                      const day = week[di];
                      if (!day) return <div key={di} className="h-[11px] w-[11px]" />;
                      const b = bucket(day.count);
                      return (
                        <Tooltip key={di}>
                          <TooltipTrigger asChild>
                            <div
                              className={`h-[11px] w-[11px] rounded-[2px] ${bucketClass[b]} ring-0 hover:ring-1 hover:ring-primary transition`}
                            />
                          </TooltipTrigger>
                          <TooltipContent side="top" className="text-xs">
                            <strong>{day.count}</strong> session{day.count === 1 ? "" : "s"} · {day.date}
                          </TooltipContent>
                        </Tooltip>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
                Less
                {[0, 1, 2, 3, 4].map((b) => (
                  <span key={b} className={`h-[11px] w-[11px] rounded-[2px] ${bucketClass[b]}`} />
                ))}
                More
              </div>
            </div>
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
