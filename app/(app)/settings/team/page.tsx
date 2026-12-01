import type { Metadata } from "next";
import { connection } from "next/server";
import { InviteForm } from "@/components/team/invite-form";
import { MemberList } from "@/components/team/member-list";
import { Card, CardHeader } from "@/components/ui/card";
import { listMembers, listPendingInvites } from "@/lib/data/team";
import { PLANS } from "@/lib/plans";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "Team" };

export default async function TeamPage() {
  await connection();
  const { user, workspace, role } = await requireWorkspace();
  const [members, invites] = await Promise.all([
    listMembers(workspace.id),
    listPendingInvites(workspace.id, new Date()),
  ]);
  const seats = PLANS[workspace.plan].seats;

  return (
    <Card>
      <CardHeader title={`Team · ${members.length + invites.length} of ${seats} seats`} />
      {role === "OWNER" ? <InviteForm /> : null}
      <MemberList members={members} invites={invites} currentUserId={user.id} canManage={role === "OWNER"} />
    </Card>
  );
}
