import { type Request, type Response } from "express";
import { availabilityCollection, bookingsCollection, servicesCollection } from "../db/collections.js";
import { availabilitySchema } from "../schemas/availability.schema.js";
import { generateSlots } from "../utils/generateSlots.js";
import { ObjectId } from "mongodb";

// 1. Set or Update Availability (Vendor only)
export const setAvailability = async (req: Request, res: Response) => {
  try {
    const vendorId = req.params.vendorId as string;
    const userId = (req as any).user.id;

    // Ownership check
    if (vendorId !== userId) {
      res.status(403).json({ success: false, message: "Forbidden: You can only set your own availability" });
      return;
    }

    const rawData = { ...req.body, vendorId };
    const validationResult = availabilitySchema.safeParse(rawData);

    if (!validationResult.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validationResult.error.issues,
      });
      return;
    }

    const { date, slots } = validationResult.data;

    // Upsert the availability document for that specific vendor and date
    const result = await availabilityCollection.updateOne(
      { vendorId: new ObjectId(vendorId), date },
      {
        $set: {
          slots,
          updatedAt: new Date(),
        },
      },
      { upsert: true }
    );

    res.status(200).json({
      success: true,
      message: "Availability configured successfully",
      data: { vendorId, date, slots },
    });
  } catch (error) {
    console.error("Error setting availability:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 2. Fetch Availability list for a Vendor
export const getVendorAvailability = async (req: Request, res: Response) => {
  try {
    const vendorId = req.params.vendorId as string;
    const availability = await availabilityCollection
      .find({ vendorId: new ObjectId(vendorId) })
      .toArray();

    res.status(200).json({ success: true, data: availability });
  } catch (error) {
    console.error("Error fetching vendor availability:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 3. Get bookable slots for a service on a specific date (Public)
export const getServiceSlots = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string; // serviceId
    const { date } = req.query; // 'YYYY-MM-DD' query param

    if (!date || typeof date !== "string") {
      res.status(400).json({ success: false, message: "Query parameter 'date' is required in YYYY-MM-DD format" });
      return;
    }

    // A. Find the service
    const service = await servicesCollection.findOne({ _id: new ObjectId(id) });
    if (!service) {
      res.status(404).json({ success: false, message: "Service not found" });
      return;
    }

    // B. Get availability for the vendor on that date
    const availability = await availabilityCollection.findOne({
      vendorId: new ObjectId(service.vendorId),
      date,
    });

    if (!availability) {
      // If no availability document exists for this date, no slots are available
      res.status(200).json({ success: true, slots: [] });
      return;
    }

    // C. Get active bookings for this vendor/date
    const bookings = await bookingsCollection
      .find({
        vendorId: new ObjectId(service.vendorId),
        date,
        status: { $nin: ["cancelled", "rejected"] },
      })
      .toArray();

    const bookedSlots = bookings.map((b) => b.slot);

    // D. Compute slot status
    const computedSlots = generateSlots(availability.slots, bookedSlots);

    res.status(200).json({
      success: true,
      slots: computedSlots,
    });
  } catch (error) {
    console.error("Error calculating slots:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
