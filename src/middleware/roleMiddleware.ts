import { UserRole } from "@prisma/client";
import { NextFunction, Request, Response } from "express";
import { HttpError } from "../utils/httpError";

export const roleMiddleware = (...allowed: UserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new HttpError(401, "Unauthorized");
    }

    if (!allowed.includes(req.user.role)) {
      throw new HttpError(403, "Forbidden");
    }

    next();
  };
};
