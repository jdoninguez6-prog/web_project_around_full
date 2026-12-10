import type { NextFunction, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/user.js";
import { JWT_SECRET } from "../config.js";

const MIN_PASSWORD_LENGTH = 8;

type UserLike = {
  _id: { toString(): string };
  name?: string | null | undefined;
  about?: string | null | undefined;
  avatar?: string | null | undefined;
  email?: string | null | undefined;
};

// What anyone can see about a person (no email, never the hash).
const toPublicUser = (user: UserLike) => ({
  _id: user._id.toString(),
  name: user.name,
  about: user.about,
  avatar: user.avatar,
});

// What only the owner of the account can see.
const toPrivateUser = (user: UserLike) => ({
  ...toPublicUser(user),
  email: user.email,
});

const isDuplicateKeyError = (error: unknown) =>
  typeof error === "object" && error !== null && "code" in error && error.code === 11000;

const readCredentials = (body: unknown) => {
  const data = (body ?? {}) as Record<string, unknown>;
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const password = typeof data.password === "string" ? data.password : "";
  return { data, email, password };
};

// POST /signup
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  const { data, email, password } = readCredentials(req.body);

  // 1. Both fields are required (checked before touching the database).
  if (!email || !password) {
    res.status(400).json({ message: "El correo y la contrase\u00f1a son obligatorios" });
    return;
  }

  // 2. Length is checked on the password as it arrived, before hashing.
  if (password.length < MIN_PASSWORD_LENGTH) {
    res.status(400).json({ message: "La contrase\u00f1a debe tener al menos 8 caracteres" });
    return;
  }

  try {
    const hash = await bcrypt.hash(password, 10);

    const fields: Record<string, unknown> = { email, password: hash };
    if (data.name !== undefined) fields.name = data.name;
    if (data.about !== undefined) fields.about = data.about;
    if (data.avatar !== undefined) fields.avatar = data.avatar;

    const user = await User.create(fields);
    res.status(201).json(toPrivateUser(user));
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      res.status(409).json({ message: "Ya existe una cuenta con este correo" });
      return;
    }
    if (error instanceof mongoose.Error.ValidationError) {
      res.status(400).json({ message: "Datos de usuario no v\u00e1lidos" });
      return;
    }
    next(error);
  }
};

// POST /signin
export const login = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = readCredentials(req.body);

  if (!email || !password) {
    res.status(400).json({ message: "El correo y la contrase\u00f1a son obligatorios" });
    return;
  }

  try {
    // The hash is hidden by default (select: false), so we ask for it here.
    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    const matches = user ? await bcrypt.compare(password, user.password) : false;

    // Same answer for "no such email" and "wrong password".
    if (!user || !matches) {
      res.status(401).json({ message: "Correo o contrase\u00f1a incorrectos" });
      return;
    }

    const token = jwt.sign({ _id: user._id.toString() }, JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: toPrivateUser(user) });
  } catch (error) {
    next(error);
  }
};

// GET /users
export const getAllUsers = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.find({});
    res.json(users.map(toPublicUser));
  } catch (error) {
    next(error);
  }
};

// GET /users/:userId
export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      res.status(404).json({ message: "ID de usuario no encontrado" });
      return;
    }

    // The email is only shown to its owner.
    const isMe = req.user?._id === user._id.toString();
    res.json(isMe ? toPrivateUser(user) : toPublicUser(user));
  } catch (error) {
    if (error instanceof mongoose.Error.CastError) {
      res.status(400).json({ message: "ID de usuario no v\u00e1lido" });
      return;
    }
    next(error);
  }
};

// GET /users/me
export const getCurrentUser = async (req: Request, res: Response, next: NextFunction) => {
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

    res.json(toPrivateUser(user));
  } catch (error) {
    next(error);
  }
};

// PATCH /users/me
export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    // Always the logged-in user: nobody can edit someone else's profile.
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name: req.body?.name, about: req.body?.about },
      { new: true, runValidators: true },
    );

    if (!user) {
      res.status(404).json({ message: "Usuario no encontrado" });
      return;
    }

    res.json(toPrivateUser(user));
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      res.status(400).json({ message: "Datos de usuario no v\u00e1lidos" });
      return;
    }
    next(error);
  }
};

// PATCH /users/me/avatar
export const updateUserAvatar = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Usuario no identificado" });
      return;
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { avatar: req.body?.avatar },
      { new: true, runValidators: true },
    );

    if (!user) {
      res.status(404).json({ message: "Usuario no encontrado" });
      return;
    }

    res.json(toPrivateUser(user));
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      res.status(400).json({ message: "URL de avatar no v\u00e1lida" });
      return;
    }
    next(error);
  }
};