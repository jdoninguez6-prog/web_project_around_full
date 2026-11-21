
import type { Request, Response } from "express";
import User from "../models/user.js";

export const getAllUsers = async (_req: Request, res: Response) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch {
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      res.status(404).json({ message: "ID de usuario no encontrado" });
      return;
    }

    res.json(user);
  } catch {
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await User.create({
      name: req.body.name,
      about: req.body.about,
      avatar: req.body.avatar,
    });

    res.status(201).json(user);
  } catch {
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
