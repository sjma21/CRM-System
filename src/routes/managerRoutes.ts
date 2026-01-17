import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";
import { managerDashboardController, teamPerformanceController } from "../controllers/managerController";

export const managerRouter = Router();

managerRouter.use(authMiddleware);
managerRouter.use(roleMiddleware(UserRole.SALES_MANAGER, UserRole.ADMIN));
managerRouter.get("/dashboard", managerDashboardController);
managerRouter.get("/team-performance", teamPerformanceController);
