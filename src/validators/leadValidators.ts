import { z } from "zod";
import { phoneSchema } from "./common";

const leadBody = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email().optional(),
  phone: phoneSchema,
  source: z.string().min(1),
  company: z.string().optional(),
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "LOST", "WON"]).optional(),
  ownerId: z.number().int().positive().optional(),
  score: z.number().int().min(0).max(100).optional(),
  notes: z.string().optional()
});

export const createLeadSchema = z.object({ body: leadBody });

export const updateLeadSchema = z.object({
  params: z.object({ id: z.coerce.number().int().positive() }),
  body: leadBody.partial()
});

export const assignLeadSchema = z.object({
  params: z.object({ id: z.coerce.number().int().positive() }),
  body: z.object({ ownerId: z.number().int().positive() })
});

export const listLeadsSchema = z.object({
  query: z.object({
    source: z.string().optional(),
    ownerId: z.coerce.number().int().positive().optional(),
    status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "LOST", "WON"]).optional(),
    search: z.string().optional(),
    from: z.string().datetime().optional(),
    to: z.string().datetime().optional()
  })
});
