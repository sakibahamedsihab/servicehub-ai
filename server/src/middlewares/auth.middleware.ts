import { type Request, type Response, type NextFunction } from "express";
import * as jose from "jose";
import dotenv from "dotenv";

dotenv.config();

const JWKS_URL = process.env.JWKS_URL || "http://localhost:3000/api/auth/jwks";

let JWKS: any;
try {
  JWKS = jose.createRemoteJWKSet(new URL(JWKS_URL));
} catch (error) {
  console.error("Failed to initialize JWKS remote set:", error);
}

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ success: false, message: "Unauthorized: Missing token" });
    return;
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    res.status(401).json({ success: false, message: "Unauthorized: Invalid token format" });
    return;
  }
  console.log("Verifying token:", token);
  try {
    // We fetch the session from Next.js Better Auth using the Bearer token
    // This correctly verifies the session string, bypassing the need for JWTs.
    const response = await fetch("http://localhost:3000/api/auth/get-session", {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    if (!response.ok) {
      res.status(401).json({ success: false, message: "Unauthorized: Invalid token" });
      return;
    }

    const sessionData = await response.json();
    if (!sessionData || !sessionData.user) {
      res.status(401).json({ success: false, message: "Unauthorized: Invalid token" });
      return;
    }

    (req as any).user = {
      id: sessionData.user.id,
      role: sessionData.user.role || "user",
      email: sessionData.user.email,
    };
    next();
  } catch (error) {
    console.error("Token verification failed:", error);
    res.status(401).json({ success: false, message: "Unauthorized: Invalid token" });
    return;
  }
};
