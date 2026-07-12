import { MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error("MONGO_URI environment variable is missing.");
  process.exit(1);
}

const client = new MongoClient(MONGO_URI);

async function seed() {
  try {
    await client.connect();
    console.log("Connected to MongoDB database.");
    const db = client.db("servicehub_db");

    const usersCol = db.collection("user");
    const sessionCol = db.collection("session");
    const accountCol = db.collection("account");
    const verificationCol = db.collection("verification");

    const vendorsCol = db.collection("vendor_profiles");
    const servicesCol = db.collection("services");
    const bookingsCol = db.collection("bookings");
    const availabilityCol = db.collection("availability");

    // Clean existing records
    await usersCol.deleteMany({});
    await sessionCol.deleteMany({});
    await accountCol.deleteMany({});
    await verificationCol.deleteMany({});
    await vendorsCol.deleteMany({});
    await servicesCol.deleteMany({});
    await bookingsCol.deleteMany({});
    await availabilityCol.deleteMany({});
    console.log("Cleared old database records.");

    // User ObjectIDs
    const adminUserId = new ObjectId("660000000000000000000001");
    const vendorUserId = new ObjectId("660000000000000000000002");
    const customerUserId = new ObjectId("660000000000000000000003");

    // Seed Users (configured with passwords encrypted or handled by Better Auth client)
    const mockUsers = [
      {
        _id: adminUserId,
        name: "App Administrator",
        email: "admin@servicehub.com",
        emailVerified: true,
        image: null,
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: vendorUserId,
        name: "FixIt Electrical Services",
        email: "vendor@servicehub.com",
        emailVerified: true,
        image: null,
        role: "vendor",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        _id: customerUserId,
        name: "Sakib Customer",
        email: "sakib@customer.com",
        emailVerified: true,
        image: null,
        role: "user",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    await usersCol.insertMany(mockUsers);
    console.log("Seeded default users (Admin, Vendor, Customer).");

    // Seed Vendor Profile
    const vendorProfileId = new ObjectId("660000000000000000000012");
    const mockVendorProfile = {
      _id: vendorProfileId,
      userId: vendorUserId,
      businessName: "FixIt Electrical & Repair LLC",
      phone: "+15550199",
      address: "45 Broadway, New York, NY",
      isVerified: true,
      verifiedAt: new Date(),
      createdAt: new Date(),
    };

    await vendorsCol.insertOne(mockVendorProfile);
    console.log("Seeded vendor profile.");

    // Seed Services
    const service1Id = new ObjectId("660000000000000000000021");
    const service2Id = new ObjectId("660000000000000000000022");
    const mockServices = [
      {
        _id: service1Id,
        title: "Smart Home Smart Hub Setup",
        category: "IT & Tech Support",
        price: 75,
        description:
          "Complete installation and synchronization of Google Home, Amazon Alexa, and smart switches.",
        vendorId: vendorUserId,
        isActive: true,
        createdAt: new Date(),
      },
      {
        _id: service2Id,
        title: "AC Central Duct Cleaning",
        category: "Appliance Repair",
        price: 120,
        description:
          "Professional cleaning of HVAC filters, ducts, and air quality restoration.",
        vendorId: vendorUserId,
        isActive: true,
        createdAt: new Date(),
      },
    ];

    await servicesCol.insertMany(mockServices);
    console.log("Seeded services.");

    // Seed Availability
    const today = new Date().toISOString().split("T")[0];
    const mockAvailability = {
      _id: new ObjectId(),
      vendorId: vendorUserId,
      date: today,
      slots: ["09:00 AM", "11:00 AM", "01:00 PM", "03:00 PM"],
      updatedAt: new Date(),
    };

    await availabilityCol.insertOne(mockAvailability);
    console.log(`Seeded vendor availability slots for date: ${today}`);

    // Seed Bookings
    const mockBooking = {
      _id: new ObjectId(),
      serviceId: service1Id,
      customerId: customerUserId,
      vendorId: vendorUserId,
      date: today,
      slot: "09:00 AM",
      status: "confirmed",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await bookingsCol.insertOne(mockBooking);
    console.log("Seeded mock booking transaction.");

    console.log("Database seeding completed successfully.");
  } catch (error) {
    console.error("Database seeding failed:", error);
  } finally {
    await client.close();
  }
}

seed();
