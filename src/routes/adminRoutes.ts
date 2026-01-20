import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";
import { adminStatsController, adminUsersController, updateAdminUserStatusController } from "../controllers/adminController";
import { validate } from "../middleware/validate";
import { updateUserStatusSchema } from "../validators/adminValidators";

export const adminRouter = Router();

adminRouter.use(authMiddleware);
adminRouter.use(roleMiddleware(UserRole.ADMIN));
adminRouter.get("/stats", adminStatsController);
adminRouter.get("/users", adminUsersController);
adminRouter.patch("/users/:id/status", validate(updateUserStatusSchema), updateAdminUserStatusController);
