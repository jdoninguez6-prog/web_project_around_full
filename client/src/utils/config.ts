// Address of our own server. Comes from the .env file (VITE_API_URL).
export const API_URL: string =
  import.meta.env.VITE_API_URL ?? "http://localhost:3001";