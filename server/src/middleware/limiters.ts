import { rateLimit } from "express-rate-limit";

// POST /signin: 10 attempts every 15 minutes per address.
export const signinLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    message: "Demasiados intentos de inicio de sesi\u00f3n. Int\u00e9ntalo m\u00e1s tarde.",
  },
});

// POST /signup: 5 accounts per hour per address.
export const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    message: "Demasiados registros desde esta direcci\u00f3n. Int\u00e9ntalo m\u00e1s tarde.",
  },
});