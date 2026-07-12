import { type Request, type Response } from "express";
import { vendorsCollection, servicesCollection, bookingsCollection } from "../db/collections.js";
import { ObjectId } from "mongodb";

// 1. Get all vendors (Admin only)
export const getAdminVendors = async (req: Request, res: Response) => {
  try {
    const vendors = await vendorsCollection.find().toArray();
    res.status(200).json({ success: true, data: vendors });
  } catch (error) {
    console.error("Error fetching vendors for admin:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 2. Toggle vendor verification status (Admin only)
export const verifyVendor = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const { isVerified } = req.body;

    if (typeof isVerified !== "boolean") {
      res.status(400).json({ success: false, message: "isVerified (boolean) field is required" });
      return;
    }

    const result = await vendorsCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          isVerified,
          verifiedAt: isVerified ? new Date() : null,
        },
      }
    );

    if (result.matchedCount === 0) {
      res.status(404).json({ success: false, message: "Vendor profile not found" });
      return;
    }

    res.status(200).json({
      success: true,
      message: `Vendor verification status updated to ${isVerified}`,
    });
  } catch (error) {
    console.error("Error verifying vendor:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// 3. Retrieve system analytics and counts (Admin only)
export const getAdminStats = async (req: Request, res: Response) => {
  try {
    const totalVendors = await vendorsCollection.countDocuments();
    const totalServices = await servicesCollection.countDocuments();
    const totalBookings = await bookingsCollection.countDocuments();

    // Booking counts grouped by status
    const bookingStatusAggregate = await bookingsCollection
      .aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ])
      .toArray();

    const bookingStats = {
      pending: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
      rejected: 0,
    };

    bookingStatusAggregate.forEach((group) => {
      if (group._id in bookingStats) {
        (bookingStats as any)[group._id] = group.count;
      }
    });

    res.status(200).json({
      success: true,
      data: {
        totalVendors,
        totalServices,
        totalBookings,
        bookingStats,
      },
    });
  } catch (error) {
    console.error("Error gathering admin statistics:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
