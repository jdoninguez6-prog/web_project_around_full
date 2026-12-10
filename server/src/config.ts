import "dotenv/config";

// Reads a required setting from .env and stops the server if it is missing.
const required = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Falta la variable de entorno ${name} en el archivo .env`);
  }
  return value;
};

export const JWT_SECRET = required("JWT_SECRET");
export const MONGO_URL = required("MONGO_URL");
export const CLIENT_ORIGIN = required("CLIENT_ORIGIN");
export const PORT = Number(process.env.PORT ?? 3001);