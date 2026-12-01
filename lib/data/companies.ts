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

export async function listCompanies(workspaceId: string, query?: string) {
  const q = query?.trim();
  return db.company.findMany({
    where: {
      workspaceId,
      ...(q ? { name: { contains: q, mode: "insensitive" as const } } : {}),
    },
    include: { _count: { select: { contacts: true, deals: true } } },
    orderBy: { name: "asc" },
    take: 50,
  });
}

export async function getCompany(workspaceId: string, id: string) {
  return db.company.findFirst({
    where: { id, workspaceId },
    include: {
      contacts: {
        select: { id: true, firstName: true, lastName: true, email: true, title: true },
        orderBy: { firstName: "asc" },
      },
    },
  });
}
