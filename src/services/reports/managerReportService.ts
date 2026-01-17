import { prisma } from "../../prisma/client";

export const getManagerDashboard = async (team: string | null) => {
  const [leadsPerRep, dealsWonThisMonth, pipelineValue, overdueFollowUps, totalLeads, convertedLeads] = await Promise.all([
    prisma.user.findMany({
      where: { team: team ?? undefined, role: "SALES_REP" },
      select: { id: true, name: true, _count: { select: { leads: true } } }
    }),
    prisma.deal.count({ where: { owner: { team: team ?? undefined }, stage: { name: "Won" }, createdAt: { gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) } } }),
    prisma.deal.aggregate({ where: { owner: { team: team ?? undefined } }, _sum: { value: true } }),
    prisma.reminder.count({ where: { user: { team: team ?? undefined }, status: "OVERDUE" } }),
    prisma.lead.count({ where: { owner: { team: team ?? undefined } } }),
    prisma.lead.count({ where: { owner: { team: team ?? undefined }, status: "WON" } })
  ]);

  return {
    leadsPerRep: leadsPerRep.map((rep) => ({ repId: rep.id, repName: rep.name, leadCount: rep._count.leads })),
    dealsWonThisMonth,
    pipelineValue: pipelineValue._sum.value ?? 0,
    conversionRate: totalLeads ? Number(((convertedLeads / totalLeads) * 100).toFixed(2)) : 0,
    overdueFollowUps
  };
};

export const getTeamPerformance = async (team: string | null) => {
  const reps = await prisma.user.findMany({
    where: { team: team ?? undefined, role: "SALES_REP" },
    select: {
      id: true,
      name: true,
      _count: { select: { leads: true, deals: true } },
      deals: { where: { stage: { name: "Won" } }, select: { value: true } }
    }
  });

  return reps.map((rep) => ({
    repId: rep.id,
    repName: rep.name,
    totalLeads: rep._count.leads,
    totalDeals: rep._count.deals,
    wonValue: rep.deals.reduce((sum, deal) => sum + Number(deal.value), 0)
  }));
};
