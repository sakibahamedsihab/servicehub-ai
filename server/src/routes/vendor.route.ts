import { Router } from "express";
import {
  upsertVendorProfile,
  getVendorProfile,
  getAllVendorProfiles,
} from "../controllers/vendor.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";

const router = Router();

// Public route to view all vendors or a specific vendor profile
router.get("/", getAllVendorProfiles);
router.get("/:id", getVendorProfile);

// Protected route to update vendor profile details (Vendor only)
router.post("/profile", verifyToken, requireRole(["vendor"]), upsertVendorProfile);

export const vendorRoutes = router;
