import { Button, Heading, Text } from "@react-email/components";
import { EmailLayout, buttonStyle } from "./email-layout";

type TeamInviteEmailProps = {
  inviterName: string;
  workspaceName: string;
  acceptUrl: string;
};

export default function TeamInviteEmail({ inviterName, workspaceName, acceptUrl }: TeamInviteEmailProps) {
  return (
    <EmailLayout preview={`${inviterName} invited you to ${workspaceName} on Closely`}>
      <Heading as="h1" style={{ fontSize: "20px", margin: "0 0 16px" }}>
        Join {workspaceName} on Closely
      </Heading>
      <Text style={{ fontSize: "14px", lineHeight: "22px" }}>
        {inviterName} invited you to share contacts, deals and follow-ups with the team. Sign in with your
        Google account to accept.
      </Text>
      <Button href={acceptUrl} style={buttonStyle}>
        Accept invite
      </Button>
      <Text style={{ color: "#71717a", fontSize: "12px", marginTop: "24px" }}>
        This link works for 7 days. If you weren&apos;t expecting it, you can ignore this email.
      </Text>
    </EmailLayout>
  );
}
