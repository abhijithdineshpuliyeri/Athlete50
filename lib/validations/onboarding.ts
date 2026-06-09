import { FitnessLevel, PrimaryGoal } from "@prisma/client";
import { z } from "zod";

export const onboardingInputSchema = z.object({
  heightCm: z.coerce.number().positive().max(300).nullable(),
  startingWeightKg: z.coerce.number().positive().max(500).nullable(),
  goalWeightKg: z.coerce.number().positive().max(500).nullable(),
  fitnessLevel: z.nativeEnum(FitnessLevel),
  primaryGoal: z.nativeEnum(PrimaryGoal),
});
