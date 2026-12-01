"use client";

import { useActionState, useEffect, useRef } from "react";
import { inviteMember } from "@/lib/actions/team";
import { initialFormState } from "@/lib/form-state";
import { Input, Select } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

export function InviteForm() {
  const [state, action] = useActionState(inviteMember, initialFormState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-2 p-4">
      <div className="flex flex-wrap gap-2">
        <label htmlFor="invite-email" className="sr-only">
          Email
        </label>
        <Input id="invite-email" name="email" type="email" placeholder="teammate@company.com" className="min-w-56 flex-1" required />
        <label htmlFor="invite-role" className="sr-only">
          Role
        </label>
        <Select id="invite-role" name="role" defaultValue="MEMBER" className="w-32">
          <option value="MEMBER">Member</option>
          <option value="OWNER">Owner</option>
        </Select>
        <SubmitButton pendingLabel="Sending…">Send invite</SubmitButton>
      </div>
      {state.error ?? state.fieldErrors?.email?.[0] ? (
        <p className="text-sm text-red-600">{state.error ?? state.fieldErrors?.email?.[0]}</p>
      ) : null}
      {state.ok ? <p className="text-sm text-green-700">Invite sent.</p> : null}
    </form>
  );
}
