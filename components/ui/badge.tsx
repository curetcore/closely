import { cn } from "@/lib/cn";

export type BadgeColor = "zinc" | "blue" | "indigo" | "amber" | "green" | "red";

const colors: Record<BadgeColor, string> = {
  zinc: "bg-zinc-100 text-zinc-700",
  blue: "bg-blue-50 text-blue-700",
  indigo: "bg-indigo-50 text-indigo-700",
  amber: "bg-amber-50 text-amber-800",
  green: "bg-green-50 text-green-700",
  red: "bg-red-50 text-red-700",
};

export function Badge({ color = "zinc", children }: { color?: BadgeColor; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
        colors[color],
      )}
    >
      {children}
    </span>
  );
}
