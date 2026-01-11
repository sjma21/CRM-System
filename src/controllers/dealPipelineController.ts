import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { createStage, deleteStage, listStages, updateStage } from "../services/pipeline/pipelineService";
import { createDeal, deleteDeal, getDeal, listDeals, updateDeal, updateDealStage } from "../services/deals/dealService";

export const createDealController = asyncHandler(async (req: Request, res: Response) => {
  const deal = await createDeal(req.user as any, req.body);
  res.status(201).json(deal);
});

export const listDealsController = asyncHandler(async (req: Request, res: Response) => {
  const deals = await listDeals(req.user as any, req.query);
  res.status(200).json(deals);
});

export const getDealController = asyncHandler(async (req: Request, res: Response) => {
  const deal = await getDeal(req.user as any, Number(req.params.id));
  res.status(200).json(deal);
});

export const updateDealController = asyncHandler(async (req: Request, res: Response) => {
  const deal = await updateDeal(req.user as any, Number(req.params.id), req.body);
  res.status(200).json(deal);
});

export const updateDealStageController = asyncHandler(async (req: Request, res: Response) => {
  const deal = await updateDealStage(req.user as any, Number(req.params.id), req.body.stageId);
  res.status(200).json(deal);
});

export const deleteDealController = asyncHandler(async (req: Request, res: Response) => {
  const result = await deleteDeal(req.user as any, Number(req.params.id));
  res.status(200).json(result);
});

export const createStageController = asyncHandler(async (req: Request, res: Response) => {
  const stage = await createStage(req.body);
  res.status(201).json(stage);
});

export const listStagesController = asyncHandler(async (_req: Request, res: Response) => {
  const stages = await listStages();
  res.status(200).json(stages);
});

export const updateStageController = asyncHandler(async (req: Request, res: Response) => {
  const stage = await updateStage(Number(req.params.id), req.body);
  res.status(200).json(stage);
});

export const deleteStageController = asyncHandler(async (req: Request, res: Response) => {
  const stage = await deleteStage(Number(req.params.id));
  res.status(200).json(stage);
});
