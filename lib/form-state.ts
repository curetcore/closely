import { z } from "zod";

/** What a server action hands back to the form that called it. */
export type FormState = {
  ok?: boolean;
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export const initialFormState: FormState = {};

export function invalid(error: z.ZodError): FormState {
  return { fieldErrors: z.flattenError(error).fieldErrors };
}

/** Turns a FormData into a plain object, with empty strings as undefined. */
export function formValues(formData: FormData): Record<string, string | undefined> {
  const values: Record<string, string | undefined> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") {
      const trimmed = value.trim();
      values[key] = trimmed === "" ? undefined : trimmed;
    }
  }
  return values;
}
