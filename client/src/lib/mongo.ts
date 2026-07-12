import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;
if (!uri) {
  throw new Error("MONGO_URI environment variable is missing in client env");
}

export const client = new MongoClient(uri);
export const clientPromise = client.connect();
export const db = client.db("servicehub_app");
