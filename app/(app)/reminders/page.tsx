import type { Metadata } from "next";
import { connection } from "next/server";
import { ReminderForm } from "@/components/reminders/reminder-form";
import { ReminderList } from "@/components/reminders/reminder-list";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { listOpenReminders, listRecentlyCompleted } from "@/lib/data/reminders";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "Follow-ups" };

export default async function RemindersPage() {
  await connection();
  const { user, workspace } = await requireWorkspace();
  const [open, done] = await Promise.all([
    listOpenReminders(workspace.id, user.id),
    listRecentlyCompleted(workspace.id, user.id),
  ]);
  const now = new Date();

  return (
    <>
      <PageHeader
        title="Follow-ups"
        description="We email you on the morning each one is due."
      />
      <Card>
        <ReminderForm />
        {open.length === 0 ? (
          <div className="px-4 pb-4">
            <EmptyState title="You're all caught up" description="Nothing to follow up on. Add one above or from a contact." />
          </div>
        ) : (
          <ReminderList reminders={open} now={now} />
        )}
      </Card>
      {done.length > 0 ? (
        <Card>
          <CardHeader title="Recently done" />
          <ReminderList reminders={done} now={now} />
        </Card>
      ) : null}
    </>
  );
}
