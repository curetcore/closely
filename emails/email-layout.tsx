import { Body, Container, Head, Html, Preview, Section, Text } from "@react-email/components";

export function EmailLayout({ preview, children }: { preview: string; children: React.ReactNode }) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{preview}</Preview>
      <Body style={{ backgroundColor: "#f4f4f5", fontFamily: "Inter, Helvetica, Arial, sans-serif" }}>
        <Container style={{ margin: "32px auto", maxWidth: "520px" }}>
          <Section style={{ backgroundColor: "#ffffff", borderRadius: "8px", padding: "32px" }}>
            {children}
          </Section>
          <Text style={{ color: "#71717a", fontSize: "12px", textAlign: "center" }}>
            Closely · A lightweight CRM for small teams
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

export const buttonStyle = {
  backgroundColor: "#4f46e5",
  borderRadius: "6px",
  color: "#ffffff",
  display: "inline-block",
  fontSize: "14px",
  fontWeight: 600,
  padding: "10px 16px",
  textDecoration: "none",
} as const;
