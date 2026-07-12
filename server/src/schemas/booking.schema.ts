import { z } from "zod";

export const bookingSchema = z.object({
  serviceId: z.string(),
  customerId: z.string(),
  vendorId: z.string(),
  date: z.string(), // 'YYYY-MM-DD' ফরম্যাটে ডেট
  status: z
    .enum(["pending", "confirmed", "completed", "cancelled"])
    .default("pending"),
});

export type BookingInput = z.infer<typeof bookingSchema>;
