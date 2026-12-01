"use client";

import { useActionState } from "react";
import { initialFormState, type FormState } from "@/lib/form-state";
import { Field, Input } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { ButtonLink } from "@/components/ui/button";

type CompanyFormProps = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  cancelHref: string;
  defaults?: { name: string; domain: string | null; industry: string | null };
};

export function CompanyForm({ action, cancelHref, defaults }: CompanyFormProps) {
  const [state, formAction] = useActionState(action, initialFormState);
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-5">
      {state.error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <Field label="Name" htmlFor="name" error={errors.name}>
        <Input id="name" name="name" defaultValue={defaults?.name} required />
      </Field>
      <Field label="Website" htmlFor="domain" error={errors.domain} hint="Just the domain, like acme.com">
        <Input id="domain" name="domain" defaultValue={defaults?.domain ?? ""} />
      </Field>
      <Field label="Industry" htmlFor="industry" error={errors.industry}>
        <Input id="industry" name="industry" defaultValue={defaults?.industry ?? ""} />
      </Field>
      <div className="flex gap-2">
        <SubmitButton>Save company</SubmitButton>
        <ButtonLink href={cancelHref} variant="ghost">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}
