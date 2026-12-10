import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { CLIENT_ORIGIN, MONGO_URL, PORT } from "./config.js";
import { createUser, login } from "./controllers/users.js";
import auth from "./middleware/auth.js";
import errorHandler from "./middleware/error-handler.js";
import { signinLimiter, signupLimiter } from "./middleware/limiters.js";
import usersRouter from "./routes/users.js";
import cardsRouter from "./routes/cards.js";

const app = express();

// The hosting platform sits in front of the app as a proxy.
app.set("trust proxy", 1);

// CLIENT_ORIGIN can hold one address or several separated by commas.
app.use(
  cors({
    origin: CLIENT_ORIGIN.split(",").map((origin) => origin.trim()),
  }),
);

app.use(express.json());

// Status route: always the same answer, no database and no token.
app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Open routes: they are the ones that hand out the token.
app.post("/signup", signupLimiter, createUser);
app.post("/signin", signinLimiter, login);

// Everything below needs a valid token.
app.use(auth);

app.use("/users", usersRouter);
app.use("/cards", cardsRouter);

app.use((_req, res) => {
  res.status(404).json({ message: "Recurso solicitado no encontrado" });
});

app.use(errorHandler);

mongoose
  .connect(MONGO_URL, { maxPoolSize: 10 })
  .then(() => {
    console.log("Conectado a MongoDB");
  })
  .catch((error: unknown) => {
    console.error("Error al conectar a MongoDB:", error);
  });

// On Vercel the platform starts the app itself, so we only listen locally.
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
  });
}

export default app;