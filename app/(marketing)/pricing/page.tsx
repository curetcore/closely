import type { Metadata } from "next";
import { PlanCard } from "@/components/billing/plan-card";
import { ButtonLink } from "@/components/ui/button";
import { PAID_PLANS, TRIAL_DAYS } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Pricing",
  description: "One flat monthly price per team. No per-seat math.",
};

const questions = [
  {
    q: "Do I need a card to try it?",
    a: `No. Every workspace starts with a ${TRIAL_DAYS}-day trial. Pick a plan whenever you're ready.`,
  },
  {
    q: "What happens when the trial ends?",
    a: "Nothing is deleted. You can still see everything, but you're held to the trial's limits until you pick a plan.",
  },
  {
    q: "Can I cancel any time?",
    a: "Yes. Cancel from Settings → Billing and you keep your plan until the end of the period you paid for.",
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-16 px-4 py-20 lg:px-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900">Simple pricing for small teams</h1>
        <p className="max-w-lg text-lg/8 text-zinc-600">
          One flat price per workspace. Start with a free {TRIAL_DAYS}-day trial, no card needed.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {PAID_PLANS.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            action={
              <ButtonLink href="/sign-in" className="w-full" variant={plan.id === "TEAM" ? "primary" : "secondary"}>
                Start free trial
              </ButtonLink>
            }
          />
        ))}
      </div>
      <dl className="flex flex-col gap-8">
        {questions.map((item) => (
          <div key={item.q} className="flex flex-col gap-1">
            <dt className="text-base font-semibold text-zinc-900">{item.q}</dt>
            <dd className="text-sm/6 text-zinc-600">{item.a}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
