import { CheckIcon } from "@heroicons/react/20/solid";
import type { Plan } from "@/lib/plans";
import { cn } from "@/lib/cn";

type PlanCardProps = {
  plan: Plan;
  current?: boolean;
  action?: React.ReactNode;
};

export function PlanCard({ plan, current, action }: PlanCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 rounded-lg bg-white p-6 ring-1",
        current ? "ring-2 ring-brand-600" : "ring-zinc-200",
      )}
    >
      <div className="flex items-baseline justify-between">
        <h3 className="text-base font-semibold text-zinc-900">{plan.name}</h3>
        {current ? <span className="text-xs font-medium text-brand-700">Current plan</span> : null}
      </div>
      <p className="flex items-baseline gap-1">
        <span className="text-3xl font-semibold tracking-tight">
          {plan.monthlyPrice === null ? "Free" : `$${plan.monthlyPrice}`}
        </span>
        {plan.monthlyPrice === null ? null : <span className="text-sm text-zinc-500">/month</span>}
      </p>
      <ul className="flex flex-col gap-2 text-sm text-zinc-700">
        {plan.highlights.map((item) => (
          <li key={item} className="flex gap-2">
            <CheckIcon className="size-5 shrink-0 text-brand-600" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      {action ? <div className="mt-auto">{action}</div> : null}
    </div>
  );
}
