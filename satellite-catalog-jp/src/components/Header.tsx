import Link from "next/link";
import SearchBar from "./SearchBar";

const navLinks = [
  { href: "/products", label: "部品カタログ" },
  { href: "/companies", label: "企業一覧" },
  { href: "/about", label: "このサイトについて" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-white">
            <span aria-hidden className="text-2xl">🛰️</span>
            衛星部品カタログJP
          </Link>
          <nav className="hidden gap-5 text-sm font-medium text-slate-300 sm:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <SearchBar />
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-slate-300 sm:hidden">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
