import "server-only";
import { db } from "@/lib/db";
import { pipelineValue, weightedForecast, wonInMonth } from "@/lib/pipeline";

function endOfUtcDay(now: Date): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));
}

export async function getDashboard(workspaceId: string, userId: string, now: Date) {
  const [deals, followUpsDue, upcoming] = await Promise.all([
    db.deal.findMany({
      where: { workspaceId },
      select: { stage: true, valueCents: true, closedAt: true },
    }),
    db.reminder.count({
      where: { workspaceId, assigneeId: userId, completedAt: null, dueAt: { lt: endOfUtcDay(now) } },
    }),
    db.reminder.findMany({
      where: { workspaceId, assigneeId: userId, completedAt: null },
      include: {
        contact: { select: { id: true, firstName: true, lastName: true } },
        deal: { select: { id: true, title: true } },
      },
      orderBy: { dueAt: "asc" },
      take: 5,
    }),
  ]);

  return {
    wonThisMonth: wonInMonth(deals, now),
    pipelineValueCents: pipelineValue(deals),
    forecastCents: weightedForecast(deals),
    openDeals: deals.filter((deal) => deal.closedAt === null).length,
    followUpsDue,
    upcoming,
  };
}
