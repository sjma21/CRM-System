import { prisma } from "../../prisma/client";

export const getAuditLogs = async () => prisma.auditLog.findMany({
  include: { actor: { select: { id: true, name: true, email: true } } },
  orderBy: { createdAt: "desc" }
});
