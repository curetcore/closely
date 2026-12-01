import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-zinc-500 lg:px-8">
        <span>© {new Date().getFullYear()} Closely</span>
        <nav className="flex gap-6">
          <Link href="/pricing" className="hover:text-zinc-900">
            Pricing
          </Link>
          <Link href="/changelog" className="hover:text-zinc-900">
            Changelog
          </Link>
        </nav>
        <a href="https://www.instagram.com/ronaldships/" className="hover:text-zinc-900">
          Made by Ronaldo Paulino
        </a>
      </div>
    </footer>
  );
}
