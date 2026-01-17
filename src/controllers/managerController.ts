import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { getManagerDashboard, getTeamPerformance } from "../services/reports/managerReportService";

export const managerDashboardController = asyncHandler(async (req: Request, res: Response) => {
  const data = await getManagerDashboard(req.user?.team ?? null);
  res.status(200).json(data);
});

export const teamPerformanceController = asyncHandler(async (req: Request, res: Response) => {
  const data = await getTeamPerformance(req.user?.team ?? null);
  res.status(200).json(data);
});
