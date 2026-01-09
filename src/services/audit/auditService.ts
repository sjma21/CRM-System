import { prisma } from "../../prisma/client";

export const createAuditLog = async (payload: {
  actorId: number;
  entity: string;
  entityId: string;
  action: string;
  oldValue?: unknown;
  newValue?: unknown;
  assignedTo?: number;
}) => {
  return prisma.auditLog.create({
    data: {
      actorId: payload.actorId,
      entity: payload.entity,
      entityId: payload.entityId,
      action: payload.action,
      oldValue: payload.oldValue as any,
      newValue: payload.newValue as any,
      assignedTo: payload.assignedTo
    }
  });
};
