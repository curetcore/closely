import "server-only";
import { db } from "@/lib/db";
import type { ActivityTarget } from "@/lib/validations/activity";

export async function listActivities(workspaceId: string, target: ActivityTarget) {
  return db.activity.findMany({
    where: { workspaceId, ...target },
    include: { author: { select: { name: true, email: true } } },
    orderBy: { createdAt: "desc" },
    take: 100,
  });
}
