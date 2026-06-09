import { redirect } from "next/navigation";
import { Activity, Brain, CalendarCheck, Camera, Dumbbell, Salad, Trophy } from "lucide-react";
import { auth } from "@/lib/auth";
import { getCurrentChallenge, calculateChallengeDay } from "@/services/challenge.service";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const metrics = [
  { label: "Check-In", value: "Ready", icon: CalendarCheck, color: "text-primary" },
  { label: "Workout", value: "0 logged", icon: Dumbbell, color: "text-secondary" },
  { label: "Nutrition", value: "0 meals", icon: Salad, color: "text-primary" },
  { label: "Photos", value: "Private", icon: Camera, color: "text-secondary" },
];

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const challenge = await getCurrentChallenge(session.user.id);
  const challengeDay = challenge ? calculateChallengeDay(challenge.startDate) : 1;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <section className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="text-3xl">Day {challengeDay} Command Center</CardTitle>
            <CardDescription>
              Phase 1 foundation is ready for the daily 50-day challenge workflow.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-3 rounded-full bg-white/10">
              <div
                className="h-3 rounded-full bg-primary shadow-glow"
                style={{ width: `${Math.max((challengeDay / 50) * 100, 2)}%` }}
              />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-surface p-4">
                <p className="text-sm text-muted">Challenge</p>
                <p className="text-2xl font-black text-white">{challenge?.status ?? "ACTIVE"}</p>
              </div>
              <div className="rounded-lg bg-surface p-4">
                <p className="text-sm text-muted">Streak</p>
                <p className="text-2xl font-black text-white">{challenge?.streakCount ?? 0}</p>
              </div>
              <div className="rounded-lg bg-surface p-4">
                <p className="text-sm text-muted">Completion</p>
                <p className="text-2xl font-black text-white">{Math.round(challenge?.completionRate ?? 0)}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI Daily Insight</CardTitle>
            <CardDescription>Coach context layer prepared for Phase 6.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-3 rounded-lg bg-primary/10 p-4 text-primary">
              <Brain className="mt-0.5 h-5 w-5" />
              <p className="text-sm leading-6">
                Establish your baseline today: check in, log your first workout, and capture starting metrics.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardContent className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/5">
                <metric.icon className={`h-5 w-5 ${metric.color}`} />
              </div>
              <div>
                <p className="text-sm text-muted">{metric.label}</p>
                <p className="text-xl font-bold text-white">{metric.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Foundation Checklist</CardTitle>
            <CardDescription>Phase 1 production primitives now exist.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {["Auth.js session flow", "Prisma domain schema", "Protected dashboard shell", "Onboarding challenge initialization"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg bg-surface p-3">
                <Trophy className="h-4 w-4 text-primary" />
                <span className="text-sm text-white">{item}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Training Surface</CardTitle>
            <CardDescription>Workout, running, nutrition, progress, and analytics routes are stubbed for Phase 2+.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 rounded-lg bg-secondary/10 p-4 text-secondary">
              <Activity className="h-5 w-5" />
              <p className="text-sm">The architecture is ready for real logging workflows without changing the shell.</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
