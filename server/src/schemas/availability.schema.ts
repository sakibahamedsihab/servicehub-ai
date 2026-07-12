import { z } from "zod";

export const availabilitySchema = z.object({
  vendorId: z.string(),
  date: z.string(),
  slots: z.array(z.string()).min(1, "At least one slot must be provided"), // যেমন: ["10:00 AM", "02:00 PM"]
});

export type AvailabilityInput = z.infer<typeof availabilitySchema>;
