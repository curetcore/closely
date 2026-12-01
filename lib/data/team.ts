import "server-only";
import { db } from "@/lib/db";

export async function listMembers(workspaceId: string) {
  return db.membership.findMany({
    where: { workspaceId },
    include: { user: { select: { id: true, name: true, email: true, image: true } } },
    orderBy: { createdAt: "asc" },
  });
}

export async function listPendingInvites(workspaceId: string, now: Date) {
  return db.invite.findMany({
    where: { workspaceId, acceptedAt: null, expiresAt: { gt: now } },
    orderBy: { createdAt: "desc" },
  });
}

/** Members plus open invites; both take a seat. */
export async function seatUsage(workspaceId: string, now: Date) {
  const [members, pendingInvites] = await Promise.all([
    db.membership.count({ where: { workspaceId } }),
    db.invite.count({ where: { workspaceId, acceptedAt: null, expiresAt: { gt: now } } }),
  ]);
  return { members, pendingInvites };
}
