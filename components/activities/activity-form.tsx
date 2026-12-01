"use client";

import { useActionState, useEffect, useRef } from "react";
import { initialFormState, type FormState } from "@/lib/form-state";
import { Select, Textarea } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

const types = [
  { value: "NOTE", label: "Note" },
  { value: "CALL", label: "Call" },
  { value: "EMAIL", label: "Email" },
  { value: "MEETING", label: "Meeting" },
];

export function ActivityForm({ action }: { action: (prev: FormState, formData: FormData) => Promise<FormState> }) {
  const [state, formAction] = useActionState(action, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-3 p-4">
      <label htmlFor="body" className="sr-only">
        What happened?
      </label>
      <Textarea id="body" name="body" rows={3} placeholder="Log a note, call or meeting…" required />
      {state.fieldErrors?.body ? <p className="text-sm text-red-600">{state.fieldErrors.body[0]}</p> : null}
      {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
      <div className="flex items-center justify-between gap-2">
        <label htmlFor="type" className="sr-only">
          Type
        </label>
        <Select id="type" name="type" defaultValue="NOTE" className="w-32">
          {types.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </Select>
        <SubmitButton pendingLabel="Adding…">Add</SubmitButton>
      </div>
    </form>
  );
}
