import { z } from "zod";

export const createServiceSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters long"),
  price: z.number().nonnegative("Price cannot be negative"),
  category: z.string().min(1, "Category is required"),
  description: z.string().optional(), // ডেসক্রিপশন না দিলেও চলবে
});

// TypeScript টাইপ এক্সট্র্যাক্ট করা
export type CreateServiceInput = z.infer<typeof createServiceSchema>;
