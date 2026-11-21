import type { Request, Response } from "express";
import Card from "../models/card.js";

export const getAllCards = async (_req: Request, res: Response) => {
  try {
    const cards = await Card.find({});
    res.json(cards);
  } catch (error) {
    console.error("getAllCards error:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
