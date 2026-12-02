# Plans and billing

Prices live in Stripe. Closely only knows what each plan allows (`lib/plans.ts`), so it can show
the pricing page and check limits before a write.

| Plan | Price | People | Contacts |
|---|---|---|---|
| Trial | free for 14 days | 2 | 250 |
| Starter | $19 / month | 3 | 2,000 |
| Team | $49 / month | 10 | 20,000 |

Seats count members plus invites not yet accepted. A workspace over its contact limit can't add
more contacts until it upgrades; when the trial ends, the app says so.

## How a plan changes

```mermaid
sequenceDiagram
  participant P as Owner
  participant A as Closely
  participant S as Stripe
  P->>A: choose a plan in billing settings
  A->>S: create a Checkout session
  P->>S: pay
  S->>A: webhook: checkout completed, subscription created or updated
  A->>A: set the workspace's plan from the subscription
```

The webhook (`app/api/stripe/webhook/route.ts`) is the only thing that changes a plan
(decision 7 in `DECISIONS.md`). Active, trialing and past-due subscriptions keep the paid plan; an
ended subscription or an unknown price falls back to the trial's limits. Changing the card or
cancelling happens in the Stripe customer portal.
