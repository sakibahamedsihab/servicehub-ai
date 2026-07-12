import { Router } from "express";
import {
  getAdminVendors,
  verifyVendor,
  getAdminStats,
} from "../controllers/admin.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";

const router = Router();

// Secure all admin routes to verifyToken and requireRole('admin')
router.use(verifyToken, requireRole(["admin"]));

router.get("/vendors", getAdminVendors);
router.patch("/vendors/:id/verify", verifyVendor);
router.get("/stats", getAdminStats);

export const adminRoutes = router;
