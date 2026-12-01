"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const tabs = [
  { name: "General", href: "/settings" },
  { name: "Team", href: "/settings/team" },
  { name: "Billing", href: "/settings/billing" },
];

export function SettingsNav() {
  const pathname = usePathname();
  return (
    <nav className="flex gap-6 border-b border-zinc-200" aria-label="Settings">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          aria-current={pathname === tab.href ? "page" : undefined}
          className={cn(
            "-mb-px border-b-2 px-1 pb-3 text-sm font-medium",
            pathname === tab.href
              ? "border-brand-600 text-brand-700"
              : "border-transparent text-zinc-500 hover:text-zinc-800",
          )}
        >
          {tab.name}
        </Link>
      ))}
    </nav>
  );
}
