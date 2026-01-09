import { z } from "zod";

export const idParamSchema = z.object({
  params: z.object({ id: z.coerce.number().int().positive() })
});

export const phoneSchema = z
  .string()
  .regex(/^\+?[1-9]\d{7,14}$/u, "Invalid phone number")
  .optional();
