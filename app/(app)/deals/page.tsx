import type { Metadata } from "next";
import { PlusIcon } from "@heroicons/react/20/solid";
import { PipelineBoard } from "@/components/deals/pipeline-board";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { listDeals } from "@/lib/data/deals";
import { formatCents } from "@/lib/format";
import { pipelineValue } from "@/lib/pipeline";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "Deals" };

export default async function DealsPage() {
  const { workspace } = await requireWorkspace();
  const deals = await listDeals(workspace.id);

  return (
    <>
      <PageHeader
        title="Deals"
        description={`${formatCents(pipelineValue(deals))} open in the pipeline`}
        actions={
          <ButtonLink href="/deals/new">
            <PlusIcon className="size-4" aria-hidden="true" />
            New deal
          </ButtonLink>
        }
      />
      {deals.length === 0 ? (
        <EmptyState
          title="Your pipeline is empty"
          description="Create a deal for each opportunity you're working on and move it across the stages as it progresses."
          action={<ButtonLink href="/deals/new">New deal</ButtonLink>}
        />
      ) : (
        <PipelineBoard deals={deals} />
      )}
    </>
  );
}
