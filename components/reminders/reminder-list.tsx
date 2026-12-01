import Link from "next/link";
import { CheckIcon } from "@heroicons/react/20/solid";
import { completeReminder } from "@/lib/actions/reminders";
import { contactName, formatDate } from "@/lib/format";
import { reminderStatus, type ReminderStatus } from "@/lib/reminders";
import { Badge, type BadgeColor } from "@/components/ui/badge";

type ReminderItem = {
  id: string;
  title: string;
  dueAt: Date;
  completedAt: Date | null;
  contact: { id: string; firstName: string; lastName: string | null } | null;
  deal: { id: string; title: string } | null;
};

const statusBadge: Record<ReminderStatus, { label: string; color: BadgeColor }> = {
  overdue: { label: "Overdue", color: "red" },
  "due-today": { label: "Today", color: "amber" },
  upcoming: { label: "Upcoming", color: "zinc" },
  done: { label: "Done", color: "green" },
};

export function ReminderList({ reminders, now }: { reminders: ReminderItem[]; now: Date }) {
  return (
    <ul className="divide-y divide-zinc-100">
      {reminders.map((reminder) => {
        const status = statusBadge[reminderStatus(reminder, now)];
        return (
          <li key={reminder.id} className="flex items-center gap-3 px-4 py-3">
            {reminder.completedAt ? (
              <CheckIcon className="size-5 text-green-600" aria-label="Done" />
            ) : (
              <form action={completeReminder.bind(null, reminder.id)}>
                <button
                  type="submit"
                  className="flex size-5 items-center justify-center rounded-full ring-1 ring-zinc-300 hover:ring-brand-600"
                  aria-label={`Mark “${reminder.title}” as done`}
                />
              </form>
            )}
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium text-zinc-900">{reminder.title}</span>
              <span className="truncate text-xs text-zinc-500">
                {reminder.contact ? (
                  <Link href={`/contacts/${reminder.contact.id}`} className="hover:underline">
                    {contactName(reminder.contact)}
                  </Link>
                ) : null}
                {reminder.contact && reminder.deal ? " · " : null}
                {reminder.deal ? (
                  <Link href={`/deals/${reminder.deal.id}`} className="hover:underline">
                    {reminder.deal.title}
                  </Link>
                ) : null}
              </span>
            </div>
            <span className="text-xs text-zinc-500">{formatDate(reminder.dueAt)}</span>
            <Badge color={status.color}>{status.label}</Badge>
          </li>
        );
      })}
    </ul>
  );
}
