import express from "express";
import {
  createBooking,
  getMyBookings,
  getVendorBookings,
  updateBookingStatus,
  cancelBooking,
} from "../controllers/booking.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { checkBookingOwner } from "../middlewares/owner.middleware.js";

const router = express.Router();

// Apply auth to all booking routes
router.use(verifyToken);

// Customer endpoints
router.post("/", requireRole(["user", "customer"]), createBooking);
router.get("/my", requireRole(["user", "customer"]), getMyBookings);

// Vendor endpoints
router.get("/vendor", requireRole(["vendor"]), getVendorBookings);
router.patch("/:id/status", requireRole(["vendor"]), checkBookingOwner, updateBookingStatus);

// Cancellation endpoint (Vendor or Customer check via checkBookingOwner)
router.patch("/:id/cancel", checkBookingOwner, cancelBooking);

export const bookingRoutes = router;
