import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

const links = [
  { name: "Pricing", href: "/pricing" },
  { name: "Changelog", href: "/changelog" },
];

export function SiteHeader() {
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-5 lg:px-8">
      <Link href="/" className="text-base font-semibold text-zinc-900">
        Closely
      </Link>
      <nav className="flex items-center gap-6 text-sm">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="text-zinc-600 hover:text-zinc-900">
            {link.name}
          </Link>
        ))}
        <ButtonLink href="/sign-in" variant="secondary">
          Sign in
        </ButtonLink>
      </nav>
    </header>
  );
}
