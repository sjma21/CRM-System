import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { completeReminder, createReminder, getReminders } from "../services/reminders/reminderService";

export const createReminderController = asyncHandler(async (req: Request, res: Response) => {
  const reminder = await createReminder(req.user as any, req.body);
  res.status(201).json(reminder);
});

export const getRemindersController = asyncHandler(async (req: Request, res: Response) => {
  const reminders = await getReminders(req.user as any);
  res.status(200).json(reminders);
});

export const completeReminderController = asyncHandler(async (req: Request, res: Response) => {
  const reminder = await completeReminder(req.user as any, Number(req.params.id));
  res.status(200).json(reminder);
});
