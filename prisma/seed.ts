import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.achievement.createMany({
    data: [
      {
        key: "day-one",
        title: "Day One",
        description: "Started the ATHLETE50 challenge.",
        icon: "Flame",
        category: "challenge",
        conditionType: "challenge_started",
        conditionValue: 1,
        points: 10,
      },
      {
        key: "seven-day-streak",
        title: "7-Day Streak",
        description: "Completed seven daily check-ins in a row.",
        icon: "CalendarCheck",
        category: "streak",
        conditionType: "streak_days",
        conditionValue: 7,
        points: 50,
      },
      {
        key: "halfway-there",
        title: "Halfway There",
        description: "Reached day 25 of the challenge.",
        icon: "Trophy",
        category: "milestone",
        conditionType: "challenge_day",
        conditionValue: 25,
        points: 100,
      },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
