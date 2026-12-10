import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config.js";

const unauthorized = (res: Response) => {
  res.status(401).json({ message: "Se requiere autorizaci\u00f3n" });
};

export default function auth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  // The header must look like: Authorization: Bearer <token>
  if (!header || !header.startsWith("Bearer ")) {
    unauthorized(res);
    return;
  }

  const token = header.slice("Bearer ".length).trim();
  if (!token) {
    unauthorized(res);
    return;
  }

  try {
    // jwt.verify throws if the token is invalid or expired.
    const payload = jwt.verify(token, JWT_SECRET);

    if (typeof payload === "string" || typeof payload._id !== "string") {
      unauthorized(res);
      return;
    }

    req.user = payload as { _id: string };
    next();
  } catch {
    unauthorized(res);
  }
}