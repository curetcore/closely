"use client";

import { useActionState } from "react";
import { initialFormState, type FormState } from "@/lib/form-state";
import { Field, Input, Select } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";
import { ButtonLink } from "@/components/ui/button";

type ContactFormProps = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  companies: { id: string; name: string }[];
  cancelHref: string;
  defaults?: {
    firstName: string;
    lastName: string | null;
    email: string | null;
    phone: string | null;
    title: string | null;
    companyId: string | null;
  };
};

export function ContactForm({ action, companies, cancelHref, defaults }: ContactFormProps) {
  const [state, formAction] = useActionState(action, initialFormState);
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-5">
      {state.error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First name" htmlFor="firstName" error={errors.firstName}>
          <Input id="firstName" name="firstName" defaultValue={defaults?.firstName} required />
        </Field>
        <Field label="Last name" htmlFor="lastName" error={errors.lastName}>
          <Input id="lastName" name="lastName" defaultValue={defaults?.lastName ?? ""} />
        </Field>
      </div>
      <Field label="Email" htmlFor="email" error={errors.email}>
        <Input id="email" name="email" type="email" defaultValue={defaults?.email ?? ""} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" htmlFor="phone" error={errors.phone}>
          <Input id="phone" name="phone" type="tel" defaultValue={defaults?.phone ?? ""} />
        </Field>
        <Field label="Job title" htmlFor="title" error={errors.title}>
          <Input id="title" name="title" defaultValue={defaults?.title ?? ""} />
        </Field>
      </div>
      <Field label="Company" htmlFor="companyId" error={errors.companyId}>
        <Select id="companyId" name="companyId" defaultValue={defaults?.companyId ?? ""}>
          <option value="">No company</option>
          {companies.map((company) => (
            <option key={company.id} value={company.id}>
              {company.name}
            </option>
          ))}
        </Select>
      </Field>
      <div className="flex gap-2">
        <SubmitButton>Save contact</SubmitButton>
        <ButtonLink href={cancelHref} variant="ghost">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}
