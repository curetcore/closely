/**
 * Plans and their limits. Prices live in Stripe; this file only knows what each
 * plan allows, so it can be shown on the pricing page and checked before writes.
 */

export type PlanId = "TRIAL" | "STARTER" | "TEAM";

export type Plan = {
  id: PlanId;
  name: string;
  /** Monthly price in US dollars, for display. Null for the trial. */
  monthlyPrice: number | null;
  seats: number;
  contacts: number;
  highlights: string[];
};

export const TRIAL_DAYS = 14;

export const PLANS: Record<PlanId, Plan> = {
  TRIAL: {
    id: "TRIAL",
    name: "Trial",
    monthlyPrice: null,
    seats: 2,
    contacts: 250,
    highlights: [`${TRIAL_DAYS} days to try everything`, "2 people", "250 contacts"],
  },
  STARTER: {
    id: "STARTER",
    name: "Starter",
    monthlyPrice: 19,
    seats: 3,
    contacts: 2_000,
    highlights: ["Up to 3 people", "2,000 contacts", "Pipeline board", "Email follow-ups"],
  },
  TEAM: {
    id: "TEAM",
    name: "Team",
    monthlyPrice: 49,
    seats: 10,
    contacts: 20_000,
    highlights: ["Up to 10 people", "20,000 contacts", "Everything in Starter", "Priority support"],
  },
};

export const PAID_PLANS = [PLANS.STARTER, PLANS.TEAM] as const;

/** Seats count current members plus invites that haven't been accepted yet. */
export function canAddSeat(plan: PlanId, usage: { members: number; pendingInvites: number }): boolean {
  return usage.members + usage.pendingInvites < PLANS[plan].seats;
}

export function canAddContacts(plan: PlanId, current: number, adding = 1): boolean {
  return current + adding <= PLANS[plan].contacts;
}

export function trialEndsAt(createdAt: Date): Date {
  return new Date(createdAt.getTime() + TRIAL_DAYS * 24 * 60 * 60 * 1000);
}

export function isTrialOver(workspace: { plan: PlanId; createdAt: Date }, now: Date): boolean {
  return workspace.plan === "TRIAL" && now >= trialEndsAt(workspace.createdAt);
}

/** Stripe subscription statuses that still give access to the paid plan. */
const ACTIVE_STATUSES = new Set(["active", "trialing", "past_due"]);

/**
 * Which plan a workspace should be on, given its Stripe subscription. Unknown
 * prices and ended subscriptions fall back to the trial plan's limits.
 */
export function planForSubscription(
  subscription: { status: string; priceId: string | null } | null,
  prices: { starter: string; team: string },
): PlanId {
  if (!subscription || !ACTIVE_STATUSES.has(subscription.status)) return "TRIAL";
  if (subscription.priceId === prices.starter) return "STARTER";
  if (subscription.priceId === prices.team) return "TEAM";
  return "TRIAL";
}
