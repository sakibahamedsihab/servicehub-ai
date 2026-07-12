import { db } from "../config/mongo.js";

export const usersCollection = db.collection("users");
export const vendorsCollection = db.collection("vendor_profiles");
export const servicesCollection = db.collection("services");
export const bookingsCollection = db.collection("bookings");
export const availabilityCollection = db.collection("availability");
