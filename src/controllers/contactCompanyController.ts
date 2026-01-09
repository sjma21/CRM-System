import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { createContact, getContacts } from "../services/contacts/contactService";
import { createCompany, getCompanies } from "../services/companies/companyService";

export const createContactController = asyncHandler(async (req: Request, res: Response) => {
  const contact = await createContact(req.user as any, req.body);
  res.status(201).json(contact);
});

export const getContactsController = asyncHandler(async (req: Request, res: Response) => {
  const contacts = await getContacts(req.user as any);
  res.status(200).json(contacts);
});

export const createCompanyController = asyncHandler(async (req: Request, res: Response) => {
  const company = await createCompany(req.body);
  res.status(201).json(company);
});

export const getCompaniesController = asyncHandler(async (_req: Request, res: Response) => {
  const companies = await getCompanies();
  res.status(200).json(companies);
});
