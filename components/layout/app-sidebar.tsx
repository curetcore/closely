"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BellAlertIcon,
  BuildingOffice2Icon,
  Cog6ToothIcon,
  FunnelIcon,
  HomeIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import { cn } from "@/lib/cn";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: HomeIcon },
  { name: "Contacts", href: "/contacts", icon: UsersIcon },
  { name: "Companies", href: "/companies", icon: BuildingOffice2Icon },
  { name: "Deals", href: "/deals", icon: FunnelIcon },
  { name: "Follow-ups", href: "/reminders", icon: BellAlertIcon },
  { name: "Settings", href: "/settings", icon: Cog6ToothIcon },
];

export function AppSidebar({ workspaceName }: { workspaceName: string }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-6">
      <div className="flex flex-col px-2">
        <span className="text-sm font-semibold text-brand-600">Closely</span>
        <span className="truncate text-sm text-zinc-500">{workspaceName}</span>
      </div>
      <ul className="flex flex-col gap-1">
        {navigation.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm font-medium",
                  active ? "bg-zinc-100 text-zinc-900" : "text-zinc-600 hover:bg-zinc-50",
                )}
              >
                <item.icon className="size-5 shrink-0" aria-hidden="true" />
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
