"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser, requireWorkspace } from "@/lib/session";
import { formValues, invalid, type FormState } from "@/lib/form-state";
import { workspaceSchema } from "@/lib/validations/workspace";

export async function createWorkspace(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = workspaceSchema.safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);

  await db.workspace.create({
    data: {
      name: parsed.data.name,
      memberships: { create: { userId: user.id, role: "OWNER" } },
    },
  });

  redirect("/dashboard");
}

export async function renameWorkspace(_prev: FormState, formData: FormData): Promise<FormState> {
  const { workspace, role } = await requireWorkspace();
  if (role !== "OWNER") return { error: "Only owners can rename the workspace." };

  const parsed = workspaceSchema.safeParse(formValues(formData));
  if (!parsed.success) return invalid(parsed.error);

  await db.workspace.update({ where: { id: workspace.id }, data: { name: parsed.data.name } });
  revalidatePath("/", "layout");
  return { ok: true };
}
