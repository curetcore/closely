import { cn } from "@/lib/cn";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("rounded-lg bg-white shadow-xs ring-1 ring-zinc-200", className)}
      {...props}
    />
  );
}

export function CardHeader({ title, action }: { title: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-4 py-3">
      <h2 className="text-sm font-semibold text-zinc-900">{title}</h2>
      {action}
    </div>
  );
}
