import { UserRole } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { HttpError } from "../../utils/httpError";
import { canManageLead } from "../leads/leadAccess";

type Actor = { id: number; role: UserRole; team: string | null };

export const createContact = async (actor: Actor, payload: any) => {
  const lead = await prisma.lead.findUnique({ where: { id: payload.leadId }, include: { owner: true } });
  if (!lead) throw new HttpError(404, "Lead not found");
  if (!canManageLead(actor, lead.ownerId, lead.owner.team)) throw new HttpError(403, "Forbidden");

  return prisma.contact.create({ data: payload });
};

export const getContacts = async (actor: Actor) => {
  if (actor.role === "ADMIN") return prisma.contact.findMany({ include: { lead: true } });
  if (actor.role === "SALES_MANAGER") {
    return prisma.contact.findMany({ where: { lead: { owner: { team: actor.team ?? undefined } } }, include: { lead: true } });
  }
  return prisma.contact.findMany({ where: { lead: { ownerId: actor.id } }, include: { lead: true } });
};
