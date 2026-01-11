import { prisma } from "../../prisma/client";

export const createStage = async (payload: any) => prisma.pipelineStage.create({ data: payload });
export const listStages = async () => prisma.pipelineStage.findMany({ orderBy: { order: "asc" } });
export const updateStage = async (id: number, payload: any) => prisma.pipelineStage.update({ where: { id }, data: payload });
export const deleteStage = async (id: number) => prisma.pipelineStage.delete({ where: { id } });
