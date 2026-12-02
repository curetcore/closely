# The pipeline

A deal moves through five stages: Lead, Qualified, Proposal, Won and Lost. The rules live in
`lib/pipeline.ts`, with their tests in `lib/pipeline.test.ts`.

```mermaid
flowchart LR
  Lead --> Qualified --> Proposal --> Won
  Proposal --> Lost
  subgraph open [Open: counted in the pipeline]
    Lead
    Qualified
    Proposal
  end
  subgraph closed [Closed: stamped with closedAt]
    Won
    Lost
  end
```

The board shows the usual path, but a deal can be moved to any stage, including back to an open
one when a lost client comes back.

## What the dashboard counts

- **Open pipeline**: the value of every deal that isn't won or lost.
- **Weighted forecast**: each open deal counted at its stage's chance of closing — Lead 10%,
  Qualified 30%, Proposal 60% — rounded to whole cents per deal.
- **Won this month**: deals won in the current calendar month, in UTC.

## Moving a deal

`moveDealStage` (`lib/actions/deals.ts`) asks `planStageMove` what changes: closing a deal stamps
`closedAt`, reopening it clears the stamp, and moving to the same stage does nothing. Every move is
saved as a `DealStageChange`, which is the history shown on the deal's page.

What comes next for the pipeline — dragging deals on the board, time per stage, custom stages —
is in `norte/planes/pipeline-v2.md`.
