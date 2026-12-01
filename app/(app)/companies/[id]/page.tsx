import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { deleteCompany } from "@/lib/actions/companies";
import { getCompany } from "@/lib/data/companies";
import { contactName } from "@/lib/format";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "Company" };

export default async function CompanyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { workspace } = await requireWorkspace();
  const company = await getCompany(workspace.id, id);
  if (!company) notFound();

  return (
    <>
      <PageHeader
        title={company.name}
        description={[company.domain, company.industry].filter(Boolean).join(" · ") || undefined}
        actions={
          <>
            <ButtonLink href={`/companies/${company.id}/edit`} variant="secondary">
              Edit
            </ButtonLink>
            <form action={deleteCompany.bind(null, company.id)}>
              <Button type="submit" variant="ghost">
                Delete
              </Button>
            </form>
          </>
        }
      />
      <Card>
        <CardHeader title={`People (${company.contacts.length})`} />
        {company.contacts.length === 0 ? (
          <p className="px-4 py-6 text-sm text-zinc-500">Nobody from {company.name} yet.</p>
        ) : (
          <ul className="divide-y divide-zinc-100">
            {company.contacts.map((contact) => (
              <li key={contact.id} className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm">
                <Link href={`/contacts/${contact.id}`} className="font-medium text-zinc-900 hover:underline">
                  {contactName(contact)}
                </Link>
                <span className="truncate text-zinc-500">{contact.title ?? contact.email ?? ""}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
