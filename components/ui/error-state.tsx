"use client";

import { useEffect } from "react";
import { Button } from "./button";

type ErrorStateProps = {
  title: string;
  error: Error & { digest?: string };
  reset: () => void;
};

export function ErrorState({ title, error, reset }: ErrorStateProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="flex flex-col items-start gap-3 rounded-lg bg-white p-6 ring-1 ring-red-200">
      <h2 className="text-base font-semibold text-zinc-900">{title}</h2>
      <p className="text-sm text-zinc-600">
        Something went wrong on our side. Try again, and if it keeps happening, let us know
        {error.digest ? ` (reference ${error.digest})` : ""}.
      </p>
      <Button variant="secondary" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
