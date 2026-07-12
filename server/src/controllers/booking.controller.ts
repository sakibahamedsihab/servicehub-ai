import { type Request, type Response } from "express";
import { bookingsCollection } from "../db/collections.js";
import { bookingSchema } from "../schemas/booking.schema.js";
import { ObjectId } from "mongodb";

// 1. Create Booking (Customer only)
export const createBooking = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const rawData = req.body;

    const finalBookingData = {
      ...rawData,
      customerId: userId,
      status: "pending",
    };

    const validationResult = bookingSchema.safeParse(finalBookingData);

    if (!validationResult.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validationResult.error.issues,
      });
      return;
    }

    const validData = validationResult.data;
    
    // Store with proper ObjectIds for relational integrity in MongoDB
    const bookingToInsert = {
      ...validData,
      serviceId: new ObjectId(validData.serviceId),
      customerId: new ObjectId(validData.customerId),
      vendorId: new ObjectId(validData.vendorId),
      createdAt: new Date(),
    };

    const result = await bookingsCollection.insertOne(bookingToInsert as any);
    res.status(201).json({
      success: true,
      message: "Booking requested successfully",
      data: { _id: result.insertedId, ...bookingToInsert },
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 2. Read Customer's Own Bookings (Customer only)
export const getMyBookings = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const bookings = await bookingsCollection.aggregate([
      { $match: { customerId: new ObjectId(userId) } },
      { $lookup: { from: "services", localField: "serviceId", foreignField: "_id", as: "service" } },
      { $unwind: { path: "$service", preserveNullAndEmptyArrays: true } },
      { $lookup: { from: "user", localField: "vendorId", foreignField: "_id", as: "vendor" } },
      { $unwind: { path: "$vendor", preserveNullAndEmptyArrays: true } }
    ]).toArray();
    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    console.error("Error fetching my bookings:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 3. Read Vendor's Bookings (Vendor only)
export const getVendorBookings = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const bookings = await bookingsCollection.aggregate([
      { $match: { vendorId: new ObjectId(userId) } },
      { $lookup: { from: "services", localField: "serviceId", foreignField: "_id", as: "service" } },
      { $unwind: { path: "$service", preserveNullAndEmptyArrays: true } },
      { $lookup: { from: "user", localField: "customerId", foreignField: "_id", as: "customer" } },
      { $unwind: { path: "$customer", preserveNullAndEmptyArrays: true } }
    ]).toArray();
    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    console.error("Error fetching vendor bookings:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 4. Update Booking Status (Vendor only)
export const updateBookingStatus = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const { status } = req.body;

    // Validate status transition (vendor can confirm, complete or reject pending)
    if (!["confirmed", "completed", "rejected"].includes(status)) {
      res.status(400).json({ success: false, message: "Invalid status transition for vendor" });
      return;
    }

    const result = await bookingsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { status } }
    );

    if (result.matchedCount === 0) {
      res.status(404).json({ success: false, message: "Booking not found" });
      return;
    }

    res.status(200).json({ success: true, message: `Booking status updated to ${status}` });
  } catch (error) {
    console.error("Error updating booking status:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 5. Cancel Booking (Customer / Vendor)
export const cancelBooking = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const result = await bookingsCollection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: "cancelled" } }
    );

    if (result.matchedCount === 0) {
      res.status(404).json({ success: false, message: "Booking not found" });
      return;
    }

    res.status(200).json({ success: true, message: "Booking cancelled successfully" });
  } catch (error) {
    console.error("Error cancelling booking:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
