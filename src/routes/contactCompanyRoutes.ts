import { Router } from "express";
import {
  createCompanyController,
  createContactController,
  getCompaniesController,
  getContactsController
} from "../controllers/contactCompanyController";
import { authMiddleware } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import { createCompanySchema, createContactSchema } from "../validators/contactCompanyValidators";

export const contactCompanyRouter = Router();

contactCompanyRouter.use(authMiddleware);
contactCompanyRouter.post("/contacts", validate(createContactSchema), createContactController);
contactCompanyRouter.get("/contacts", getContactsController);
contactCompanyRouter.post("/companies", validate(createCompanySchema), createCompanyController);
contactCompanyRouter.get("/companies", getCompaniesController);
