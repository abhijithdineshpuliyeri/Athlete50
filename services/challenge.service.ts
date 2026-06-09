import { addDays, differenceInCalendarDays } from "@/lib/dates";
import { prisma } from "@/lib/prisma";

export async function getCurrentChallenge(userId: string) {
  return prisma.challenge.findFirst({
    where: {
      userId,
      status: "ACTIVE",
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function startChallenge(userId: string) {
  const existing = await getCurrentChallenge(userId);

  if (existing) {
    return existing;
  }

  const startDate = new Date();

  return prisma.challenge.create({
    data: {
      userId,
      startDate,
      endDate: addDays(startDate, 49),
      currentDay: 1,
      status: "ACTIVE",
      completionRate: 0,
      streakCount: 0,
    },
  });
}

export function calculateChallengeDay(startDate: Date) {
  return Math.min(Math.max(differenceInCalendarDays(new Date(), startDate) + 1, 1), 50);
}
