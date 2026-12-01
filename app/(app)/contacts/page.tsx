import type { Metadata } from "next";
import { PlusIcon } from "@heroicons/react/20/solid";
import { ContactTable } from "@/components/contacts/contact-table";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { SearchInput } from "@/components/ui/search-input";
import { listContacts } from "@/lib/data/contacts";
import { requireWorkspace } from "@/lib/session";

export const metadata: Metadata = { title: "Contacts" };

export default async function ContactsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { workspace } = await requireWorkspace();
  const { q } = await searchParams;
  const contacts = await listContacts(workspace.id, q);

  return (
    <>
      <PageHeader
        title="Contacts"
        description="The people your team is talking to."
        actions={
          <ButtonLink href="/contacts/new">
            <PlusIcon className="size-4" aria-hidden="true" />
            New contact
          </ButtonLink>
        }
      />
      <SearchInput placeholder="Search by name, email or company" />
      {contacts.length > 0 ? (
        <ContactTable contacts={contacts} />
      ) : q ? (
        <EmptyState title="No matches" description={`Nobody matches “${q}”. Try a shorter search.`} />
      ) : (
        <EmptyState
          title="No contacts yet"
          description="Add the first person you're talking to. You can link them to a company and log notes later."
          action={<ButtonLink href="/contacts/new">New contact</ButtonLink>}
        />
      )}
    </>
  );
}
