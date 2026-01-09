import { Prisma, UserRole } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { HttpError } from "../../utils/httpError";
import { createAuditLog } from "../audit/auditService";
import { canManageLead } from "./leadAccess";

type Actor = { id: number; role: UserRole; team: string | null };

export const createLead = async (actor: Actor, payload: any) => {
  const ownerId = payload.ownerId ?? actor.id;
  return prisma.lead.create({ data: { ...payload, ownerId } });
};

export const getLeads = async (actor: Actor, query: any) => {
  const where: Prisma.LeadWhereInput = {};
  if (actor.role === "SALES_REP") where.ownerId = actor.id;
  if (actor.role === "SALES_MANAGER" && actor.team) {
    where.owner = { team: actor.team };
  }
  if (query.source) where.source = query.source;
  if (query.ownerId) where.ownerId = Number(query.ownerId);
  if (query.status) where.status = query.status;
  if (query.search) {
    where.OR = [
      { firstName: { contains: query.search, mode: "insensitive" } },
      { lastName: { contains: query.search, mode: "insensitive" } },
      { email: { contains: query.search, mode: "insensitive" } },
      { company: { contains: query.search, mode: "insensitive" } }
    ];
  }
  if (query.from || query.to) {
    where.createdAt = {
      gte: query.from ? new Date(query.from) : undefined,
      lte: query.to ? new Date(query.to) : undefined
    };
  }
  return prisma.lead.findMany({ where, include: { owner: true }, orderBy: { createdAt: "desc" } });
};

export const getLeadById = async (actor: Actor, id: number) => {
  const lead = await prisma.lead.findUnique({ where: { id }, include: { owner: true } });
  if (!lead) throw new HttpError(404, "Lead not found");
  if (!canManageLead(actor, lead.ownerId, lead.owner.team)) throw new HttpError(403, "Forbidden");
  return lead;
};

export const updateLead = async (actor: Actor, id: number, payload: any) => {
  const lead = await getLeadById(actor, id);
  return prisma.lead.update({ where: { id: lead.id }, data: payload });
};

export const deleteLead = async (actor: Actor, id: number) => {
  const lead = await getLeadById(actor, id);
  await prisma.lead.delete({ where: { id: lead.id } });
  return { deleted: true };
};

export const assignLead = async (actor: Actor, id: number, ownerId: number) => {
  const lead = await prisma.lead.findUnique({ where: { id }, include: { owner: true } });
  if (!lead) throw new HttpError(404, "Lead not found");

  const newOwner = await prisma.user.findUnique({ where: { id: ownerId } });
  if (!newOwner || !newOwner.isActive) throw new HttpError(404, "Owner not found");

  if (actor.role === "SALES_REP") throw new HttpError(403, "Only manager or admin can reassign leads");
  if (actor.role === "SALES_MANAGER" && actor.team !== newOwner.team) {
    throw new HttpError(403, "Manager can assign only within own team");
  }

  const updated = await prisma.lead.update({ where: { id }, data: { ownerId } });

  await createAuditLog({
    actorId: actor.id,
    entity: "Lead",
    entityId: String(id),
    action: "LEAD_REASSIGNED",
    oldValue: { ownerId: lead.ownerId },
    newValue: { ownerId },
    assignedTo: ownerId
  });

  return updated;
};
