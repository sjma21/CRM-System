import { Router } from "express";
import {
  assignLeadController,
  createLeadController,
  deleteLeadController,
  getLeadController,
  listLeadsController,
  updateLeadController
} from "../controllers/leadController";
import { authMiddleware } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import { assignLeadSchema, createLeadSchema, listLeadsSchema, updateLeadSchema } from "../validators/leadValidators";
import { idParamSchema } from "../validators/common";

export const leadRouter = Router();

leadRouter.use(authMiddleware);
leadRouter.post("/", validate(createLeadSchema), createLeadController);
leadRouter.get("/", validate(listLeadsSchema), listLeadsController);
leadRouter.get("/:id", validate(idParamSchema), getLeadController);
leadRouter.put("/:id", validate(updateLeadSchema), updateLeadController);
leadRouter.delete("/:id", validate(idParamSchema), deleteLeadController);
leadRouter.patch("/:id/assign", validate(assignLeadSchema), assignLeadController);
