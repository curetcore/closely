import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Sign in" };

/** Only same-site paths, so the sign-in page can't be used to bounce people elsewhere. */
function safeRedirect(callbackUrl: string | undefined): string {
  return callbackUrl?.startsWith("/") && !callbackUrl.startsWith("//") ? callbackUrl : "/dashboard";
}

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const redirectTo = safeRedirect((await searchParams).callbackUrl);
  const session = await auth();
  if (session?.user) {
    redirect(redirectTo);
  }

  async function signInWithGoogle() {
    "use server";
    await signIn("google", { redirectTo });
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <div className="flex w-full max-w-sm flex-col gap-6 rounded-xl bg-white p-8 shadow-sm ring-1 ring-zinc-200">
        <div className="flex flex-col gap-1">
          <Link href="/" className="text-sm font-semibold text-brand-600">
            Closely
          </Link>
          <h1 className="text-xl font-semibold tracking-tight">Sign in to your workspace</h1>
          <p className="text-sm text-zinc-600">Use the Google account you work with.</p>
        </div>
        <form action={signInWithGoogle}>
          <Button type="submit" className="w-full">
            Continue with Google
          </Button>
        </form>
      </div>
    </main>
  );
}
