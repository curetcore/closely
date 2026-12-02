# Decisions

What was decided in Closely and why. A new decision goes at the end with the next number; when
one changes another, the older row says so. Nothing is deleted.

| # | Decision | Date | State | What changed it |
|---|---|---|---|---|
| 1 | One workspace per team, at a flat monthly price | 2026-12-01 | In force | |
| 2 | Sign-in with Google only | 2026-12-01 | In force | |
| 3 | Server actions instead of a REST API | 2026-12-01 | In force | |
| 4 | Five fixed pipeline stages | 2026-12-01 | In force, until pipeline v2 lets a workspace rename them | |
| 5 | Money is stored in cents, as integers | 2026-12-01 | In force | |
| 6 | Follow-ups go out from a cron route, not a queue | 2026-12-01 | In force | |
| 7 | A workspace's plan changes only through the Stripe webhook | 2026-12-01 | In force | |

## 1. One workspace per team, at a flat monthly price

Small teams don't want per-seat math. Each plan has a seat limit and a contact limit instead
(`lib/plans.ts`), and the price stays the same when someone joins.

## 2. Sign-in with Google only

No passwords to store or reset, and every small team already has Google accounts. A sign-up form
would be one more thing to secure for no gain.

## 3. Server actions instead of a REST API

There is no public API yet, so forms call the server directly. Apart from Auth.js's own route, the
Stripe webhook and the reminders cron job are the only route handlers.

## 4. Five fixed pipeline stages

Lead, Qualified, Proposal, Won and Lost cover how small teams sell. Letting a workspace rename
them or add its own is planned in `norte/planes/pipeline-v2.md`, once someone asks for it.

## 5. Money is stored in cents, as integers

No floating point rounding on deal values or the forecast. Formatting to dollars happens only on
screen (`lib/format.ts`).

## 6. Follow-ups go out from a cron route, not a queue

A route an outside scheduler calls every 15 minutes is enough at this size, and it needs no extra
service. If a run fails, the reminders stay unsent and the next run retries them.

## 7. A workspace's plan changes only through the Stripe webhook

The app never sets a plan by itself after a payment page returns: Stripe is the one source of
truth, so a cancelled card or a failed renewal can't leave a workspace on a plan it doesn't pay for.
