import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers["authorization"];
  const token = authHeader?.split(" ")[1];
  if (!token) {
    res.status(401).json({ message: "No token provided" });
    return;
  }

  const publicKey = process.env.AUTH_JWT_KEY;
  try {
    const decoded = jwt.decode(token!, publicKey!);

    if (decoded?.sub) {
      req.userId = decoded.sub;
      next();
    }
  } catch (e) {
    console.log("inside catch", e);
    res.status(403).json({ message: "Error while decoding" });
  }
}
