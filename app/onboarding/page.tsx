import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { WorkspaceForm } from "@/components/layout/workspace-form";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Create your workspace" };

export default async function OnboardingPage() {
  const user = await requireUser();
  const existing = await db.membership.count({ where: { userId: user.id } });
  if (existing > 0) {
    redirect("/dashboard");
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <div className="flex w-full max-w-md flex-col gap-6 rounded-xl bg-white p-8 shadow-sm ring-1 ring-zinc-200">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold tracking-tight">Create your workspace</h1>
          <p className="text-sm text-zinc-600">
            A workspace holds your team&apos;s contacts, companies and deals.
          </p>
        </div>
        <WorkspaceForm />
      </div>
    </main>
  );
}
