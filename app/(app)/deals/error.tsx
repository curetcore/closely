"use client";

import { ErrorState } from "@/components/ui/error-state";

export default function DealsError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorState title="We couldn't load the pipeline" error={error} reset={reset} />;
}
