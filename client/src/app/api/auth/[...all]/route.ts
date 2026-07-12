import { auth } from "@/lib/auth";
import { toNextJSHandler } from "better-auth/next";

const handler = toNextJSHandler(auth);

export { handler as GET, handler as POST };
