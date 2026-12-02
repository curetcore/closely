# Integrations

Small teams already live in Gmail and Slack, and most arrive with a spreadsheet of contacts.
This plan connects Closely to those, so nobody has to copy things over by hand.

## O1. Import contacts from a CSV

**Why.** Most teams arrive with a spreadsheet; typing it in again is where they give up.

**Done when.** A team uploads its spreadsheet and has its contacts in Closely, with duplicates skipped and the plan's limit respected.

- [ ] Upload a CSV of contacts from the contacts page
- [ ] Match the file's columns to contact fields, with a preview before anything is saved
- [ ] Skip rows whose email already exists, and say how many were skipped
- [ ] Respect the plan's contact limit and say clearly when the file is too big for it

## O2. Gmail sync

**Why.** The conversation with a client happens in Gmail, and a CRM that doesn't see it is always out of date.

**Done when.** Emails with a contact show up on that contact on their own, and each person can turn it off.

- [ ] Connect a Gmail account from settings (read-only access)
- [ ] Log emails sent to or received from a contact as activities on that contact
- [ ] Let each person turn sync off and remove what was imported

## O3. Slack alerts

**Why.** A won deal nobody hears about is a celebration missed, and a follow-up in an inbox is easy to ignore.

**Done when.** The team's channel hears about every won deal, and each person gets their follow-ups in Slack too.

- [ ] Connect a Slack workspace and pick a channel
- [ ] Post to the channel when a deal is won
- [ ] Send each person their due follow-ups as a Slack message, as well as by email
