import { Prisma, UserRole } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { HttpError } from "../../utils/httpError";
import { createAuditLog } from "../audit/auditService";

type Actor = { id: number; role: UserRole; team: string | null };

const scopeWhere = (actor: Actor): Prisma.DealWhereInput => {
  if (actor.role === "ADMIN") return {};
  if (actor.role === "SALES_MANAGER") return { owner: { team: actor.team ?? undefined } };
  return { ownerId: actor.id };
};

export const createDeal = async (actor: Actor, payload: any) => {
  return prisma.deal.create({
    data: {
      ...payload,
      ownerId: payload.ownerId ?? actor.id,
      expectedCloseDate: payload.expectedCloseDate ? new Date(payload.expectedCloseDate) : undefined,
      value: payload.value
    }
  });
};

export const listDeals = async (actor: Actor, query: any) => {
  const where: Prisma.DealWhereInput = { ...scopeWhere(actor) };
  if (query.stageId) where.stageId = Number(query.stageId);
  if (query.ownerId) where.ownerId = Number(query.ownerId);
  if (query.highValue === "true") where.value = { gte: 10000 };
  if (query.search) where.title = { contains: query.search, mode: "insensitive" };
  if (query.from || query.to) {
    where.createdAt = {
      gte: query.from ? new Date(query.from) : undefined,
      lte: query.to ? new Date(query.to) : undefined
    };
  }

  return prisma.deal.findMany({ where, include: { lead: true, stage: true, owner: true } });
};

export const getDeal = async (actor: Actor, id: number) => {
  const deal = await prisma.deal.findUnique({ where: { id }, include: { owner: true, stage: true, lead: true } });
  if (!deal) throw new HttpError(404, "Deal not found");
  if (actor.role === "SALES_REP" && deal.ownerId !== actor.id) throw new HttpError(403, "Forbidden");
  if (actor.role === "SALES_MANAGER" && actor.team !== deal.owner.team) throw new HttpError(403, "Forbidden");
  return deal;
};

export const updateDeal = async (actor: Actor, id: number, payload: any) => {
  await getDeal(actor, id);
  return prisma.deal.update({
    where: { id },
    data: { ...payload, expectedCloseDate: payload.expectedCloseDate ? new Date(payload.expectedCloseDate) : undefined }
  });
};

export const updateDealStage = async (actor: Actor, id: number, stageId: number) => {
  const oldDeal = await getDeal(actor, id);
  const deal = await prisma.deal.update({ where: { id }, data: { stageId } });

  await createAuditLog({
    actorId: actor.id,
    entity: "Deal",
    entityId: String(id),
    action: "DEAL_STAGE_CHANGED",
    oldValue: { stageId: oldDeal.stageId },
    newValue: { stageId }
  });

  return deal;
};

export const deleteDeal = async (actor: Actor, id: number) => {
  await getDeal(actor, id);
  await prisma.deal.delete({ where: { id } });
  return { deleted: true };
};
