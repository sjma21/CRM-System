import { prisma } from "../../prisma/client";

export const createCompany = async (payload: any) => prisma.company.create({ data: payload });

export const getCompanies = async () => prisma.company.findMany({ orderBy: { createdAt: "desc" } });
