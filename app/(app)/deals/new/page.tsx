import type { Metadata } from "next";
import { DealForm } from "@/components/deals/deal-form";
import { PageHeader } from "@/components/ui/page-header";
import { createDeal } from "@/lib/actions/deals";
import { companyOptions } from "@/lib/data/companies";
import { contactOptions } from "@/lib/data/contacts";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "New deal" };

export default async function NewDealPage() {
  const { workspace } = await requireWorkspace();
  const [contacts, companies] = await Promise.all([
    contactOptions(workspace.id),
    companyOptions(workspace.id),
  ]);

  return (
    <>
      <PageHeader title="New deal" />
      <DealForm action={createDeal} cancelHref="/deals" contacts={contacts} companies={companies} showStage />
    </>
  );
}
