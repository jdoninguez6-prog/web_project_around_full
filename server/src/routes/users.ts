import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  getCurrentUser,
  updateUser,
  updateUserAvatar,
} from "../controllers/users.js";

const router = Router();

// Current user routes
router.get("/me", getCurrentUser);
router.patch("/me", updateUser);
router.patch("/me/avatar", updateUserAvatar);

// General user routes (sign-up now lives in POST /signup)
router.get("/", getAllUsers);
router.get("/:userId", getUserById);

export default router;