"use client";

import { ErrorState } from "@/components/ui/error-state";

export default function RemindersError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorState title="We couldn't load your follow-ups" error={error} reset={reset} />;
}
