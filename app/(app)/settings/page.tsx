import type { Metadata } from "next";
import { WorkspaceNameForm } from "@/components/settings/workspace-name-form";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const { workspace, role } = await requireWorkspace();
  return <WorkspaceNameForm name={workspace.name} disabled={role !== "OWNER"} />;
}
