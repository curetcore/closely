import "server-only";
import { db } from "@/lib/db";
import type { Prisma } from "@/lib/generated/prisma/client";

const PAGE_SIZE = 50;

function searchFilter(query: string | undefined): Prisma.ContactWhereInput {
  const q = query?.trim();
  if (!q) return {};
  return {
    OR: [
      { firstName: { contains: q, mode: "insensitive" } },
      { lastName: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
      { company: { name: { contains: q, mode: "insensitive" } } },
    ],
  };
}

export async function listContacts(workspaceId: string, query?: string) {
  return db.contact.findMany({
    where: { workspaceId, ...searchFilter(query) },
    include: { company: { select: { id: true, name: true } } },
    orderBy: [{ firstName: "asc" }, { lastName: "asc" }],
    take: PAGE_SIZE,
  });
}

export async function getContact(workspaceId: string, id: string) {
  return db.contact.findFirst({
    where: { id, workspaceId },
    include: {
      company: { select: { id: true, name: true } },
      owner: { select: { id: true, name: true, email: true } },
    },
  });
}

export async function countContacts(workspaceId: string) {
  return db.contact.count({ where: { workspaceId } });
}

/** Lightweight list for pickers in forms. */
export async function contactOptions(workspaceId: string) {
  return db.contact.findMany({
    where: { workspaceId },
    select: { id: true, firstName: true, lastName: true },
    orderBy: { firstName: "asc" },
  });
}

export function contactName(contact: { firstName: string; lastName: string | null }): string {
  return [contact.firstName, contact.lastName].filter(Boolean).join(" ");
}
