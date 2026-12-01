import Link from "next/link";

type StatCardProps = {
  label: string;
  value: string;
  detail?: string;
  href: string;
};

export function StatCard({ label, value, detail, href }: StatCardProps) {
  return (
    <Link href={href} className="flex flex-col gap-1 rounded-lg bg-white p-5 ring-1 ring-zinc-200 hover:ring-zinc-300">
      <span className="text-sm text-zinc-500">{label}</span>
      <span className="text-2xl/8 font-semibold tracking-tight text-zinc-900">{value}</span>
      {detail ? <span className="text-xs text-zinc-500">{detail}</span> : null}
    </Link>
  );
}
