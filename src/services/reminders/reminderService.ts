import { ReminderStatus, UserRole } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { HttpError } from "../../utils/httpError";
import { reminderQueue } from "./reminderQueue";

type Actor = { id: number; role: UserRole; team: string | null };

export const createReminder = async (actor: Actor, payload: any) => {
  const dueAt = new Date(payload.dueAt);
  if (dueAt <= new Date()) throw new HttpError(422, "Reminder dueAt must be in the future");

  const reminder = await prisma.reminder.create({
    data: {
      userId: payload.userId ?? actor.id,
      leadId: payload.leadId,
      dueAt,
      status: ReminderStatus.PENDING
    }
  });

  await reminderQueue.add(
    "reminder_due",
    { reminderId: reminder.id },
    { delay: Math.max(dueAt.getTime() - Date.now(), 0), removeOnComplete: true }
  );

  return reminder;
};

export const getReminders = async (actor: Actor) => {
  const now = new Date();
  await prisma.reminder.updateMany({
    where: { status: ReminderStatus.PENDING, dueAt: { lt: now } },
    data: { status: ReminderStatus.OVERDUE }
  });

  if (actor.role === "ADMIN") return prisma.reminder.findMany({ include: { lead: true, user: true } });
  if (actor.role === "SALES_MANAGER") {
    return prisma.reminder.findMany({ where: { user: { team: actor.team ?? undefined } }, include: { lead: true, user: true } });
  }

  return prisma.reminder.findMany({ where: { userId: actor.id }, include: { lead: true, user: true } });
};

export const completeReminder = async (actor: Actor, id: number) => {
  const reminder = await prisma.reminder.findUnique({ where: { id }, include: { user: true } });
  if (!reminder) throw new HttpError(404, "Reminder not found");

  if (actor.role === "SALES_REP" && reminder.userId !== actor.id) throw new HttpError(403, "Forbidden");
  if (actor.role === "SALES_MANAGER" && reminder.user.team !== actor.team) throw new HttpError(403, "Forbidden");

  return prisma.reminder.update({ where: { id }, data: { status: ReminderStatus.COMPLETED } });
};
