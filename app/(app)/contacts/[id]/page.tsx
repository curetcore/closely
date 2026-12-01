import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ActivityFeed } from "@/components/activities/activity-feed";
import { ActivityForm } from "@/components/activities/activity-form";
import { ReminderForm } from "@/components/reminders/reminder-form";
import { ButtonLink, Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { addActivity } from "@/lib/actions/activities";
import { deleteContact } from "@/lib/actions/contacts";
import { listActivities } from "@/lib/data/activities";
import { getContact } from "@/lib/data/contacts";
import { contactName } from "@/lib/format";
import { requireWorkspace } from "@/lib/session";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const { workspace } = await requireWorkspace();
  const contact = await getContact(workspace.id, id);
  return { title: contact ? contactName(contact) : "Contact" };
}

export default async function ContactPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user, workspace } = await requireWorkspace();
  const [contact, activities] = await Promise.all([
    getContact(workspace.id, id),
    listActivities(workspace.id, { contactId: id }),
  ]);
  if (!contact) notFound();

  const details = [
    { label: "Email", value: contact.email },
    { label: "Phone", value: contact.phone },
    { label: "Title", value: contact.title },
    { label: "Owner", value: contact.owner?.name ?? contact.owner?.email },
  ];

  return (
    <>
      <PageHeader
        title={contactName(contact)}
        description={contact.company ? `${contact.title ?? "Works"} at ${contact.company.name}` : undefined}
        actions={
          <>
            <ButtonLink href={`/contacts/${contact.id}/edit`} variant="secondary">
              Edit
            </ButtonLink>
            <form action={deleteContact.bind(null, contact.id)}>
              <Button type="submit" variant="ghost">
                Delete
              </Button>
            </form>
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader title="Details" />
          <dl className="divide-y divide-zinc-100 px-4 text-sm">
            {details.map((item) => (
              <div key={item.label} className="flex justify-between gap-4 py-2.5">
                <dt className="text-zinc-500">{item.label}</dt>
                <dd className="truncate text-right text-zinc-900">{item.value ?? "—"}</dd>
              </div>
            ))}
            {contact.company ? (
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-zinc-500">Company</dt>
                <dd>
                  <Link href={`/companies/${contact.company.id}`} className="text-brand-600 hover:underline">
                    {contact.company.name}
                  </Link>
                </dd>
              </div>
            ) : null}
          </dl>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader title="Activity" />
          <ReminderForm contactId={contact.id} />
          <ActivityForm action={addActivity.bind(null, { contactId: contact.id })} />
          <ActivityFeed activities={activities} currentUserId={user.id} />
        </Card>
      </div>
    </>
  );
}
