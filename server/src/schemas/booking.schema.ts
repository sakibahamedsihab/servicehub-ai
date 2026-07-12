import { z } from "zod";

export const bookingSchema = z.object({
  serviceId: z.string(),
  customerId: z.string(),
  vendorId: z.string(),
  date: z.string(), // 'YYYY-MM-DD' format
  slot: z.string().min(1, "Time slot is required"), // e.g. "10:00 AM"
  status: z
    .enum(["pending", "confirmed", "completed", "cancelled"])
    .default("pending"),
});

export type BookingInput = z.infer<typeof bookingSchema>;
