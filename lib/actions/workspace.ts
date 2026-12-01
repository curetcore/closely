"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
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
