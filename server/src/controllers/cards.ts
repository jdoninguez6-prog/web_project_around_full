
import type { Request, Response } from "express";
import mongoose from "mongoose";
import Card from "../models/card.js";

export const getAllCards = async (_req: Request, res: Response) => {
  try {
    const cards = await Card.find({})
      .populate(["owner", "likes"]);

    res.json(cards);
  } catch (error) {
    console.error("getAllCards error:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const createCard = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    const card = await Card.create({
      name: req.body.name,
      link: req.body.link,
      owner: req.user._id,
    });

    await card.populate(["owner", "likes"]);

    res.status(201).json(card);
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      res.status(400).json({ message: "Datos de tarjeta no válidos" });
      return;
    }

    console.error("createCard error:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const deleteCard = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    const card = await Card.findById(req.params.cardId);

    if (!card) {
      res.status(404).json({ message: "Tarjeta no encontrada" });
      return;
    }

    if (card.owner.toString() !== req.user._id) {
      res.status(403).json({
        message: "No puedes eliminar una tarjeta que no te pertenece",
      });
      return;
    }

    await Card.findByIdAndDelete(req.params.cardId);

    res.json({ message: "Tarjeta eliminada correctamente" });
  } catch (error) {
    if (error instanceof mongoose.Error.CastError) {
      res.status(400).json({ message: "ID de tarjeta no válido" });
      return;
    }

    console.error("deleteCard error:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const addLike = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    const card = await Card.findByIdAndUpdate(
      req.params.cardId,
      { $addToSet: { likes: req.user._id } },
      { new: true },
    ).populate(["owner", "likes"]);

    if (!card) {
      res.status(404).json({ message: "Tarjeta no encontrada" });
      return;
    }

    res.json(card);
  } catch (error) {
    if (error instanceof mongoose.Error.CastError) {
      res.status(400).json({ message: "ID de tarjeta no válido" });
      return;
    }

    console.error("addLike error:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const removeLike = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    const card = await Card.findByIdAndUpdate(
      req.params.cardId,
      { $pull: { likes: req.user._id } },
      { new: true },
    ).populate(["owner", "likes"]);

    if (!card) {
      res.status(404).json({ message: "Tarjeta no encontrada" });
      return;
    }

    res.json(card);
  } catch (error) {
    if (error instanceof mongoose.Error.CastError) {
      res.status(400).json({ message: "ID de tarjeta no válido" });
      return;
    }

    console.error("removeLike error:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
