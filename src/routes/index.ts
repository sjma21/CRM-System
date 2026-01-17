import { Router } from "express";
import { authRouter } from "./authRoutes";
import { leadRouter } from "./leadRoutes";
import { contactCompanyRouter } from "./contactCompanyRoutes";
import { dealPipelineRouter } from "./dealPipelineRoutes";
import { activityRouter } from "./activityRoutes";
import { reminderRouter } from "./reminderRoutes";
import { managerRouter } from "./managerRoutes";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/leads", leadRouter);
apiRouter.use("/", contactCompanyRouter);
apiRouter.use("/", dealPipelineRouter);
apiRouter.use("/activities", activityRouter);
apiRouter.use("/reminders", reminderRouter);
apiRouter.use("/manager", managerRouter);
