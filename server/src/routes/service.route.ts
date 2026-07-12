import { Router } from "express";
import {
  createService,
  deleteService,
  getAllServices,
  getSingleService,
  updateService,
} from "../controllers/service.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import { requireRole } from "../middlewares/role.middleware.js";
import { checkServiceOwner } from "../middlewares/owner.middleware.js";

const router = Router();

// Public routes
router.get("/", getAllServices);
router.get("/:id", getSingleService);

// Protected routes (Vendor only)
router.post("/", verifyToken, requireRole(["vendor"]), createService);
router.patch("/:id", verifyToken, requireRole(["vendor"]), checkServiceOwner, updateService);
router.delete("/:id", verifyToken, requireRole(["vendor"]), checkServiceOwner, deleteService);

export const serviceRoutes = router;
