import { z } from "zod";

export const contactSchema = z.object({
  firstName: z.string({ error: "First name is required" }).min(1).max(80),
  lastName: z.string().max(80).optional(),
  email: z.email({ error: "Enter a valid email address" }).optional(),
  phone: z.string().max(40).optional(),
  title: z.string().max(80).optional(),
  companyId: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
