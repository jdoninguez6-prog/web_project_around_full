
import { Router } from "express";
import {
  getAllCards,
  createCard,
  deleteCard,
  addLike,
  removeLike,
} from "../controllers/cards.js";

const router = Router();

router.get("/", getAllCards);
router.post("/", createCard);

router.delete("/:cardId", deleteCard);

router.put("/:cardId/likes", addLike);
router.delete("/:cardId/likes", removeLike);

export default router;
