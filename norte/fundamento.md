# Closely

## What it is

Closely is a lightweight CRM. It keeps contacts, companies and deals in one place, shows the
pipeline as a board, logs every note and call on the record it belongs to, and emails you when
it's time to follow up. A team sets it up in a minute instead of configuring it for a week.

## Who it's for

Small teams, 2 to 10 people, who sell to other businesses. They have outgrown a spreadsheet of
contacts but don't want a big sales tool with fields nobody fills in. They pay one flat monthly
price per workspace, not per seat.

## How it runs

- **One Next.js app** (App Router, React 19, server actions). There is no separate backend and no
  public API: forms call the server directly.
- **PostgreSQL through Prisma.** Every record belongs to a workspace, and every query is filtered
  by the current workspace's id.
- **Google sign-in through Auth.js**, with sessions stored in the database.
- **Stripe** for billing: Checkout to subscribe, the customer portal to change a card or cancel,
  and a webhook (`app/api/stripe/webhook`) that keeps each workspace's plan in sync.
- **Resend** sends the welcome, invite and follow-up emails, written with React Email.
- **A cron route** (`app/api/cron/reminders`) emails follow-ups that are due. An outside scheduler
  calls it every 15 minutes.

The modules, and what each one owns:

| Module | What it owns | Where it lives |
|---|---|---|
| Contacts and companies | The people you talk to and the businesses they work at | `app/(app)/contacts`, `app/(app)/companies`, `lib/data/contacts.ts` |
| Deals | Opportunities with a value, moving through five stages on a board | `app/(app)/deals`, `lib/pipeline.ts` |
| Activities | Notes, calls, emails and meetings on a contact or a deal | `components/activities`, `lib/data/activities.ts` |
| Follow-ups | Reminders with a due date, and the job that emails them | `app/(app)/reminders`, `lib/reminders.ts`, `app/api/cron/reminders` |
| Dashboard | Deals won this month, open pipeline, weighted forecast, follow-ups due | `app/(app)/dashboard`, `lib/data/dashboard.ts` |
| Team | Members of a workspace and email invites | `app/(app)/settings/team`, `lib/actions/team.ts` |
| Billing | Plans, their limits, Checkout, the portal and the webhook | `lib/plans.ts`, `lib/billing.ts`, `app/api/stripe` |
| Marketing site | Public home, pricing and changelog | `app/(marketing)` |

## Rules

- `lib` doesn't import from `components`
- `lib` doesn't import from `app`
- `emails` doesn't import from `app`
- `process.env` is read only in `lib/env.ts`, which validates it with Zod. The one exception is `prisma.config.ts`, which the Prisma CLI loads on its own
- Every section under `app/(app)` has its own `loading.tsx` and `error.tsx`
- Every server action that takes form input parses it with a Zod schema from `lib/validations` before touching the database
- Code in `lib/data` and `lib/actions` reaches records through the current workspace's id. The only exceptions are creating a workspace and accepting an invite
- Money is stored in cents, as integers

## What's not touched

- **The five pipeline stages** (Lead, Qualified, Proposal, Won, Lost). Custom stages are planned,
  not improvised: see `norte/planes/pipeline-v2.md`.
- **Sign-in is Google only.** No passwords, no sign-up form.
- **One flat price per workspace.** No per-seat billing.
- **A workspace's plan changes only through the Stripe webhook**, never from the app itself.

## The documents that rule

- `DECISIONS.md`: what was decided and why, one row per decision.
- `norte/planes/`: the plans in progress, with their tasks.
- `norte/planes/hallazgos.md`: what was found wrong in the project, one task per thing.
- `docs/`: how each part works, for whoever joins the team.
- `README.md`: how to run it locally.
