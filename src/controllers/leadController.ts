import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import {
  assignLead,
  createLead,
  deleteLead,
  getLeadById,
  getLeads,
  updateLead
} from "../services/leads/leadService";

const actor = (req: Request) => req.user as any;

export const createLeadController = asyncHandler(async (req: Request, res: Response) => {
  const lead = await createLead(actor(req), req.body);
  res.status(201).json(lead);
});

export const listLeadsController = asyncHandler(async (req: Request, res: Response) => {
  const leads = await getLeads(actor(req), req.query);
  res.status(200).json(leads);
});

export const getLeadController = asyncHandler(async (req: Request, res: Response) => {
  const lead = await getLeadById(actor(req), Number(req.params.id));
  res.status(200).json(lead);
});

export const updateLeadController = asyncHandler(async (req: Request, res: Response) => {
  const lead = await updateLead(actor(req), Number(req.params.id), req.body);
  res.status(200).json(lead);
});

export const deleteLeadController = asyncHandler(async (req: Request, res: Response) => {
  const result = await deleteLead(actor(req), Number(req.params.id));
  res.status(200).json(result);
});

export const assignLeadController = asyncHandler(async (req: Request, res: Response) => {
  const lead = await assignLead(actor(req), Number(req.params.id), req.body.ownerId);
  res.status(200).json(lead);
});
