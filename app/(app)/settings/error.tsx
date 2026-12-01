"use client";

import { ErrorState } from "@/components/ui/error-state";

export default function SettingsError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorState title="We couldn't load settings" error={error} reset={reset} />;
}
