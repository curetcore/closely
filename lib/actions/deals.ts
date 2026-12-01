"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireWorkspace } from "@/lib/session";
import { formValues, invalid, type FormState } from "@/lib/form-state";
import { isClosed, planStageMove } from "@/lib/pipeline";
import { dealSchema, stageSchema, type DealInput } from "@/lib/validations/deal";

/** Makes sure the linked contact and company belong to this workspace. */
async function checkLinks(workspaceId: string, input: DealInput): Promise<FormState | null> {
  const [contact, company] = await Promise.all([
    input.contactId
      ? db.contact.findFirst({ where: { id: input.contactId, workspaceId }, select: { id: true } })
      : true,
    input.companyId
      ? db.company.findFirst({ where: { id: input.companyId, workspaceId }, select: { id: true } })
      : true,
  ]);
  const fieldErrors: Record<string, string[]> = {};
  if (!contact) fieldErrors.contactId = ["Pick a contact from this workspace"];
  if (!company) fieldErrors.companyId = ["Pick a company from this workspace"];
  return Object.keys(fieldErrors).length > 0 ? { fieldErrors } : null;
}

export async function createDeal(_prev: FormState, formData: FormData): Promise<FormState> {
  const { user, workspace } = await requireWorkspace();
  const parsed = dealSchema.safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);

  const linkError = await checkLinks(workspace.id, parsed.data);
  if (linkError) return linkError;

  const { value, ...rest } = parsed.data;
  const deal = await db.deal.create({
    data: {
      ...rest,
      valueCents: value,
      closedAt: isClosed(rest.stage) ? new Date() : null,
      workspaceId: workspace.id,
      ownerId: user.id,
      stageChanges: { create: { toStage: rest.stage, changedById: user.id } },
    },
  });

  revalidatePath("/deals");
  redirect(`/deals/${deal.id}`);
}

export async function updateDeal(id: string, _prev: FormState, formData: FormData): Promise<FormState> {
  const { workspace } = await requireWorkspace();
  const parsed = dealSchema.omit({ stage: true }).safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);

  const linkError = await checkLinks(workspace.id, { ...parsed.data, stage: "LEAD" });
  if (linkError) return linkError;

  const { count } = await db.deal.updateMany({
    where: { id, workspaceId: workspace.id },
    data: {
      title: parsed.data.title,
      valueCents: parsed.data.value,
      expectedCloseDate: parsed.data.expectedCloseDate ?? null,
      contactId: parsed.data.contactId ?? null,
      companyId: parsed.data.companyId ?? null,
    },
  });
  if (count === 0) return { error: "This deal no longer exists." };

  revalidatePath("/deals");
  redirect(`/deals/${id}`);
}

export async function moveDealStage(id: string, formData: FormData): Promise<void> {
  const { user, workspace } = await requireWorkspace();
  const to = stageSchema.parse(formData.get("stage"));

  const deal = await db.deal.findFirst({
    where: { id, workspaceId: workspace.id },
    select: { stage: true, closedAt: true },
  });
  if (!deal) return;

  const move = planStageMove(deal, to, new Date());
  if (!move) return;

  await db.$transaction([
    db.deal.update({ where: { id }, data: move }),
    db.dealStageChange.create({
      data: { dealId: id, fromStage: deal.stage, toStage: move.stage, changedById: user.id },
    }),
  ]);

  revalidatePath("/deals");
  revalidatePath(`/deals/${id}`);
  revalidatePath("/dashboard");
}

export async function deleteDeal(id: string): Promise<void> {
  const { workspace } = await requireWorkspace();
  await db.deal.deleteMany({ where: { id, workspaceId: workspace.id } });
  revalidatePath("/deals");
  redirect("/deals");
}
