import { z } from "zod";

export const createReminderSchema = z.object({
  body: z.object({
    userId: z.number().int().positive().optional(),
    leadId: z.number().int().positive(),
    dueAt: z.string().datetime()
  })
});
