"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { createReminder } from "@/lib/actions/reminders";
import { initialFormState } from "@/lib/form-state";
import { FOLLOW_UP_PRESETS } from "@/lib/reminders";
import { Input, Select } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

type ReminderFormProps = {
  contactId?: string;
  dealId?: string;
  placeholder?: string;
};

export function ReminderForm({ contactId, dealId, placeholder = "Follow up about…" }: ReminderFormProps) {
  const [state, action] = useActionState(createReminder, initialFormState);
  const [when, setWhen] = useState("tomorrow");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  const error = state.error ?? state.fieldErrors?.title?.[0] ?? state.fieldErrors?.dueOn?.[0];

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-2 p-4">
      {contactId ? <input type="hidden" name="contactId" value={contactId} /> : null}
      {dealId ? <input type="hidden" name="dealId" value={dealId} /> : null}
      <div className="flex flex-wrap gap-2">
        <label htmlFor="reminder-title" className="sr-only">
          Follow-up
        </label>
        <Input id="reminder-title" name="title" placeholder={placeholder} className="min-w-48 flex-1" required />
        <label htmlFor="reminder-when" className="sr-only">
          When
        </label>
        <Select
          id="reminder-when"
          name="when"
          value={when}
          onChange={(event) => setWhen(event.target.value)}
          className="w-36"
        >
          {FOLLOW_UP_PRESETS.map((preset) => (
            <option key={preset.value} value={preset.value}>
              {preset.label}
            </option>
          ))}
          <option value="custom">Pick a date</option>
        </Select>
        {when === "custom" ? (
          <>
            <label htmlFor="reminder-date" className="sr-only">
              Date
            </label>
            <Input id="reminder-date" name="dueOn" type="date" className="w-40" required />
          </>
        ) : null}
        <SubmitButton pendingLabel="Adding…" variant="secondary">
          Remind me
        </SubmitButton>
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
    </form>
  );
}
