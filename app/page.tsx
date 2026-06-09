import Link from "next/link";
import { ArrowRight, Activity, Brain, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const pillars = [
  { icon: Activity, label: "Training", value: "50-day structure" },
  { icon: Brain, label: "AI Coach", value: "Contextual guidance" },
  { icon: Trophy, label: "Progress", value: "Streaks and wins" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col">
        <nav className="flex items-center justify-between">
          <div className="text-xl font-black tracking-[0.22em] text-white">ATHLETE50</div>
          <Button asChild size="sm">
            <Link href="/login">Enter Platform</Link>
          </Button>
        </nav>

        <section className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-5 inline-flex rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              Midnight Athlete Foundation
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.98] text-white md:text-7xl">
              ATHLETE50
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
              A premium AI-powered fitness transformation platform built around a focused 50-day challenge.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/register">
                  Start Challenge
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link href="/dashboard">View Dashboard</Link>
              </Button>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 shadow-glow">
            <div className="rounded-xl border border-white/10 bg-card p-5">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">Challenge Day</p>
                  <p className="text-5xl font-black text-white">01</p>
                </div>
                <div className="rounded-full bg-primary px-4 py-2 text-sm font-bold text-black">
                  ACTIVE
                </div>
              </div>
              <div className="space-y-4">
                {pillars.map((pillar) => (
                  <div key={pillar.label} className="flex items-center gap-4 rounded-lg bg-surface p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/12 text-primary">
                      <pillar.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{pillar.label}</p>
                      <p className="text-sm text-muted">{pillar.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
