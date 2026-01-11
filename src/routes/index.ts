import { Router } from "express";
import { authRouter } from "./authRoutes";
import { leadRouter } from "./leadRoutes";
import { contactCompanyRouter } from "./contactCompanyRoutes";
import { dealPipelineRouter } from "./dealPipelineRoutes";
import { activityRouter } from "./activityRoutes";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/leads", leadRouter);
apiRouter.use("/", contactCompanyRouter);
apiRouter.use("/", dealPipelineRouter);
apiRouter.use("/activities", activityRouter);
