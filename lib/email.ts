import "server-only";
import { Resend } from "resend";
import { env } from "@/lib/env";

const resend = new Resend(env.RESEND_API_KEY);

type SendEmailInput = {
  to: string;
  subject: string;
  react: React.ReactElement;
};

/** Sends one email through Resend. Throws if Resend rejects it so callers can decide what to do. */
export async function sendEmail({ to, subject, react }: SendEmailInput): Promise<string> {
  const { data, error } = await resend.emails.send({ from: env.EMAIL_FROM, to, subject, react });
  if (error || !data) {
    throw new Error(`Resend rejected email to ${to}: ${error?.message ?? "no response"}`);
  }
  return data.id;
}

export function appUrl(path: string): string {
  return new URL(path, env.APP_URL).toString();
}
