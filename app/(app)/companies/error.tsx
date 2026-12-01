"use client";

import { ErrorState } from "@/components/ui/error-state";

export default function CompaniesError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorState title="We couldn't load your companies" error={error} reset={reset} />;
}
