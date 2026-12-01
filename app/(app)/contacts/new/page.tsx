import type { Metadata } from "next";
import { ContactForm } from "@/components/contacts/contact-form";
import { PageHeader } from "@/components/ui/page-header";
import { createContact } from "@/lib/actions/contacts";
import { companyOptions } from "@/lib/data/companies";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "New contact" };

export default async function NewContactPage() {
  const { workspace } = await requireWorkspace();
  const companies = await companyOptions(workspace.id);

  return (
    <>
      <PageHeader title="New contact" />
      <ContactForm action={createContact} companies={companies} cancelHref="/contacts" />
    </>
  );
}
