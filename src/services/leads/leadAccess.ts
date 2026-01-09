import { UserRole } from "@prisma/client";
import { HttpError } from "../../utils/httpError";

export const canManageLead = (
  actor: { id: number; role: UserRole; team: string | null },
  leadOwnerId: number,
  leadOwnerTeam?: string | null
) => {
  if (actor.role === "ADMIN") return true;
  if (actor.role === "SALES_REP") return actor.id === leadOwnerId;

  if (actor.role === "SALES_MANAGER") {
    return actor.id === leadOwnerId || (!!actor.team && actor.team === leadOwnerTeam);
  }

  throw new HttpError(403, "Forbidden");
};
