import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contacts/contact-form";
import { PageHeader } from "@/components/ui/page-header";
import { updateContact } from "@/lib/actions/contacts";
import { companyOptions } from "@/lib/data/companies";
import { getContact } from "@/lib/data/contacts";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "Edit contact" };

export default async function EditContactPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { workspace } = await requireWorkspace();
  const [contact, companies] = await Promise.all([
    getContact(workspace.id, id),
    companyOptions(workspace.id),
  ]);
  if (!contact) notFound();

  return (
    <>
      <PageHeader title="Edit contact" />
      <ContactForm
        action={updateContact.bind(null, contact.id)}
        companies={companies}
        cancelHref={`/contacts/${contact.id}`}
        defaults={contact}
      />
    </>
  );
}
