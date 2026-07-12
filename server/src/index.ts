import express, { type Request, type Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/mongo.js";
import { serviceRoutes } from "./routes/service.route.js";
import { bookingRoutes } from "./routes/booking.route.js";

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

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
  });
});
