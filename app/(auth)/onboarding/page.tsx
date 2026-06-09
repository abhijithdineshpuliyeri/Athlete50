import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { onboardingInputSchema } from "@/lib/validations/onboarding";
import { startChallenge } from "@/services/challenge.service";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function nullableNumber(value: FormDataEntryValue | null) {
  return value === null || value === "" ? null : value;
}

export default async function OnboardingPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  if (session.user.onboardingComplete) {
    redirect("/dashboard");
  }

  async function completeOnboarding(formData: FormData) {
    "use server";

    const activeSession = await auth();

    if (!activeSession?.user?.id) {
      redirect("/login");
    }

    const parsed = onboardingInputSchema.parse({
      heightCm: nullableNumber(formData.get("heightCm")),
      startingWeightKg: nullableNumber(formData.get("startingWeightKg")),
      goalWeightKg: nullableNumber(formData.get("goalWeightKg")),
      fitnessLevel: formData.get("fitnessLevel"),
      primaryGoal: formData.get("primaryGoal"),
    });

    await prisma.profile.upsert({
      where: { userId: activeSession.user.id },
      create: {
        userId: activeSession.user.id,
        heightCm: parsed.heightCm,
        startingWeightKg: parsed.startingWeightKg,
        currentWeightKg: parsed.startingWeightKg,
        goalWeightKg: parsed.goalWeightKg,
        fitnessLevel: parsed.fitnessLevel,
        primaryGoal: parsed.primaryGoal,
      },
      update: {
        heightCm: parsed.heightCm,
        startingWeightKg: parsed.startingWeightKg,
        currentWeightKg: parsed.startingWeightKg,
        goalWeightKg: parsed.goalWeightKg,
        fitnessLevel: parsed.fitnessLevel,
        primaryGoal: parsed.primaryGoal,
      },
    });

    await startChallenge(activeSession.user.id);

    await prisma.user.update({
      where: { id: activeSession.user.id },
      data: { onboardingComplete: true },
    });

    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen px-6 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-2xl">Build Your Athlete Profile</CardTitle>
            <CardDescription>Phase 1 captures enough context to initialize your 50-day challenge.</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={completeOnboarding} className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="heightCm">Height, cm</Label>
                <Input id="heightCm" name="heightCm" type="number" min="0" step="0.1" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="startingWeightKg">Starting weight, kg</Label>
                <Input id="startingWeightKg" name="startingWeightKg" type="number" min="0" step="0.1" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="goalWeightKg">Goal weight, kg</Label>
                <Input id="goalWeightKg" name="goalWeightKg" type="number" min="0" step="0.1" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fitnessLevel">Fitness level</Label>
                <select
                  id="fitnessLevel"
                  name="fitnessLevel"
                  className="h-11 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white"
                >
                  <option value="BEGINNER">Beginner</option>
                  <option value="INTERMEDIATE">Intermediate</option>
                  <option value="ADVANCED">Advanced</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="primaryGoal">Primary goal</Label>
                <select
                  id="primaryGoal"
                  name="primaryGoal"
                  className="h-11 w-full rounded-lg border border-white/10 bg-white/5 px-3 text-sm text-white"
                >
                  <option value="GENERAL_FITNESS">General fitness</option>
                  <option value="FAT_LOSS">Fat loss</option>
                  <option value="MUSCLE_GAIN">Muscle gain</option>
                  <option value="ENDURANCE">Endurance</option>
                  <option value="RECOMPOSITION">Recomposition</option>
                </select>
              </div>
              <Button className="mt-2 md:col-span-2" type="submit">
                Initialize Challenge
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
