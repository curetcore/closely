import Link from "next/link";
import type { DealStage } from "@/lib/generated/prisma/enums";
import { contactName, formatCents, formatDate } from "@/lib/format";
import { STAGE_LABELS, STAGE_PROBABILITY, STAGES, groupByStage, isClosed } from "@/lib/pipeline";

type BoardDeal = {
  id: string;
  title: string;
  stage: DealStage;
  valueCents: number;
  expectedCloseDate: Date | null;
  company: { name: string } | null;
  contact: { firstName: string; lastName: string | null } | null;
};

export function PipelineBoard({ deals }: { deals: BoardDeal[] }) {
  const columns = groupByStage(deals);

  return (
    <div className="grid auto-cols-[minmax(16rem,1fr)] grid-flow-col gap-4 overflow-x-auto pb-2">
      {STAGES.map((stage) => {
        const stageDeals = columns[stage];
        const total = stageDeals.reduce((sum, deal) => sum + deal.valueCents, 0);
        return (
          <section key={stage} aria-labelledby={`stage-${stage}`} className="flex flex-col gap-3 rounded-lg bg-zinc-100 p-3">
            <header className="flex items-baseline justify-between gap-2 px-1">
              <h2 id={`stage-${stage}`} className="text-sm font-semibold text-zinc-900">
                {STAGE_LABELS[stage]} <span className="font-normal text-zinc-500">{stageDeals.length}</span>
                {isClosed(stage) ? null : (
                  <span className="ml-1.5 text-xs font-normal text-zinc-400">
                    {Math.round(STAGE_PROBABILITY[stage] * 100)}%
                  </span>
                )}
              </h2>
              <span className="text-xs text-zinc-600">{formatCents(total)}</span>
            </header>
            <ul className="flex flex-col gap-2">
              {stageDeals.map((deal) => (
                <li key={deal.id}>
                  <Link
                    href={`/deals/${deal.id}`}
                    className="flex flex-col gap-1 rounded-md bg-white p-3 shadow-xs ring-1 ring-zinc-200 hover:ring-zinc-300"
                  >
                    <span className="text-sm font-medium text-zinc-900">{deal.title}</span>
                    <span className="text-xs text-zinc-500">
                      {deal.company?.name ?? (deal.contact ? contactName(deal.contact) : "No company")}
                    </span>
                    <span className="flex justify-between text-xs">
                      <span className="font-medium text-zinc-800">{formatCents(deal.valueCents)}</span>
                      {deal.expectedCloseDate ? (
                        <span className="text-zinc-500">{formatDate(deal.expectedCloseDate)}</span>
                      ) : null}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
