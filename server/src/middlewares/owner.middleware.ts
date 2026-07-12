import { type Request, type Response, type NextFunction } from "express";
import { servicesCollection, bookingsCollection } from "../db/collections.js";
import { ObjectId } from "mongodb";

export const checkServiceOwner = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const user = (req as any).user;
  const id = req.params.id as string;

  try {
    const service = await servicesCollection.findOne({ _id: new ObjectId(id) });
    if (!service) {
      res.status(404).json({ success: false, message: "Service not found" });
      return;
    }

    // Check if the service vendorId matches the logged-in vendor's ID
    if (service.vendorId.toString() !== user.id) {
      res.status(403).json({ success: false, message: "Forbidden: You do not own this service" });
      return;
    }

    next();
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const checkBookingOwner = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const user = (req as any).user;
  const id = req.params.id as string;

  try {
    const booking = await bookingsCollection.findOne({ _id: new ObjectId(id) });
    if (!booking) {
      res.status(404).json({ success: false, message: "Booking not found" });
      return;
    }

    // Vendor or Customer associated with the booking is allowed
    if (booking.vendorId.toString() !== user.id && booking.customerId.toString() !== user.id) {
      res.status(403).json({ success: false, message: "Forbidden: You are not authorized for this booking" });
      return;
    }

    next();
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
