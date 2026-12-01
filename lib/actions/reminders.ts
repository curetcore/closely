"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireWorkspace } from "@/lib/session";
import { formValues, invalid, type FormState } from "@/lib/form-state";
import { atSendHour, scheduleFollowUp } from "@/lib/reminders";
import { reminderSchema } from "@/lib/validations/reminder";

export async function createReminder(_prev: FormState, formData: FormData): Promise<FormState> {
  const { user, workspace } = await requireWorkspace();
  const parsed = reminderSchema.safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);

  const { title, when, dueOn, contactId, dealId } = parsed.data;
  const now = new Date();
  let dueAt: Date;
  if (when === "custom" && dueOn) {
    dueAt = atSendHour(new Date(`${dueOn}T00:00:00Z`));
    if (dueAt < atSendHour(now)) {
      return { fieldErrors: { dueOn: ["Pick today or a later date"] } };
    }
  } else {
    dueAt = scheduleFollowUp(when === "custom" ? "tomorrow" : when, now);
  }

  if (contactId && (await db.contact.count({ where: { id: contactId, workspaceId: workspace.id } })) === 0) {
    return { error: "That contact no longer exists." };
  }
  if (dealId && (await db.deal.count({ where: { id: dealId, workspaceId: workspace.id } })) === 0) {
    return { error: "That deal no longer exists." };
  }

  await db.reminder.create({
    data: { title, dueAt, contactId, dealId, workspaceId: workspace.id, assigneeId: user.id },
  });

  revalidatePath("/reminders");
  revalidatePath("/dashboard");
  if (contactId) revalidatePath(`/contacts/${contactId}`);
  if (dealId) revalidatePath(`/deals/${dealId}`);
  return { ok: true };
}

export async function completeReminder(id: string): Promise<void> {
  const { user, workspace } = await requireWorkspace();
  await db.reminder.updateMany({
    where: { id, workspaceId: workspace.id, assigneeId: user.id, completedAt: null },
    data: { completedAt: new Date() },
  });
  revalidatePath("/reminders");
  revalidatePath("/dashboard");
}
