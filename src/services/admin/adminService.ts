import { prisma } from "../../prisma/client";
import { createAuditLog } from "../audit/auditService";

export const getAdminStats = async () => {
  const [totalUsers, totalLeads, totalDealsValue, auditCounts, activeUsers] = await Promise.all([
    prisma.user.count(),
    prisma.lead.count(),
    prisma.deal.aggregate({ _sum: { value: true } }),
    prisma.auditLog.count(),
    prisma.user.count({ where: { isActive: true } })
  ]);

  return {
    totalUsers,
    totalLeads,
    totalDealsValue: totalDealsValue._sum.value ?? 0,
    systemUsage: {
      activeUsers,
      inactiveUsers: totalUsers - activeUsers
    },
    auditCounts
  };
};

export const getAdminUsers = async () => prisma.user.findMany({ orderBy: { createdAt: "desc" } });

export const toggleUserStatus = async (actorId: number, id: number, isActive: boolean) => {
  const old = await prisma.user.findUnique({ where: { id } });
  const user = await prisma.user.update({ where: { id }, data: { isActive } });

  await createAuditLog({
    actorId,
    entity: "User",
    entityId: String(id),
    action: "USER_STATUS_CHANGED",
    oldValue: { isActive: old?.isActive },
    newValue: { isActive }
  });

  return user;
};
