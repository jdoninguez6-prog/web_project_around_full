import type { NextFunction, Request, Response } from "express";

// Central error handler: anything a controller does not handle ends up here.
// Express knows it is an error handler because it has 4 parameters.
export default function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
) {
  // Invalid JSON in the request body.
  if (typeof err === "object" && err !== null && "type" in err && err.type === "entity.parse.failed") {
    res.status(400).json({ message: "JSON no v\u00e1lido" });
    return;
  }

  console.error(err);
  res.status(500).json({ message: "Error interno del servidor" });
}