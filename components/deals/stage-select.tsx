"use client";

import { useTransition } from "react";
import type { DealStage } from "@/lib/generated/prisma/enums";
import { STAGE_LABELS, STAGES } from "@/lib/pipeline";
import { Select } from "@/components/ui/input";

type StageSelectProps = {
  stage: DealStage;
  action: (formData: FormData) => Promise<void>;
};

/** Moves a deal as soon as a new stage is picked. */
export function StageSelect({ stage, action }: StageSelectProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <form action={action}>
      <label htmlFor="stage" className="sr-only">
        Stage
      </label>
      <Select
        id="stage"
        name="stage"
        defaultValue={stage}
        disabled={isPending}
        onChange={(event) => {
          const form = event.currentTarget.form;
          if (form) startTransition(() => form.requestSubmit());
        }}
        className="w-40"
      >
        {STAGES.map((value) => (
          <option key={value} value={value}>
            {STAGE_LABELS[value]}
          </option>
        ))}
      </Select>
    </form>
  );
}
