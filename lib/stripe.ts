import "server-only";
import Stripe from "stripe";
import { env } from "@/lib/env";
import type { PlanId } from "@/lib/plans";

// No apiVersion: the SDK pins the version it was built against.
export const stripe = new Stripe(env.STRIPE_SECRET_KEY, {
  appInfo: { name: "Closely" },
});

export const STRIPE_PRICES = {
  starter: env.STRIPE_PRICE_STARTER,
  team: env.STRIPE_PRICE_TEAM,
} as const;

export function priceIdFor(plan: Exclude<PlanId, "TRIAL">): string {
  return plan === "STARTER" ? STRIPE_PRICES.starter : STRIPE_PRICES.team;
}
