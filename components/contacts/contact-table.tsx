import Link from "next/link";
import { contactName } from "@/lib/data/contacts";

type ContactRow = {
  id: string;
  firstName: string;
  lastName: string | null;
  email: string | null;
  title: string | null;
  company: { id: string; name: string } | null;
};

export function ContactTable({ contacts }: { contacts: ContactRow[] }) {
  return (
    <div className="overflow-x-auto rounded-lg bg-white ring-1 ring-zinc-200">
      <table className="min-w-full divide-y divide-zinc-200 text-sm">
        <thead className="bg-zinc-50 text-left text-zinc-600">
          <tr>
            <th scope="col" className="px-4 py-2.5 font-medium">Name</th>
            <th scope="col" className="px-4 py-2.5 font-medium">Company</th>
            <th scope="col" className="hidden px-4 py-2.5 font-medium md:table-cell">Email</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {contacts.map((contact) => (
            <tr key={contact.id} className="hover:bg-zinc-50">
              <td className="px-4 py-2.5">
                <Link href={`/contacts/${contact.id}`} className="font-medium text-zinc-900 hover:underline">
                  {contactName(contact)}
                </Link>
                {contact.title ? <div className="text-zinc-500">{contact.title}</div> : null}
              </td>
              <td className="px-4 py-2.5 text-zinc-700">
                {contact.company ? (
                  <Link href={`/companies/${contact.company.id}`} className="hover:underline">
                    {contact.company.name}
                  </Link>
                ) : (
                  <span className="text-zinc-400">—</span>
                )}
              </td>
              <td className="hidden px-4 py-2.5 text-zinc-700 md:table-cell">{contact.email ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
