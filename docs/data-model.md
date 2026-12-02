# The data model

The schema is `prisma/schema.prisma`. Money is stored in cents, as integers.

```mermaid
erDiagram
  Workspace ||--o{ Membership : has
  User ||--o{ Membership : has
  Workspace ||--o{ Invite : sends
  Workspace ||--o{ Company : owns
  Company ||--o{ Contact : employs
  Workspace ||--o{ Deal : owns
  Contact ||--o{ Deal : "is on"
  Deal ||--o{ DealStageChange : records
  Contact ||--o{ Activity : logs
  Deal ||--o{ Activity : logs
  Contact ||--o{ Reminder : has
  Deal ||--o{ Reminder : has
```

| Model | What it is |
|---|---|
| `Workspace` | A team. It has a plan (`TRIAL`, `STARTER` or `TEAM`) and its Stripe customer and subscription |
| `Membership` | A person on a workspace, as `OWNER` or `MEMBER` |
| `Invite` | A pending invitation: the email, the role, a hashed token and when it expires (7 days) |
| `Company`, `Contact` | The businesses and the people at them |
| `Deal` | An opportunity: a title, a value in cents, a stage and, once won or lost, `closedAt` |
| `DealStageChange` | One row per stage move: from, to, who and when |
| `Activity` | A note, call, email or meeting on a contact or a deal |
| `Reminder` | A follow-up: who it's for, when it's due, and when it was sent and completed |

`User`, `Account`, `Session` and `VerificationToken` are the tables Auth.js needs for Google sign-in.
