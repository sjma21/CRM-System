import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { getAuditLogs } from "../services/audit/auditQueryService";

export const listAuditLogsController = asyncHandler(async (_req: Request, res: Response) => {
  const logs = await getAuditLogs();
  res.status(200).json(logs);
});
