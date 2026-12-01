import type { Metadata } from "next";
import { CompanyForm } from "@/components/companies/company-form";
import { PageHeader } from "@/components/ui/page-header";
import { createCompany } from "@/lib/actions/companies";

export const metadata: Metadata = { title: "New company" };

export default function NewCompanyPage() {
  return (
    <>
      <PageHeader title="New company" />
      <CompanyForm action={createCompany} cancelHref="/companies" />
    </>
  );
}
