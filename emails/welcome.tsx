import { Button, Heading, Text } from "@react-email/components";
import { EmailLayout, buttonStyle } from "./email-layout";

type WelcomeEmailProps = {
  name: string | null;
  appUrl: string;
};

export default function WelcomeEmail({ name, appUrl }: WelcomeEmailProps) {
  return (
    <EmailLayout preview="Welcome to Closely. Here's how to get going in five minutes.">
      <Heading as="h1" style={{ fontSize: "20px", margin: "0 0 16px" }}>
        Welcome to Closely{name ? `, ${name}` : ""}
      </Heading>
      <Text style={{ fontSize: "14px", lineHeight: "22px" }}>
        Three things get most teams going in five minutes:
      </Text>
      <Text style={{ fontSize: "14px", lineHeight: "22px", margin: "0 0 4px" }}>
        1. Add the five people you&apos;re talking to most right now.
      </Text>
      <Text style={{ fontSize: "14px", lineHeight: "22px", margin: "0 0 4px" }}>
        2. Create a deal for each open opportunity and drop it in the right stage.
      </Text>
      <Text style={{ fontSize: "14px", lineHeight: "22px", margin: "0 0 16px" }}>
        3. Set a follow-up on anything you&apos;re waiting on. We&apos;ll email you when it&apos;s due.
      </Text>
      <Button href={appUrl} style={buttonStyle}>
        Open Closely
      </Button>
      <Text style={{ color: "#71717a", fontSize: "12px", marginTop: "24px" }}>
        Questions? Just reply to this email; a real person reads it.
      </Text>
    </EmailLayout>
  );
}
