import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { acceptInvite } from "@/lib/actions/team";

export const metadata: Metadata = { title: "Join your team" };

const errors: Record<string, string> = {
  expired: "This invite has expired or was already used. Ask your teammate to send a new one.",
  "wrong-account": "This invite was sent to a different email. Sign in with the Google account it was sent to.",
};

export default async function InvitePage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { token } = await params;
  const { error } = await searchParams;
  const session = await auth();
  if (!session?.user) {
    redirect(`/sign-in?callbackUrl=${encodeURIComponent(`/invite/${token}`)}`);
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <div className="flex w-full max-w-sm flex-col gap-4 rounded-xl bg-white p-8 shadow-sm ring-1 ring-zinc-200">
        <h1 className="text-xl font-semibold tracking-tight">Join your team on Closely</h1>
        {error && errors[error] ? (
          <p className="text-sm text-red-600">{errors[error]}</p>
        ) : (
          <>
            <p className="text-sm text-zinc-600">You&apos;re signed in as {session.user.email}.</p>
            <form action={acceptInvite.bind(null, token)}>
              <Button type="submit" className="w-full">
                Accept invite
              </Button>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
