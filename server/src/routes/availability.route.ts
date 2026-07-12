import { Router } from "express";
import {
  setAvailability,
  getVendorAvailability,
  getServiceSlots,
} from "../controllers/availability.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";

const router = Router();

// Manage vendor availability schedule
router.post(
  "/vendors/:vendorId/availability",
  verifyToken,
  requireRole(["vendor"]),
  setAvailability
);

router.get("/vendors/:vendorId/availability", getVendorAvailability);

// Retrieve available slots for a service on a given date (Public)
router.get("/services/:id/slots", getServiceSlots);

export const availabilityRoutes = router;
