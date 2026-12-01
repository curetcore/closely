import Link from "next/link";

export function TrialBanner({ isOwner }: { isOwner: boolean }) {
  return (
    <div className="rounded-md bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200">
      Your free trial has ended.{" "}
      {isOwner ? (
        <Link href="/settings/billing" className="font-semibold underline">
          Pick a plan
        </Link>
      ) : (
        "Ask a workspace owner to pick a plan"
      )}{" "}
      to keep adding contacts and teammates beyond the trial limits.
    </div>
  );
}
