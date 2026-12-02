# Pipeline v2

The board works, but moving deals is slow and it doesn't tell you what's likely to close.
This plan makes the pipeline faster to update and more honest about the forecast.

## O1. An honest forecast

**Why.** Open pipeline value counts a deal in Lead the same as one about to sign, so the number on the dashboard promises money that isn't coming.

**Done when.** The dashboard counts each open deal at its stage's chance, and every deal shows how it got where it is.

- [x] Give each stage a chance of closing (Lead 10%, Qualified 30%, Proposal 60%)
- [x] Show a weighted forecast on the dashboard: each open deal counted at its stage's chance
- [x] Record every stage change: from where, to where, who moved it and when
- [x] Show a deal's stage history on its page

## O2. Move deals in one gesture

**Why.** Opening a deal to change its stage is three clicks; on a board it should be one drag.

**Done when.** A deal is dragged to another column and the board shows it there at once, while the move saves.

- [ ] Drag a deal from one column to another on the board
- [ ] The board updates right away while the move is saved in the background

## O3. A pipeline that fits each team

**Why.** Five fixed stages cover most small teams, but not all of them, and nobody can see where deals get stuck.

**Done when.** A workspace sees how long deals sit in each stage, and can rename the stages or add its own.

- [ ] Show how long deals sit in each stage on average
- [ ] Let a workspace rename stages or add its own
