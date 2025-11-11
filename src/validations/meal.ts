import { z } from "zod";

export const mealSchema = z.object({
  name: z.string().nonempty({ message: "Food Name is required" }),
  image: z.url({ message: "Invalid URL for Food Image" }),
  rating: z.number().min(1).max(5),
  price: z.number().min(1, { message: "Price must be a positive number" }),
  restaurant: z.optional(
    z.object({
      name: z.string().nonempty({ message: "Restaurant Name is required" }),
      logo: z.url({ message: "Invalid URL for Restaurant Logo" }),
      isOpen: z.boolean(),
    })
  ),
});

export type MealSchemaT = z.infer<typeof mealSchema>;
