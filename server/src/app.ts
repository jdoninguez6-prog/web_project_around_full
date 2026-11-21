
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import usersRouter from "./routes/users.js";
import cardsRouter from "./routes/cards.js";

const app = express();
const PORT = 3001;

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// Temporary current-user middleware for Sprint 14 testing.
app.use((_req, _res, next) => {

  next();
});

app.get("/", (_req, res) => {
  res.send("Servidor Around Express funcionando");
});

app.use("/users", usersRouter);
app.use("/cards", cardsRouter);

app.use((_req, res) => {
  res.status(404).json({ message: "Recurso solicitado no encontrado" });
});

mongoose
  .connect("mongodb://127.0.0.1:27017/aroundb")
  .then(() => {
    console.log("Conectado a MongoDB");
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en el puerto ${PORT}`);
    });
  })
  .catch((error: unknown) => {
    console.error("Error al conectar a MongoDB:", error);
  });
