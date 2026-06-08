import { createFileRoute } from "@tanstack/react-router";
import { SpacedRepetitionCard } from "@/features/dashboard/SpacedRepetitionCard";
import { StreakCalendar } from "@/features/dashboard/StreakCalendar";
import { RecentQuizzesList } from "@/features/dashboard/RecentQuizzesList";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard · Quiz Muse" },
      { name: "description", content: "Your spaced-repetition queue, learning streak, and recent quizzes." },
      { property: "og:title", content: "Dashboard · Quiz Muse" },
      { property: "og:description", content: "Your spaced-repetition queue, learning streak, and recent quizzes." },
    ],
  }),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8 space-y-6">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Good morning</div>
        <h1 className="mt-1 font-display text-4xl text-foreground">Your learning, at a glance.</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <SpacedRepetitionCard />
        </div>
        <div className="lg:col-span-3">
          <StreakCalendar />
        </div>
      </div>

      <RecentQuizzesList />
    </div>
  );
}
