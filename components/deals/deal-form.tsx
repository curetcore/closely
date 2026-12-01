"use client";

import { useActionState } from "react";
import { initialFormState, type FormState } from "@/lib/form-state";
import { contactName } from "@/lib/format";
import { STAGE_LABELS, STAGES } from "@/lib/pipeline";
import { ButtonLink } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";
import { SubmitButton } from "@/components/ui/submit-button";

type DealFormProps = {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  cancelHref: string;
  contacts: { id: string; firstName: string; lastName: string | null }[];
  companies: { id: string; name: string }[];
  /** The stage is picked on create only; existing deals move from their page. */
  showStage?: boolean;
  defaults?: {
    title: string;
    valueCents: number;
    expectedCloseDate: Date | null;
    contactId: string | null;
    companyId: string | null;
  };
};

export function DealForm({ action, cancelHref, contacts, companies, showStage, defaults }: DealFormProps) {
  const [state, formAction] = useActionState(action, initialFormState);
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-5">
      {state.error ? <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p> : null}
      <Field label="Deal name" htmlFor="title" error={errors.title}>
        <Input id="title" name="title" defaultValue={defaults?.title} placeholder="Annual plan for Acme" required />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Value (USD)" htmlFor="value" error={errors.value}>
          <Input
            id="value"
            name="value"
            type="number"
            min="0"
            step="1"
            defaultValue={defaults ? defaults.valueCents / 100 : ""}
            required
          />
        </Field>
        <Field label="Expected close" htmlFor="expectedCloseDate" error={errors.expectedCloseDate}>
          <Input
            id="expectedCloseDate"
            name="expectedCloseDate"
            type="date"
            defaultValue={defaults?.expectedCloseDate?.toISOString().slice(0, 10) ?? ""}
          />
        </Field>
      </div>
      {showStage ? (
        <Field label="Stage" htmlFor="stage" error={errors.stage}>
          <Select id="stage" name="stage" defaultValue="LEAD">
            {STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {STAGE_LABELS[stage]}
              </option>
            ))}
          </Select>
        </Field>
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Contact" htmlFor="contactId" error={errors.contactId}>
          <Select id="contactId" name="contactId" defaultValue={defaults?.contactId ?? ""}>
            <option value="">None</option>
            {contacts.map((contact) => (
              <option key={contact.id} value={contact.id}>
                {contactName(contact)}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Company" htmlFor="companyId" error={errors.companyId}>
          <Select id="companyId" name="companyId" defaultValue={defaults?.companyId ?? ""}>
            <option value="">None</option>
            {companies.map((company) => (
              <option key={company.id} value={company.id}>
                {company.name}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <div className="flex gap-2">
        <SubmitButton>Save deal</SubmitButton>
        <ButtonLink href={cancelHref} variant="ghost">
          Cancel
        </ButtonLink>
      </div>
    </form>
  );
}
