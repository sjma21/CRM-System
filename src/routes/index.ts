import { Router } from "express";
import { authRouter } from "./authRoutes";
import { leadRouter } from "./leadRoutes";
import { contactCompanyRouter } from "./contactCompanyRoutes";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/leads", leadRouter);
apiRouter.use("/", contactCompanyRouter);
