# Closely

A lightweight CRM for small teams. Contacts and companies, deals on a pipeline board,
notes and calls on every record, follow-up reminders by email, team invites and Stripe
billing. Built to be set up in a minute, not configured for a week.

What Closely is for and the rules every change keeps live in [`norte/fundamento.md`](norte/fundamento.md).
What was decided and why is in [`DECISIONS.md`](DECISIONS.md), the plans in progress are in
[`norte/planes/`](norte/planes), and how each part works is in [`docs/`](docs).

## Stack

- Next.js 16 (App Router, server actions), React 19, TypeScript (strict)
- Tailwind CSS v4, Heroicons
- PostgreSQL with Prisma 7 (`@prisma/adapter-pg`)
- Auth.js v5 with Google sign-in, sessions in the database
- Stripe Checkout, the customer portal and webhooks for billing
- Resend and React Email for reminder, invite and welcome emails
- Zod for validation, Vitest for tests

## Project layout

```
app/          routes: (marketing) public pages, (app) the signed-in product, api/ webhooks and cron
components/   UI, grouped by feature; components/ui holds the small shared primitives
lib/          everything that isn't UI: data access, server actions, validation, billing, rules
emails/       React Email templates
prisma/       schema and migrations
docs/         how each part works: architecture, data model, pipeline, follow-ups, billing, team
norte/        what Closely is, its rules, its plans and what was found wrong
```

## Running it locally

You need Node 24+ (it ships npm 11, which wrote the lock file) and a PostgreSQL database.

```bash
npm install                 # also generates the Prisma client
cp .env.example .env        # then fill in the values
npx prisma migrate dev      # create the tables
npm run dev                 # http://localhost:3000
```

For sign-in, create an OAuth client in Google Cloud with
`http://localhost:3000/api/auth/callback/google` as the redirect URI.

For billing, create two monthly prices in Stripe (Starter and Team), put their ids in `.env`, and
forward webhooks while you develop:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Reminder emails go out when something calls the cron route. Point any scheduler at it every
15 minutes:

```bash
curl -H "Authorization: Bearer $CRON_SECRET" http://localhost:3000/api/cron/reminders
```

## Checks

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm test            # vitest
```

The tests cover the rules that are easy to get wrong: pipeline value, the weighted forecast
and stage moves (`lib/pipeline.test.ts`), plan limits and subscription status
(`lib/plans.test.ts`), and when follow-ups are scheduled and sent (`lib/reminders.test.ts`).
