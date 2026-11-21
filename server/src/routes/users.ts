
import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  getCurrentUser,
  updateUser,
  updateUserAvatar,
} from "../controllers/users.js";

const router = Router();

// Current user routes
router.get("/me", getCurrentUser);
router.patch("/me", updateUser);
router.patch("/me/avatar", updateUserAvatar);

// General user routes
router.get("/", getAllUsers);
router.post("/", createUser);
router.get("/:userId", getUserById);

export default router;
