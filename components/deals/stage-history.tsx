import type { DealStage } from "@/lib/generated/prisma/enums";
import { formatDate } from "@/lib/format";
import { STAGE_LABELS } from "@/lib/pipeline";

type StageChange = {
  id: string;
  fromStage: DealStage | null;
  toStage: DealStage;
  createdAt: Date;
  changedBy: { name: string | null; email: string } | null;
};

export function StageHistory({ changes }: { changes: StageChange[] }) {
  if (changes.length === 0) {
    return <p className="px-4 py-4 text-sm text-zinc-500">No stage changes recorded yet.</p>;
  }

  return (
    <ol className="flex flex-col gap-3 px-4 py-4 text-sm">
      {changes.map((change) => (
        <li key={change.id} className="flex flex-col">
          <span className="text-zinc-900">
            {change.fromStage
              ? `${STAGE_LABELS[change.fromStage]} → ${STAGE_LABELS[change.toStage]}`
              : `Created in ${STAGE_LABELS[change.toStage]}`}
          </span>
          <span className="text-xs text-zinc-500">
            {formatDate(change.createdAt)}
            {change.changedBy ? ` · ${change.changedBy.name ?? change.changedBy.email}` : null}
          </span>
        </li>
      ))}
    </ol>
  );
}
