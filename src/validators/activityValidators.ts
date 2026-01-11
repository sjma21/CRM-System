import { z } from "zod";

export const createActivitySchema = z.object({
  body: z.object({
    leadId: z.number().int().positive(),
    type: z.enum(["CALL", "EMAIL", "MEETING", "WHATSAPP", "NOTE"]),
    summary: z.string().min(1),
    nextAction: z.string().optional()
  })
});
