import type { Metadata } from "next";
import { PlanCard } from "@/components/billing/plan-card";
import { Button } from "@/components/ui/button";
import { openBillingPortal, startCheckout } from "@/lib/actions/billing";
import { formatDate } from "@/lib/format";
import { PAID_PLANS, PLANS, trialEndsAt } from "@/lib/plans";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "Billing" };

export default async function BillingPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string; error?: string }>;
}) {
  const { workspace, role } = await requireWorkspace();
  const { checkout, error } = await searchParams;
  const isOwner = role === "OWNER";
  const plan = PLANS[workspace.plan];

  return (
    <div className="flex flex-col gap-6">
      {checkout === "success" ? (
        <p className="rounded-md bg-green-50 px-4 py-3 text-sm text-green-800">
          Thanks! Your plan updates as soon as Stripe confirms the payment, usually within a few seconds.
        </p>
      ) : null}
      {error === "owner-only" ? (
        <p className="rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Only workspace owners can change the plan.
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-white p-5 ring-1 ring-zinc-200">
        <div className="flex flex-col gap-1 text-sm">
          <span className="font-semibold text-zinc-900">You&apos;re on {plan.name}</span>
          <span className="text-zinc-600">
            {workspace.plan === "TRIAL"
              ? `Trial ends ${formatDate(trialEndsAt(workspace.createdAt))}.`
              : workspace.currentPeriodEnd
                ? `Renews ${formatDate(workspace.currentPeriodEnd)}.`
                : null}
            {workspace.subscriptionStatus === "past_due"
              ? " Your last payment failed; please update your card."
              : null}
          </span>
        </div>
        {isOwner && workspace.stripeCustomerId ? (
          <form action={openBillingPortal}>
            <Button type="submit" variant="secondary">
              Manage billing
            </Button>
          </form>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {PAID_PLANS.map((paid) => (
          <PlanCard
            key={paid.id}
            plan={paid}
            current={workspace.plan === paid.id}
            action={
              isOwner && workspace.plan !== paid.id && !workspace.stripeSubscriptionId ? (
                <form action={startCheckout}>
                  <input type="hidden" name="plan" value={paid.id} />
                  <Button type="submit" className="w-full">
                    Choose {paid.name}
                  </Button>
                </form>
              ) : null
            }
          />
        ))}
      </div>
      {workspace.stripeSubscriptionId ? (
        <p className="text-sm text-zinc-500">To switch plans or cancel, use Manage billing.</p>
      ) : null}
    </div>
  );
}
