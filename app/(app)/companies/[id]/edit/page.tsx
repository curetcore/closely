import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompanyForm } from "@/components/companies/company-form";
import { PageHeader } from "@/components/ui/page-header";
import { updateCompany } from "@/lib/actions/companies";
import { getCompany } from "@/lib/data/companies";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "Edit company" };

export default async function EditCompanyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { workspace } = await requireWorkspace();
  const company = await getCompany(workspace.id, id);
  if (!company) notFound();

  return (
    <>
      <PageHeader title="Edit company" />
      <CompanyForm
        action={updateCompany.bind(null, company.id)}
        cancelHref={`/companies/${company.id}`}
        defaults={company}
      />
    </>
  );
}
