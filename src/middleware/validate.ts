import { ZodTypeAny } from "zod";
import { NextFunction, Request, Response } from "express";

export const validate = (schema: ZodTypeAny) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const parsed = await schema.safeParseAsync({
      body: req.body,
      params: req.params,
      query: req.query
    });

    if (!parsed.success) {
      return res.status(422).json({
        message: "Validation failed",
        errors: parsed.error.flatten()
      });
    }

    next();
  };
};
