import Link from "next/link";
import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { Flame, Plus } from "lucide-react";
import { auth } from "@/lib/auth";
import { dashboardNav } from "@/config/nav";
import { Button } from "@/components/ui/button";

export async function DashboardShell({ children }: { children: ReactNode }) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  if (!session.user.onboardingComplete) {
    redirect("/onboarding");
  }

  return (
    <div className="min-h-screen">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-white/10 bg-surface/80 p-5 backdrop-blur-xl lg:block">
        <Link href="/dashboard" className="mb-8 block text-xl font-black tracking-[0.22em] text-white">
          ATHLETE50
        </Link>
        <nav className="space-y-1">
          {dashboardNav.slice(0, 11).map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition hover:bg-white/5 hover:text-white"
            >
              <item.icon className="h-4 w-4" />
              {item.title}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-background/78 px-5 py-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted">Midnight Athlete</p>
              <h1 className="text-xl font-bold text-white">Welcome, {session?.user?.name ?? "Athlete"}</h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-lg border border-primary/20 bg-primary/10 px-3 py-2 text-sm font-semibold text-primary sm:flex">
                <Flame className="h-4 w-4" />
                Day 1
              </div>
              <Button size="sm">
                <Plus className="h-4 w-4" />
                Quick Add
              </Button>
            </div>
          </div>
        </header>
        <main className="px-5 py-6">{children}</main>
      </div>
    </div>
  );
}
