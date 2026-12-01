import { z } from "zod";

export const companySchema = z.object({
  name: z.string({ error: "Company name is required" }).min(1).max(120),
  domain: z
    .string()
    .max(253)
    .transform((value) => value.replace(/^https?:\/\//, "").replace(/\/.*$/, "").toLowerCase())
    .pipe(z.string().regex(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/, "Enter a domain like acme.com"))
    .optional(),
  industry: z.string().max(80).optional(),
});

export type CompanyInput = z.infer<typeof companySchema>;
