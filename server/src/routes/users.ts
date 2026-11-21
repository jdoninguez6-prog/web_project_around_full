
import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
} from "../controllers/users.js";

const router = Router();

router.get("/", getAllUsers);
router.post("/", createUser);
router.get("/:userId", getUserById);

export default router;
