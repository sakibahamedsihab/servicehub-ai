import { type Request, type Response } from "express";
import { vendorsCollection } from "../db/collections.js";
import { vendorProfileSchema } from "../schemas/vendor.schema.js";
import { ObjectId } from "mongodb";

// Create or update vendor profile (Vendor only)
export const upsertVendorProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const rawData = { ...req.body, userId };

    const validationResult = vendorProfileSchema.safeParse(rawData);
    if (!validationResult.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validationResult.error.issues,
      });
      return;
    }

    const { businessName, phone, address } = validationResult.data;

    await vendorsCollection.updateOne(
      { userId: new ObjectId(userId) },
      {
        $set: {
          businessName,
          phone,
          address,
          isVerified: false, // Requires admin verification
          updatedAt: new Date(),
        },
      },
      { upsert: true }
    );

    res.status(200).json({
      success: true,
      message: "Vendor profile updated successfully",
      data: { userId, businessName, phone, address, isVerified: false },
    });
  } catch (error) {
    console.error("Error upserting vendor profile:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Retrieve a vendor profile by userId
export const getVendorProfile = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const profile = await vendorsCollection.findOne({ userId: new ObjectId(id) });

    if (!profile) {
      res.status(404).json({ success: false, message: "Vendor profile not found" });
      return;
    }

    res.status(200).json({ success: true, data: profile });
  } catch (error) {
    console.error("Error fetching vendor profile:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Retrieve all vendor profiles
export const getAllVendorProfiles = async (req: Request, res: Response) => {
  try {
    const profiles = await vendorsCollection.find().toArray();
    res.status(200).json({ success: true, data: profiles });
  } catch (error) {
    console.error("Error fetching vendor profiles:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
