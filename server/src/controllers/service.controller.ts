import { type Request, type Response } from "express";
import { servicesCollection } from "../db/collections.js";
import { createServiceSchema } from "../schemas/service.schema.js";
import { ObjectId } from "mongodb";

export const createService = async (req: Request, res: Response) => {
  try {
    const rawData = req.body;

    const validationResult = createServiceSchema.safeParse(rawData);

    if (!validationResult.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validationResult.error.issues,
      });
      return;
    }

    const validData = validationResult.data;
    const vendorId = (req as any).user.id;

    // Attach vendorId and other default service fields
    const finalServiceData = {
      ...validData,
      vendorId: new ObjectId(vendorId),
      isActive: true,
      createdAt: new Date(),
    };

    const result = await servicesCollection.insertOne(finalServiceData as any);

    res.status(201).json({
      success: true,
      message: "Service created successfully!",
      data: {
        _id: result.insertedId,
        ...finalServiceData,
      },
    });
  } catch (error) {
    console.error("Error creating service:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getAllServices = async (req: Request, res: Response) => {
  try {
    const services = await servicesCollection.find().toArray();

    res.status(200).json({
      success: true,
      message: "Services fetched successfully",
      data: services,
    });
  } catch (error) {
    console.error("Error fetching services:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getSingleService = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const query = { _id: new ObjectId(id) };

    const service = await servicesCollection.findOne(query);

    if (!service) {
      res.status(404).json({
        success: false,
        message: "Service not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Service fetched successfully",
      data: service,
    });
  } catch (error) {
    console.error("Error fetching single service:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const updateService = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const updatedData = req.body;

    const filter = { _id: new ObjectId(id) };

    const updateDoc = {
      $set: updatedData,
    };

    const result = await servicesCollection.updateOne(filter, updateDoc);

    if (result.matchedCount === 0) {
      res.status(404).json({
        success: false,
        message: "Service not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Service updated successfully!",
    });
  } catch (error) {
    console.error("Error updating service:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const deleteService = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const query = { _id: new ObjectId(id) };

    const result = await servicesCollection.deleteOne(query);

    if (result.deletedCount === 0) {
      res.status(404).json({
        success: false,
        message: "Service not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Service deleted successfully!",
    });
  } catch (error) {
    console.error("Error deleting service:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
