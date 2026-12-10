import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import Card from "../models/card.js";

// When a card shows its owner and likes, only public profile fields go out.
const PUBLIC_USER_FIELDS = "name about avatar";
const CARD_POPULATE = [
  { path: "owner", select: PUBLIC_USER_FIELDS },
  { path: "likes", select: PUBLIC_USER_FIELDS },
];

// GET /cards: only my cards, newest first.
export const getAllCards = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    const cards = await Card.find({ owner: req.user._id })
      .sort({ createdAt: -1 })
      .populate(CARD_POPULATE);

    res.json(cards);
  } catch (error) {
    next(error);
  }
};

// POST /cards
export const createCard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    const card = await Card.create({
      name: req.body?.name,
      link: req.body?.link,
      owner: req.user._id,
    });

    await card.populate(CARD_POPULATE);
    res.status(201).json(card);
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      res.status(400).json({ message: "Datos de tarjeta no v\u00e1lidos" });
      return;
    }
    next(error);
  }
};

// Finds the card and checks it belongs to the user.
// Order matters: first 404 (does it exist?), then 403 (is it yours?).
const findOwnCard = async (req: Request, res: Response) => {
  if (!req.user) {
    res.status(401).json({ message: "Usuario no identificado" });
    return null;
  }

  const card = await Card.findById(req.params.cardId);

  if (!card) {
    res.status(404).json({ message: "Tarjeta no encontrada" });
    return null;
  }

  if (card.owner.toString() !== req.user._id) {
    res.status(403).json({ message: "Esta tarjeta no te pertenece" });
    return null;
  }

  return card;
};

const handleCardError = (error: unknown, res: Response, next: NextFunction) => {
  if (error instanceof mongoose.Error.CastError) {
    res.status(400).json({ message: "ID de tarjeta no v\u00e1lido" });
    return;
  }
  next(error);
};

// DELETE /cards/:cardId
export const deleteCard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const card = await findOwnCard(req, res);
    if (!card) return;

    await card.deleteOne();
    res.json({ message: "Tarjeta eliminada correctamente" });
  } catch (error) {
    handleCardError(error, res, next);
  }
};

// PUT /cards/:cardId/likes
export const addLike = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const card = await findOwnCard(req, res);
    if (!card || !req.user) return;

    const updated = await Card.findByIdAndUpdate(
      card._id,
      { $addToSet: { likes: req.user._id } },
      { new: true },
    ).populate(CARD_POPULATE);

    res.json(updated);
  } catch (error) {
    handleCardError(error, res, next);
  }
};

// DELETE /cards/:cardId/likes
export const removeLike = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const card = await findOwnCard(req, res);
    if (!card || !req.user) return;

    const updated = await Card.findByIdAndUpdate(
      card._id,
      { $pull: { likes: req.user._id } },
      { new: true },
    ).populate(CARD_POPULATE);

    res.json(updated);
  } catch (error) {
    handleCardError(error, res, next);
  }
};