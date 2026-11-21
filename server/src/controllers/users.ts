
import type { Request, Response } from "express";
import mongoose from "mongoose";
import User from "../models/user.js";

export const getAllUsers = async (_req: Request, res: Response) => {
  try {
    const users = await User.find({});
    res.json(users);
  } catch (error) {
    console.error("getAllUsers error:", error);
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
  } catch (error) {
    if (error instanceof mongoose.Error.CastError) {
      res.status(400).json({ message: "ID de usuario no válido" });
      return;
    }

    console.error("getUserById error:", error);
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
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      res.status(400).json({ message: "Datos de usuario no válidos" });
      return;
    }

    console.error("createUser error:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const getCurrentUser = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404).json({ message: "Usuario no encontrado" });
      return;
    }

    res.json(user);
  } catch (error) {
    console.error("getCurrentUser error:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        name: req.body.name,
        about: req.body.about,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!user) {
      res.status(404).json({ message: "Usuario no encontrado" });
      return;
    }

    res.json(user);
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      res.status(400).json({ message: "Datos de usuario no válidos" });
      return;
    }

    console.error("updateUser error:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const updateUserAvatar = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { avatar: req.body.avatar },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!user) {
      res.status(404).json({ message: "Usuario no encontrado" });
      return;
    }

    res.json(user);
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      res.status(400).json({ message: "URL de avatar no válida" });
      return;
    }

    console.error("updateUserAvatar error:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
