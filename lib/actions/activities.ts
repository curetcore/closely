"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireWorkspace } from "@/lib/session";
import { formValues, invalid, type FormState } from "@/lib/form-state";
import { activitySchema, activityTargetSchema, type ActivityTarget } from "@/lib/validations/activity";

function pathFor(target: ActivityTarget): string {
  return "contactId" in target ? `/contacts/${target.contactId}` : `/deals/${target.dealId}`;
}

async function targetExists(workspaceId: string, target: ActivityTarget): Promise<boolean> {
  if ("contactId" in target) {
    return (await db.contact.count({ where: { id: target.contactId, workspaceId } })) > 0;
  }
  return (await db.deal.count({ where: { id: target.dealId, workspaceId } })) > 0;
}

export async function addActivity(
  rawTarget: ActivityTarget,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { user, workspace } = await requireWorkspace();
  const target = activityTargetSchema.parse(rawTarget);
  const parsed = activitySchema.safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);

  if (!(await targetExists(workspace.id, target))) {
    return { error: "This record no longer exists." };
  }

  await db.activity.create({
    data: { ...parsed.data, ...target, workspaceId: workspace.id, authorId: user.id },
  });

  revalidatePath(pathFor(target));
  return { ok: true };
}

export async function deleteActivity(id: string): Promise<void> {
  const { user, workspace } = await requireWorkspace();
  // People can only remove what they wrote.
  const activity = await db.activity.findFirst({
    where: { id, workspaceId: workspace.id, authorId: user.id },
    select: { contactId: true, dealId: true },
  });
  if (!activity) return;

  await db.activity.delete({ where: { id } });
  if (activity.contactId) revalidatePath(`/contacts/${activity.contactId}`);
  if (activity.dealId) revalidatePath(`/deals/${activity.dealId}`);
}
