"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import TeamInviteEmail from "@/emails/team-invite";
import { db } from "@/lib/db";
import { seatUsage } from "@/lib/data/team";
import { appUrl, sendEmail } from "@/lib/email";
import { formValues, invalid, type FormState } from "@/lib/form-state";
import { PLANS, canAddSeat } from "@/lib/plans";
import { requireUser, requireWorkspace } from "@/lib/session";
import { createToken, hashToken } from "@/lib/tokens";
import { inviteSchema } from "@/lib/validations/invite";

const INVITE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export async function inviteMember(_prev: FormState, formData: FormData): Promise<FormState> {
  const { user, workspace, role } = await requireWorkspace();
  if (role !== "OWNER") return { error: "Only owners can invite people." };

  const parsed = inviteSchema.safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);
  const { email } = parsed.data;

  const now = new Date();
  if (!canAddSeat(workspace.plan, await seatUsage(workspace.id, now))) {
    return {
      error: `Your ${PLANS[workspace.plan].name} plan includes ${PLANS[workspace.plan].seats} seats. Upgrade to add more people.`,
    };
  }

  const alreadyMember = await db.membership.count({
    where: { workspaceId: workspace.id, user: { email } },
  });
  if (alreadyMember > 0) return { fieldErrors: { email: ["Already on the team"] } };

  const token = createToken();
  // Re-inviting someone replaces their old link.
  await db.$transaction([
    db.invite.deleteMany({ where: { workspaceId: workspace.id, email, acceptedAt: null } }),
    db.invite.create({
      data: {
        email,
        role: parsed.data.role,
        tokenHash: hashToken(token),
        expiresAt: new Date(now.getTime() + INVITE_TTL_MS),
        workspaceId: workspace.id,
        invitedById: user.id,
      },
    }),
  ]);

  await sendEmail({
    to: email,
    subject: `${user.name ?? user.email} invited you to ${workspace.name} on Closely`,
    react: TeamInviteEmail({
      inviterName: user.name ?? user.email,
      workspaceName: workspace.name,
      acceptUrl: appUrl(`/invite/${token}`),
    }),
  });

  revalidatePath("/settings/team");
  return { ok: true };
}

export async function revokeInvite(id: string): Promise<void> {
  const { workspace, role } = await requireWorkspace();
  if (role !== "OWNER") return;
  await db.invite.deleteMany({ where: { id, workspaceId: workspace.id, acceptedAt: null } });
  revalidatePath("/settings/team");
}

export async function removeMember(membershipId: string): Promise<void> {
  const { user, workspace, role } = await requireWorkspace();
  if (role !== "OWNER") return;

  const membership = await db.membership.findFirst({
    where: { id: membershipId, workspaceId: workspace.id },
    select: { userId: true },
  });
  // Owners can't remove themselves; that would leave the workspace without one.
  if (!membership || membership.userId === user.id) return;

  await db.membership.delete({ where: { id: membershipId } });
  revalidatePath("/settings/team");
}

export async function acceptInvite(token: string): Promise<void> {
  const user = await requireUser();
  const invite = await db.invite.findUnique({ where: { tokenHash: hashToken(token) } });

  if (!invite || invite.acceptedAt || invite.expiresAt < new Date()) {
    redirect(`/invite/${token}?error=expired`);
  }
  if (invite.email !== user.email.toLowerCase()) {
    redirect(`/invite/${token}?error=wrong-account`);
  }

  await db.$transaction([
    db.membership.upsert({
      where: { userId_workspaceId: { userId: user.id, workspaceId: invite.workspaceId } },
      create: { userId: user.id, workspaceId: invite.workspaceId, role: invite.role },
      update: {},
    }),
    db.invite.update({ where: { id: invite.id }, data: { acceptedAt: new Date() } }),
  ]);

  redirect("/dashboard");
}
