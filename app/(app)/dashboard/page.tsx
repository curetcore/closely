import type { Metadata } from "next";
import { connection } from "next/server";
import { StatCard } from "@/components/dashboard/stat-card";
import { ReminderList } from "@/components/reminders/reminder-list";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { getDashboard } from "@/lib/data/dashboard";
import { formatCents } from "@/lib/format";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  await connection();
  const { user, workspace } = await requireWorkspace();
  const now = new Date();
  const stats = await getDashboard(workspace.id, user.id, now);
  const month = now.toLocaleString("en-US", { month: "long", timeZone: "UTC" });

  return (
    <>
      <PageHeader
        title={`Hi ${user.name?.split(" ")[0] ?? "there"}`}
        description={`Here's how ${workspace.name} is doing.`}
        actions={<ButtonLink href="/deals/new">New deal</ButtonLink>}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={`Won in ${month}`}
          value={formatCents(stats.wonThisMonth.valueCents)}
          detail={`${stats.wonThisMonth.count} ${stats.wonThisMonth.count === 1 ? "deal" : "deals"}`}
          href="/deals"
        />
        <StatCard
          label="Open pipeline"
          value={formatCents(stats.pipelineValueCents)}
          detail={`${stats.openDeals} open ${stats.openDeals === 1 ? "deal" : "deals"}`}
          href="/deals"
        />
        <StatCard
          label="Weighted forecast"
          value={formatCents(stats.forecastCents)}
          detail="Open deals × chance of closing"
          href="/deals"
        />
        <StatCard
          label="Follow-ups due"
          value={String(stats.followUpsDue)}
          detail="Today and overdue"
          href="/reminders"
        />
      </div>
      <Card>
        <CardHeader title="Next follow-ups" action={<ButtonLink href="/reminders" variant="ghost">See all</ButtonLink>} />
        {stats.upcoming.length === 0 ? (
          <p className="px-4 py-6 text-sm text-zinc-500">Nothing scheduled. Add a follow-up from any contact or deal.</p>
        ) : (
          <ReminderList reminders={stats.upcoming} now={now} />
        )}
      </Card>
    </>
  );
}
