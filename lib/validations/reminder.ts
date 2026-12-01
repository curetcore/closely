import { z } from "zod";

export const reminderSchema = z
  .object({
    title: z.string({ error: "What should you follow up on?" }).min(1).max(200),
    when: z.enum(["tomorrow", "in-3-days", "next-week", "custom"]).default("tomorrow"),
    dueOn: z.iso.date({ error: "Pick a date" }).optional(),
    contactId: z.string().optional(),
    dealId: z.string().optional(),
  })
  .refine((value) => value.when !== "custom" || value.dueOn !== undefined, {
    path: ["dueOn"],
    message: "Pick a date",
  });

export type ReminderInput = z.infer<typeof reminderSchema>;
