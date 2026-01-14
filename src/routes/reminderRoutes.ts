import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import { idParamSchema } from "../validators/common";
import { createReminderSchema } from "../validators/reminderValidators";
import { completeReminderController, createReminderController, getRemindersController } from "../controllers/reminderController";

export const reminderRouter = Router();

reminderRouter.use(authMiddleware);
reminderRouter.post("/", validate(createReminderSchema), createReminderController);
reminderRouter.get("/", getRemindersController);
reminderRouter.patch("/:id/complete", validate(idParamSchema), completeReminderController);
