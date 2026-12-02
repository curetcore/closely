# How Closely is built

Closely is one Next.js app. Pages render on the server, forms call server actions, and the only
route handlers are Auth.js, the Stripe webhook and the reminders cron job.

```mermaid
flowchart LR
  Person -->|Google sign-in| App[Next.js app]
  App -->|server actions| Lib[lib: data, actions, rules]
  Lib --> DB[(PostgreSQL)]
  Lib -->|emails| Resend
  Stripe -->|webhook| App
  Scheduler -->|every 15 min| Cron[cron route] --> Lib
```

## The layers

| Folder | What goes there | What it may import |
|---|---|---|
| `app/` | Routes: `(marketing)` public pages, `(app)` the signed-in product, `api/` webhooks and cron | everything |
| `components/` | UI, grouped by feature; `components/ui` holds the shared primitives | `lib`, other components |
| `lib/` | Everything that isn't UI: data access, server actions, validation, billing, rules | only `lib` (ESLint enforces it) |
| `emails/` | React Email templates | `lib` |
| `prisma/` | The schema and its migrations | — |

## Where a request goes

1. A page in `app/(app)` calls `requireWorkspace()` (`lib/session.ts`), which sends anyone without a
   session to sign in and anyone without a workspace to onboarding.
2. It reads through `lib/data/*`, always passing the current workspace's id.
3. A form posts to a server action in `lib/actions/*`, which parses the input with a Zod schema
   from `lib/validations` before it writes.
4. The action revalidates the pages that show what changed.

## Every record belongs to a workspace

Companies, contacts, deals, activities, reminders and invites all carry a `workspaceId`, and every
query filters by it. That's what keeps one team from ever seeing another team's data, so a new
query that forgets it is a bug even if it seems to work.
