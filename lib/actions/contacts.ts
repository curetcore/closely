"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireWorkspace } from "@/lib/session";
import { countContacts } from "@/lib/data/contacts";
import { formValues, invalid, type FormState } from "@/lib/form-state";
import { PLANS, canAddContacts } from "@/lib/plans";
import { contactSchema } from "@/lib/validations/contact";

async function companyBelongsTo(workspaceId: string, companyId: string | undefined) {
  if (!companyId) return true;
  const company = await db.company.findFirst({ where: { id: companyId, workspaceId }, select: { id: true } });
  return company !== null;
}

export async function createContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const { user, workspace } = await requireWorkspace();
  const parsed = contactSchema.safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);

  if (!(await companyBelongsTo(workspace.id, parsed.data.companyId))) {
    return { fieldErrors: { companyId: ["Pick a company from this workspace"] } };
  }

  if (!canAddContacts(workspace.plan, await countContacts(workspace.id))) {
    const plan = PLANS[workspace.plan];
    return {
      error: `The ${plan.name} plan holds up to ${plan.contacts.toLocaleString("en-US")} contacts. Upgrade in Settings → Billing to add more.`,
    };
  }

  const contact = await db.contact.create({
    data: { ...parsed.data, workspaceId: workspace.id, ownerId: user.id },
  });

  revalidatePath("/contacts");
  redirect(`/contacts/${contact.id}`);
}

export async function updateContact(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { workspace } = await requireWorkspace();
  const parsed = contactSchema.safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);

  if (!(await companyBelongsTo(workspace.id, parsed.data.companyId))) {
    return { fieldErrors: { companyId: ["Pick a company from this workspace"] } };
  }

  const { count } = await db.contact.updateMany({
    where: { id, workspaceId: workspace.id },
    data: {
      ...parsed.data,
      // Clearing an optional field in the form should clear it in the database.
      lastName: parsed.data.lastName ?? null,
      email: parsed.data.email ?? null,
      phone: parsed.data.phone ?? null,
      title: parsed.data.title ?? null,
      companyId: parsed.data.companyId ?? null,
    },
  });
  if (count === 0) return { error: "This contact no longer exists." };

  revalidatePath("/contacts");
  redirect(`/contacts/${id}`);
}

export async function deleteContact(id: string): Promise<void> {
  const { workspace } = await requireWorkspace();
  await db.contact.deleteMany({ where: { id, workspaceId: workspace.id } });
  revalidatePath("/contacts");
  redirect("/contacts");
}
