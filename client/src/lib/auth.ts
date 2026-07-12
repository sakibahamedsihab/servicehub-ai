import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { clientPromise } from "./mongo.js";
import { admin, jwt } from "better-auth/plugins";

export const auth = betterAuth({
  database: mongodbAdapter(clientPromise),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    admin(),
    jwt(),
  ],
});
