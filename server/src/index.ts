import express, { type Request, type Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/mongo.js";
import { serviceRoutes } from "./routes/service.route.js";
import { bookingRoutes } from "./routes/booking.route.js";
import { availabilityRoutes } from "./routes/availability.route.js";
import { vendorRoutes } from "./routes/vendor.route.js";
import { adminRoutes } from "./routes/admin.route.js";
import { uploadRoutes } from "./routes/upload.route.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Basic routes
app.get("/", (req: Request, res: Response) => {
  res.send("ServiceHub API is running perfectly!");
});

app.use("/api/services", serviceRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/vendors", vendorRoutes); // Matches /api/vendors/profile and /api/vendors/:id
app.use("/api/admin", adminRoutes); // Matches admin dashboard routes
app.use("/api/uploads", uploadRoutes); // Matches upload endpoints
app.use("/api", availabilityRoutes); // Matches /api/vendors/:vendorId/availability and /api/services/:id/slots

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
  });
});
