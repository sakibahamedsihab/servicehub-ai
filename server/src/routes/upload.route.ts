import { Router } from "express";
import { getUploadSignature } from "../controllers/upload.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Retrieve mock signature for uploads (Vendor/User authenticated check)
router.get("/signature", verifyToken, getUploadSignature);

export const uploadRoutes = router;
