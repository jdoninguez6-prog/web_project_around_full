
import { Router } from "express";
import { getAllCards } from "../controllers/cards.js";

const router = Router();

router.get("/", getAllCards);

export default router;
