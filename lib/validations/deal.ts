import { z } from "zod";
import { STAGES } from "@/lib/pipeline";

export const dealSchema = z.object({
  title: z.string({ error: "Give the deal a name" }).min(1).max(120),
  // Entered in dollars, stored in cents.
  value: z.coerce
    .number({ error: "Enter an amount" })
    .min(0, "Amount can't be negative")
    .max(10_000_000, "That's more than we support")
    .transform((dollars) => Math.round(dollars * 100)),
  stage: z.enum(STAGES).default("LEAD"),
  expectedCloseDate: z.iso
    .date({ error: "Pick a date" })
    .transform((value) => new Date(`${value}T00:00:00Z`))
    .optional(),
  contactId: z.string().optional(),
  companyId: z.string().optional(),
});

export const stageSchema = z.enum(STAGES);

export type DealInput = z.infer<typeof dealSchema>;
