# Team and invites

A workspace has one or more members, each an `OWNER` or a `MEMBER`. Owners invite people from
**Settings → Team**.

1. The owner types an email and a role. If the plan has no seat left, the invite is refused with
   the plan's limit.
2. Closely saves the invite with a hashed token that expires in 7 days. Inviting the same person
   again replaces the old link.
3. It emails the link (`emails/team-invite.tsx`).
4. Whoever opens `/invite/<token>` and signs in with that email joins the workspace.

Owners can revoke a pending invite. The first time anyone signs in, Closely sends a welcome email.

**Known issue:** if the invite email fails to send, the invite is saved but the owner sees an
error page. It's listed in `norte/planes/hallazgos.md`.
