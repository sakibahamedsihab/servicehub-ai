import { z } from "zod";

export const vendorProfileSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  phone: z.string().min(11, "Valid phone number is required"),
  address: z.string().min(5, "Address is required"),
  userId: z.string(), // কোন ইউজারের ভেন্ডর প্রোফাইল তার রেফারেন্স
});

export type VendorProfileInput = z.infer<typeof vendorProfileSchema>;
