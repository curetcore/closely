"use client";

import { useActionState } from "react";
import { createWorkspace } from "@/lib/actions/workspace";
import { initialFormState } from "@/lib/form-state";
import { Field, Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

export function WorkspaceForm() {
  const [state, action] = useActionState(createWorkspace, initialFormState);

  return (
    <form action={action} className="flex flex-col gap-4">
      <Field label="Workspace name" htmlFor="name" error={state.fieldErrors?.name} hint="Usually your company's name.">
        <Input id="name" name="name" placeholder="Acme Inc." autoFocus required />
      </Field>
      <SubmitButton pendingLabel="Creating…">Create workspace</SubmitButton>
    </form>
  );
}
