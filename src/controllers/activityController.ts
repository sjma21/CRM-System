import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { createActivity, listActivities } from "../services/activities/activityService";

export const createActivityController = asyncHandler(async (req: Request, res: Response) => {
  const activity = await createActivity(req.user as any, req.body);
  res.status(201).json(activity);
});

export const listActivitiesController = asyncHandler(async (req: Request, res: Response) => {
  const leadId = req.query.leadId ? Number(req.query.leadId) : undefined;
  const activities = await listActivities(req.user as any, leadId);
  res.status(200).json(activities);
});
