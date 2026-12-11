import type { NextFunction, Request, Response } from "express";

// Central error handler: every unexpected error ends here.
const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  // If a reply already started, let Express close the connection.
  if (res.headersSent) {
    next(err);
    return;
  }

  // The request body was not valid JSON.
  if (
    typeof err === "object" &&
    err !== null &&
    "type" in err &&
    err.type === "entity.parse.failed"
  ) {
    res.status(400).json({ message: "El cuerpo de la petici\u00f3n no es un JSON v\u00e1lido" });
    return;
  }

  // Details only go to the server logs, never to the client.
  console.error(err);
  res.status(500).json({ message: "Ha ocurrido un error en el servidor" });
};

export default errorHandler;