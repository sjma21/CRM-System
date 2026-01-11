import { UserRole } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { HttpError } from "../../utils/httpError";
import { canManageLead } from "../leads/leadAccess";

type Actor = { id: number; role: UserRole; team: string | null };

export const createActivity = async (actor: Actor, payload: any) => {
  const lead = await prisma.lead.findUnique({ where: { id: payload.leadId }, include: { owner: true } });
  if (!lead) throw new HttpError(404, "Lead not found");
  if (!canManageLead(actor, lead.ownerId, lead.owner.team)) throw new HttpError(403, "Forbidden");

  return prisma.activity.create({ data: { ...payload, userId: actor.id } });
};

export const listActivities = async (actor: Actor, leadId?: number) => {
  const where: any = {};
  if (leadId) where.leadId = leadId;
  if (actor.role === "SALES_REP") where.userId = actor.id;
  if (actor.role === "SALES_MANAGER") where.user = { team: actor.team ?? undefined };

  return prisma.activity.findMany({ where, orderBy: { createdAt: "desc" } });
};
