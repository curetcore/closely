import type { Metadata } from "next";
import { CHANGELOG } from "@/lib/changelog";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Changelog",
  description: "What's new in Closely.",
};

export default function ChangelogPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-12 px-4 py-20">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900">Changelog</h1>
        <p className="text-zinc-600">Everything we ship, newest first.</p>
      </div>
      {CHANGELOG.map((entry) => (
        <article key={entry.date} className="flex flex-col gap-3 border-l-2 border-zinc-200 pl-6">
          <time dateTime={entry.date} className="text-sm text-zinc-500">
            {formatDate(new Date(`${entry.date}T00:00:00Z`))}
          </time>
          <h2 className="text-lg font-semibold text-zinc-900">{entry.title}</h2>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm/6 text-zinc-700">
            {entry.changes.map((change) => (
              <li key={change}>{change}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
