import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { getAdminStats, getAdminUsers, toggleUserStatus } from "../services/admin/adminService";

export const adminStatsController = asyncHandler(async (_req: Request, res: Response) => {
  const stats = await getAdminStats();
  res.status(200).json(stats);
});

export const adminUsersController = asyncHandler(async (_req: Request, res: Response) => {
  const users = await getAdminUsers();
  res.status(200).json(users);
});

export const updateAdminUserStatusController = asyncHandler(async (req: Request, res: Response) => {
  const user = await toggleUserStatus(req.user!.id, Number(req.params.id), req.body.isActive);
  res.status(200).json(user);
});
