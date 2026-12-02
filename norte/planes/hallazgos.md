# Findings

What the agents found wrong in Closely, one task per thing with its proof. A task is checked in the
commit that fixes it; one that won't be fixed is marked `- [-]` with the reason beside it.

## Open

- [ ] broken: two cron runs that overlap both read the same due follow-ups before either marks them sent, so the person gets the email twice (app/api/cron/reminders/route.ts:29)
- [ ] broken: if the invite email fails to send, the invite is already saved but the person adding a teammate sees an error page instead of a message (lib/actions/team.ts:53)
- [ ] missing: record ids passed to actions like "delete" or "mark done" aren't run through Zod; they only reach queries filtered by workspace, so a bad id finds nothing, but it isn't validated up front (lib/actions/reminders.ts:45)
