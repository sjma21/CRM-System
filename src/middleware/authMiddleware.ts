import { NextFunction, Request, Response } from "express";
import { verifyToken } from "../utils/jwt";
import { HttpError } from "../utils/httpError";

export const authMiddleware = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    throw new HttpError(401, "Missing or invalid authorization token");
  }

  const token = authHeader.split(" ")[1];
  const payload = verifyToken(token);

  req.user = {
    id: payload.id,
    role: payload.role as any,
    team: payload.team,
    email: payload.email
  };

  next();
};
