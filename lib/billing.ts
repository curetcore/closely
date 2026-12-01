import "server-only";
import type Stripe from "stripe";
import { db } from "@/lib/db";
import { planForSubscription } from "@/lib/plans";
import { STRIPE_PRICES, stripe } from "@/lib/stripe";

/**
 * Copies a subscription's current state from Stripe onto its workspace.
 * Webhooks can arrive out of order, so this always re-reads the subscription
 * from Stripe instead of trusting the event payload.
 */
export async function syncSubscription(subscriptionId: string, workspaceIdHint?: string | null): Promise<void> {
  const subscription = await stripe.subscriptions.retrieve(subscriptionId);
  const customerId = typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id;
  const workspaceId = subscription.metadata.workspaceId ?? workspaceIdHint ?? null;

  const workspace = await db.workspace.findFirst({
    where: workspaceId ? { id: workspaceId } : { stripeCustomerId: customerId },
    select: { id: true },
  });
  if (!workspace) {
    console.warn("[stripe] no workspace for subscription", subscription.id);
    return;
  }

  const item: Stripe.SubscriptionItem | undefined = subscription.items.data[0];
  const ended = subscription.status === "canceled" || subscription.status === "incomplete_expired";

  await db.workspace.update({
    where: { id: workspace.id },
    data: {
      plan: planForSubscription({ status: subscription.status, priceId: item?.price.id ?? null }, STRIPE_PRICES),
      stripeCustomerId: customerId,
      stripeSubscriptionId: ended ? null : subscription.id,
      subscriptionStatus: subscription.status,
      currentPeriodEnd: item ? new Date(item.current_period_end * 1000) : null,
    },
  });
}
