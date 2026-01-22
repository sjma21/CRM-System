import { z } from "zod";

export const createDealSchema = z.object({
  body: z.object({
    leadId: z.number().int().positive(),
    title: z.string().min(1),
    value: z.number().positive(),
    currency: z.string().length(3).default("USD"),
    stageId: z.number().int().positive(),
    probability: z.number().int().min(0).max(100).optional(),
    expectedCloseDate: z.string().datetime().optional(),
    ownerId: z.number().int().positive().optional()
  })
});

export const listDealsSchema = z.object({
  query: z.object({
    stageId: z.coerce.number().int().positive().optional(),
    ownerId: z.coerce.number().int().positive().optional(),
    highValue: z.enum(["true", "false"]).optional(),
    search: z.string().optional(),
    from: z.string().datetime().optional(),
    to: z.string().datetime().optional()
  })
});

export const updateDealSchema = z.object({
  params: z.object({ id: z.coerce.number().int().positive() }),
  body: createDealSchema.shape.body.partial()
});

export const updateDealStageSchema = z.object({
  params: z.object({ id: z.coerce.number().int().positive() }),
  body: z.object({ stageId: z.number().int().positive() })
});

export const createStageSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    order: z.number().int().positive(),
    probability: z.number().int().min(0).max(100),
    isClosed: z.boolean().optional()
  })
});

export const updateStageSchema = z.object({
  params: z.object({ id: z.coerce.number().int().positive() }),
  body: createStageSchema.shape.body.partial()
});
