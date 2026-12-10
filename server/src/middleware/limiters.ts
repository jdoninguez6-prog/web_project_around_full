import { rateLimit } from "express-rate-limit";

// Each route has its own window and its own limit.
export const signinLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Demasiados intentos de inicio de sesi\u00f3n. Int\u00e9ntalo m\u00e1s tarde." },
});

export const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Demasiados registros desde esta direcci\u00f3n. Int\u00e9ntalo m\u00e1s tarde." },
});