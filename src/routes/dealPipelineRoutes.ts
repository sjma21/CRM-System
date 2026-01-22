import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";
import { UserRole } from "@prisma/client";
import { validate } from "../middleware/validate";
import { idParamSchema } from "../validators/common";
import { createDealSchema, createStageSchema, listDealsSchema, updateDealSchema, updateDealStageSchema, updateStageSchema } from "../validators/dealPipelineValidators";
import {
  createDealController,
  createStageController,
  deleteDealController,
  deleteStageController,
  getDealController,
  listDealsController,
  listStagesController,
  updateDealController,
  updateDealStageController,
  updateStageController
} from "../controllers/dealPipelineController";

export const dealPipelineRouter = Router();

dealPipelineRouter.use(authMiddleware);

dealPipelineRouter.post("/deals", validate(createDealSchema), createDealController);
dealPipelineRouter.get("/deals", validate(listDealsSchema), listDealsController);
dealPipelineRouter.get("/deals/:id", validate(idParamSchema), getDealController);
dealPipelineRouter.put("/deals/:id", validate(updateDealSchema), updateDealController);
dealPipelineRouter.patch("/deals/:id/stage", validate(updateDealStageSchema), updateDealStageController);
dealPipelineRouter.delete("/deals/:id", validate(idParamSchema), deleteDealController);

dealPipelineRouter.post("/pipeline-stages", roleMiddleware(UserRole.ADMIN), validate(createStageSchema), createStageController);
dealPipelineRouter.get("/pipeline-stages", listStagesController);
dealPipelineRouter.put("/pipeline-stages/:id", roleMiddleware(UserRole.ADMIN), validate(updateStageSchema), updateStageController);
dealPipelineRouter.delete("/pipeline-stages/:id", roleMiddleware(UserRole.ADMIN), validate(idParamSchema), deleteStageController);
