# Integrations

Small teams already live in Gmail and Slack, and most arrive with a spreadsheet of contacts.
This plan connects Closely to those, so nobody has to copy things over by hand.

## CSV import

- [ ] Upload a CSV of contacts from the contacts page
- [ ] Match the file's columns to contact fields, with a preview before anything is saved
- [ ] Skip rows whose email already exists, and say how many were skipped
- [ ] Respect the plan's contact limit and say clearly when the file is too big for it

## Gmail sync

- [ ] Connect a Gmail account from settings (read-only access)
- [ ] Log emails sent to or received from a contact as activities on that contact
- [ ] Let each person turn sync off and remove what was imported

## Slack alerts

- [ ] Connect a Slack workspace and pick a channel
- [ ] Post to the channel when a deal is won
- [ ] Send each person their due follow-ups as a Slack message, as well as by email
