export type ChangelogEntry = {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  title: string;
  changes: string[];
};

/** Newest first. Shown on the public /changelog page. */
export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-12-01",
    title: "Closely is open",
    changes: [
      "Contacts and companies, with search",
      "Deals on a pipeline board: Lead, Qualified, Proposal, Won and Lost",
      "Notes, calls, emails and meetings logged on any contact or deal",
      "Follow-up reminders, emailed the morning they're due",
      "Invite your team by email",
      "Starter and Team plans, paid through Stripe",
    ],
  },
];
