# Follow-ups

A follow-up is a reminder with a due date, on a contact, a deal, or on its own. The scheduling
rules are in `lib/reminders.ts`, with tests in `lib/reminders.test.ts`.

## When they're due

Reminders go out at one hour a day, 13:00 UTC: morning across the Americas, afternoon in Europe.
So every due date is snapped to that hour, and a date that falls on a Saturday or Sunday moves to
the next Monday. The quick choices are tomorrow, in 3 days and next week.

## How they're sent

```mermaid
sequenceDiagram
  participant S as Scheduler
  participant C as /api/cron/reminders
  participant DB as PostgreSQL
  participant R as Resend
  S->>C: GET with the cron secret, every 15 min
  C->>DB: due reminders not sent or done (200 at most)
  C->>R: one email per person, listing their follow-ups
  C->>DB: mark them sent
```

The route checks the `Authorization` header against `CRON_SECRET` in constant time. If an email
fails, its reminders stay unsent and the next run tries again. When there were more than 200 due,
the response says `more: true` so the scheduler can call again.

**Known issue:** two runs that overlap can both email the same reminders before either marks them
sent. It's listed in `norte/planes/hallazgos.md`.
