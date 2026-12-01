"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireWorkspace } from "@/lib/session";
import { formValues, invalid, type FormState } from "@/lib/form-state";
import { companySchema } from "@/lib/validations/company";

export async function createCompany(_prev: FormState, formData: FormData): Promise<FormState> {
  const { workspace } = await requireWorkspace();
  const parsed = companySchema.safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);

  const company = await db.company.create({
    data: { ...parsed.data, workspaceId: workspace.id },
  });

  revalidatePath("/companies");
  redirect(`/companies/${company.id}`);
}

export async function updateCompany(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const { workspace } = await requireWorkspace();
  const parsed = companySchema.safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);

  const { count } = await db.company.updateMany({
    where: { id, workspaceId: workspace.id },
    data: {
      name: parsed.data.name,
      domain: parsed.data.domain ?? null,
      industry: parsed.data.industry ?? null,
    },
  });
  if (count === 0) return { error: "This company no longer exists." };

  revalidatePath("/companies");
  redirect(`/companies/${id}`);
}

export async function deleteCompany(id: string): Promise<void> {
  const { workspace } = await requireWorkspace();
  // Contacts and deals stay; their company is cleared by the foreign key.
  await db.company.deleteMany({ where: { id, workspaceId: workspace.id } });
  revalidatePath("/companies");
  redirect("/companies");
}
