import { Router } from "express";
import { UserRole } from "@prisma/client";
import { authMiddleware } from "../middleware/authMiddleware";
import { roleMiddleware } from "../middleware/roleMiddleware";
import { listAuditLogsController } from "../controllers/auditController";

export const auditRouter = Router();

auditRouter.use(authMiddleware);
auditRouter.use(roleMiddleware(UserRole.ADMIN));
auditRouter.get("/", listAuditLogsController);
