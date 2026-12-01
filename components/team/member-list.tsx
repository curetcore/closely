import { removeMember, revokeInvite } from "@/lib/actions/team";
import { formatDate } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

type Member = {
  id: string;
  role: "OWNER" | "MEMBER";
  user: { id: string; name: string | null; email: string };
};

type PendingInvite = { id: string; email: string; expiresAt: Date };

type MemberListProps = {
  members: Member[];
  invites: PendingInvite[];
  currentUserId: string;
  canManage: boolean;
};

export function MemberList({ members, invites, currentUserId, canManage }: MemberListProps) {
  return (
    <ul className="divide-y divide-zinc-100">
      {members.map((member) => (
        <li key={member.id} className="flex items-center gap-3 px-4 py-3 text-sm">
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-medium text-zinc-900">{member.user.name ?? member.user.email}</span>
            <span className="truncate text-zinc-500">{member.user.email}</span>
          </div>
          <Badge color={member.role === "OWNER" ? "indigo" : "zinc"}>{member.role === "OWNER" ? "Owner" : "Member"}</Badge>
          {canManage && member.user.id !== currentUserId ? (
            <form action={removeMember.bind(null, member.id)}>
              <button type="submit" className="text-zinc-500 hover:text-red-600">
                Remove
              </button>
            </form>
          ) : null}
        </li>
      ))}
      {invites.map((invite) => (
        <li key={invite.id} className="flex items-center gap-3 px-4 py-3 text-sm">
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-zinc-700">{invite.email}</span>
            <span className="text-zinc-500">Invite expires {formatDate(invite.expiresAt)}</span>
          </div>
          <Badge color="amber">Invited</Badge>
          {canManage ? (
            <form action={revokeInvite.bind(null, invite.id)}>
              <button type="submit" className="text-zinc-500 hover:text-red-600">
                Revoke
              </button>
            </form>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
