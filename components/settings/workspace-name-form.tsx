"use client";

import { useActionState } from "react";
import { renameWorkspace } from "@/lib/actions/workspace";
import { initialFormState } from "@/lib/form-state";
import { Field, Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

export function WorkspaceNameForm({ name, disabled }: { name: string; disabled: boolean }) {
  const [state, action] = useActionState(renameWorkspace, initialFormState);

  return (
    <form action={action} className="flex max-w-md flex-col gap-4">
      <Field
        label="Workspace name"
        htmlFor="name"
        error={state.fieldErrors?.name}
        hint={disabled ? "Only owners can rename the workspace." : undefined}
      >
        <Input id="name" name="name" defaultValue={name} disabled={disabled} required />
      </Field>
      {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      {state.ok ? <p className="text-sm text-green-700">Saved.</p> : null}
      {disabled ? null : (
        <div>
          <SubmitButton>Save</SubmitButton>
        </div>
      )}
    </form>
  );
}
