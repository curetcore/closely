import type { DealStage } from "@/lib/generated/prisma/enums";

export const STAGES: readonly DealStage[] = ["LEAD", "QUALIFIED", "PROPOSAL", "WON", "LOST"];

export const OPEN_STAGES: readonly DealStage[] = ["LEAD", "QUALIFIED", "PROPOSAL"];

export const STAGE_LABELS: Record<DealStage, string> = {
  LEAD: "Lead",
  QUALIFIED: "Qualified",
  PROPOSAL: "Proposal",
  WON: "Won",
  LOST: "Lost",
};

/** Chance each stage ends in a win. Used for the weighted forecast. */
export const STAGE_PROBABILITY: Record<DealStage, number> = {
  LEAD: 0.1,
  QUALIFIED: 0.3,
  PROPOSAL: 0.6,
  WON: 1,
  LOST: 0,
};

export function isClosed(stage: DealStage): boolean {
  return stage === "WON" || stage === "LOST";
}

type ValuedDeal = { stage: DealStage; valueCents: number };

/** Total value of deals that are still open, in cents. Won and lost deals don't count. */
export function pipelineValue(deals: readonly ValuedDeal[]): number {
  return deals.reduce((sum, deal) => (isClosed(deal.stage) ? sum : sum + deal.valueCents), 0);
}

/**
 * What the open pipeline is likely worth: each open deal counted at its stage's
 * chance of closing. Rounded to whole cents per deal.
 */
export function weightedForecast(deals: readonly ValuedDeal[]): number {
  return deals.reduce(
    (sum, deal) => (isClosed(deal.stage) ? sum : sum + Math.round(deal.valueCents * STAGE_PROBABILITY[deal.stage])),
    0,
  );
}

/** Buckets deals by stage, keeping every stage present (empty columns still render). */
export function groupByStage<T extends { stage: DealStage }>(deals: readonly T[]): Record<DealStage, T[]> {
  const groups: Record<DealStage, T[]> = { LEAD: [], QUALIFIED: [], PROPOSAL: [], WON: [], LOST: [] };
  for (const deal of deals) {
    groups[deal.stage].push(deal);
  }
  return groups;
}

export type StageMove = { stage: DealStage; closedAt: Date | null };

/**
 * Works out what changes when a deal moves to another stage. Closing a deal stamps
 * `closedAt`; reopening it clears the stamp. Returns null when nothing changes.
 */
export function planStageMove(
  deal: { stage: DealStage; closedAt: Date | null },
  to: DealStage,
  now: Date,
): StageMove | null {
  if (deal.stage === to) return null;
  return { stage: to, closedAt: isClosed(to) ? now : null };
}

/** Deals won in the calendar month (UTC) that contains `now`. */
export function wonInMonth(
  deals: readonly (ValuedDeal & { closedAt: Date | null })[],
  now: Date,
): { count: number; valueCents: number } {
  const year = now.getUTCFullYear();
  const month = now.getUTCMonth();
  let count = 0;
  let valueCents = 0;
  for (const deal of deals) {
    if (
      deal.stage === "WON" &&
      deal.closedAt &&
      deal.closedAt.getUTCFullYear() === year &&
      deal.closedAt.getUTCMonth() === month
    ) {
      count += 1;
      valueCents += deal.valueCents;
    }
  }
  return { count, valueCents };
}
