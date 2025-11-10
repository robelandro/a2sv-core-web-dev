import { z } from "zod";

export const mealSchema = z.object({
  createdAt: z.iso.datetime(),
  name: z.string(),
  avatar: z.url(),
  rating: z.string(),
  open: z.boolean(),
  logo: z.url(),
});

export type MealSchemaT = z.infer<typeof mealSchema>;
