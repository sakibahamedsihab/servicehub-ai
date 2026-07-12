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
  try {
    if (!JWKS) {
      JWKS = jose.createRemoteJWKSet(new URL(JWKS_URL));
    }
    const { payload } = await jose.jwtVerify(token, JWKS as any);
    
    (req as any).user = {
      id: payload.sub as string,
      role: (payload.role as string) || "user",
      email: payload.email as string,
    };
    next();
  } catch (error) {
    console.error("Token verification failed:", error);
    res.status(401).json({ success: false, message: "Unauthorized: Invalid token" });
    return;
  }
};
