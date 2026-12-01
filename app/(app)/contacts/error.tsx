"use client";

import { ErrorState } from "@/components/ui/error-state";

export default function ContactsError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorState title="We couldn't load your contacts" error={error} reset={reset} />;
}
