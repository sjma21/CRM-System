import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(16),
  REDIS_URL: z.string().url(),
  PORT: z.coerce.number().default(4000),
  CLIENT_URL: z.string().url()
});

export const env = envSchema.parse(process.env);
