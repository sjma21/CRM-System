import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import { createActivitySchema } from "../validators/activityValidators";
import { createActivityController, listActivitiesController } from "../controllers/activityController";

export const activityRouter = Router();

activityRouter.use(authMiddleware);
activityRouter.post("/", validate(createActivitySchema), createActivityController);
activityRouter.get("/", listActivitiesController);
