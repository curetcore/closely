import { Button, Heading, Link, Text } from "@react-email/components";
import { EmailLayout, buttonStyle } from "./email-layout";

export type FollowUpItem = {
  title: string;
  /** What the reminder is about, e.g. a contact's name or a deal title. */
  context: string | null;
  url: string;
};

type FollowUpReminderEmailProps = {
  name: string | null;
  items: FollowUpItem[];
  remindersUrl: string;
};

export default function FollowUpReminderEmail({ name, items, remindersUrl }: FollowUpReminderEmailProps) {
  const count = items.length;
  return (
    <EmailLayout preview={count === 1 ? `Follow up: ${items[0]?.title}` : `${count} follow-ups due today`}>
      <Heading as="h1" style={{ fontSize: "20px", margin: "0 0 16px" }}>
        {name ? `Morning, ${name}.` : "Morning."} {count === 1 ? "One follow-up is due." : `${count} follow-ups are due.`}
      </Heading>
      {items.map((item) => (
        <Text key={item.url + item.title} style={{ fontSize: "14px", margin: "0 0 8px" }}>
          <Link href={item.url} style={{ color: "#4f46e5", fontWeight: 600 }}>
            {item.title}
          </Link>
          {item.context ? ` · ${item.context}` : null}
        </Text>
      ))}
      <Button href={remindersUrl} style={{ ...buttonStyle, marginTop: "16px" }}>
        Open your follow-ups
      </Button>
    </EmailLayout>
  );
}
