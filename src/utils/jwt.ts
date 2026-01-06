import jwt from "jsonwebtoken";
import { env } from "./env";

export type JwtPayload = {
  id: number;
  role: string;
  team: string | null;
  email: string;
};

export const signToken = (payload: JwtPayload) =>
  jwt.sign(payload, env.JWT_SECRET, { expiresIn: "8h" });

export const verifyToken = (token: string) =>
  jwt.verify(token, env.JWT_SECRET) as JwtPayload;
