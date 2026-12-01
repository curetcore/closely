import { z } from "zod";

export const inviteSchema = z.object({
  email: z.email({ error: "Enter a valid email address" }).transform((email) => email.toLowerCase()),
  role: z.enum(["OWNER", "MEMBER"]).default("MEMBER"),
});

export type InviteInput = z.infer<typeof inviteSchema>;
