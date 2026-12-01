# Closely

Closely is a lightweight CRM for small teams (2 to 10 people) who sell to other businesses
and have outgrown a spreadsheet, but don't want to configure a big sales tool.
It keeps contacts, companies and deals in one place, shows the pipeline as a board, and
emails you when it's time to follow up. Teams pay a flat monthly price per workspace.

## Modules

- **Contacts and companies**: the people you talk to and the businesses they work at.
- **Deals**: opportunities with a value, moving through five stages (Lead, Qualified,
  Proposal, Won, Lost), shown as a board.
- **Activities**: notes, calls, emails and meetings logged on a contact or a deal.
- **Follow-ups**: reminders with a due date; a scheduled job emails them when they're due.
- **Dashboard**: the home screen. Deals won this month, open pipeline value, follow-ups due.
- **Team**: members of a workspace and email invites.
- **Billing**: plans, Stripe Checkout, the Stripe customer portal and the webhook that keeps
  the plan in sync.
- **Marketing site**: public home, pricing and changelog pages.

## Rules

- `process.env` is read only in `lib/env.ts` (and in `prisma.config.ts`, which the Prisma CLI
  loads on its own).

## Decisions

- **One workspace per team, flat price.** Small teams don't want per-seat math; each plan has
  a seat and contact limit instead.
- **Google sign-in only.** No passwords to store or reset, and every small team already has
  Google accounts.
- **Server actions instead of a REST API.** There is no public API yet, so forms call the server
  directly. Webhooks and the cron job are the only route handlers.
- **Fixed pipeline stages.** Five stages cover how small teams sell. Custom stages can wait
  until someone asks for them.
- **Money is stored in cents as integers.** No floating point rounding on deal values.
