import "server-only";
import { db } from "@/lib/db";

/** Lightweight list for pickers in forms. */
export async function companyOptions(workspaceId: string) {
  return db.company.findMany({
    where: { workspaceId },
    select: { id: true, name: true },
    orderBy: { name: "asc" },
  });
}
