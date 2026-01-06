import bcrypt from "bcryptjs";
import { UserRole } from "@prisma/client";
import { prisma } from "../../prisma/client";
import { HttpError } from "../../utils/httpError";
import { signToken } from "../../utils/jwt";

export const registerUser = async (payload: {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  team?: string;
}) => {
  const exists = await prisma.user.findUnique({ where: { email: payload.email } });
  if (exists) throw new HttpError(400, "Email already registered");

  const password = await bcrypt.hash(payload.password, 12);
  const user = await prisma.user.create({
    data: {
      name: payload.name,
      email: payload.email,
      password,
      role: payload.role,
      team: payload.team
    }
  });

  const token = signToken({ id: user.id, role: user.role, team: user.team, email: user.email });
  return { user, token };
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !user.isActive) throw new HttpError(401, "Invalid credentials");
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new HttpError(401, "Invalid credentials");

  const token = signToken({ id: user.id, role: user.role, team: user.team, email: user.email });
  return { user, token };
};
