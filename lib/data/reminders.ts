import "server-only";
import { db } from "@/lib/db";

const reminderInclude = {
  contact: { select: { id: true, firstName: true, lastName: true } },
  deal: { select: { id: true, title: true } },
} as const;

/** Open follow-ups for one person, soonest first. */
export async function listOpenReminders(workspaceId: string, assigneeId: string) {
  return db.reminder.findMany({
    where: { workspaceId, assigneeId, completedAt: null },
    include: reminderInclude,
    orderBy: { dueAt: "asc" },
  });
}

export async function listRecentlyCompleted(workspaceId: string, assigneeId: string) {
  return db.reminder.findMany({
    where: { workspaceId, assigneeId, completedAt: { not: null } },
    include: reminderInclude,
    orderBy: { completedAt: "desc" },
    take: 10,
  });
}

export async function countDueReminders(workspaceId: string, assigneeId: string, before: Date) {
  return db.reminder.count({
    where: { workspaceId, assigneeId, completedAt: null, dueAt: { lt: before } },
  });
}
