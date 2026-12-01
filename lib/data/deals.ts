import "server-only";
import { db } from "@/lib/db";

export async function listDeals(workspaceId: string) {
  return db.deal.findMany({
    where: { workspaceId },
    select: {
      id: true,
      title: true,
      stage: true,
      valueCents: true,
      expectedCloseDate: true,
      closedAt: true,
      company: { select: { name: true } },
      contact: { select: { firstName: true, lastName: true } },
    },
    orderBy: { updatedAt: "desc" },
  });
}

export async function getDeal(workspaceId: string, id: string) {
  return db.deal.findFirst({
    where: { id, workspaceId },
    include: {
      company: { select: { id: true, name: true } },
      contact: { select: { id: true, firstName: true, lastName: true } },
      owner: { select: { name: true, email: true } },
    },
  });
}

export async function getStageHistory(workspaceId: string, dealId: string) {
  return db.dealStageChange.findMany({
    where: { dealId, deal: { workspaceId } },
    include: { changedBy: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });
}
