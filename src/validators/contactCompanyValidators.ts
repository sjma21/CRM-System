import { z } from "zod";
import { phoneSchema } from "./common";

export const createContactSchema = z.object({
  body: z.object({
    leadId: z.number().int().positive(),
    name: z.string().min(1),
    email: z.string().email().optional(),
    phone: phoneSchema,
    title: z.string().optional()
  })
});

export const createCompanySchema = z.object({
  body: z.object({
    name: z.string().min(1),
    website: z.string().url().optional(),
    industry: z.string().optional(),
    size: z.number().int().positive().optional(),
    address: z.string().optional()
  })
});
