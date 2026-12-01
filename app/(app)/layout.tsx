import { connection } from "next/server";
import { TrialBanner } from "@/components/billing/trial-banner";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { UserMenu } from "@/components/layout/user-menu";
import { isTrialOver } from "@/lib/plans";
import { requireWorkspace } from "@/lib/session";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await connection();
  const { user, workspace, role } = await requireWorkspace();
  const trialOver = isTrialOver(workspace, new Date());

  return (
    <div className="flex min-h-dvh">
      <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-zinc-200 bg-white px-3 py-5 lg:flex">
        <AppSidebar workspaceName={workspace.name} />
        <UserMenu name={user.name} email={user.email} image={user.image} />
      </aside>
      <main className="flex-1 px-4 py-8 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
          {trialOver ? <TrialBanner isOwner={role === "OWNER"} /> : null}
          {children}
        </div>
      </main>
    </div>
  );
}
