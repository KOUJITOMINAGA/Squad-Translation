"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_GROUPS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "SOLUTIONS",
    links: [
      { href: "/components", label: "部品カタログ" },
      { href: "/vendors", label: "企業一覧" },
      { href: "/insights", label: "Insights" },
      { href: "/tools", label: "Tools" },
    ],
  },
  {
    heading: "SUPPORT",
    links: [
      { href: "/api-access", label: "API Access" },
      { href: "/contact", label: "Contact" },
      { href: "/vendor-program", label: "Vendor Program" },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { href: "/about", label: "About" },
      { href: "/careers", label: "Careers" },
    ],
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          type="button"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-slate-700 transition-colors hover:bg-slate-100"
        >
          {open ? (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>

        <Link href="/" className="flex items-center gap-2 text-base font-bold tracking-tight text-slate-900">
          <span
            aria-hidden
            className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white"
          >
            衛
          </span>
          衛星部品カタログJP
        </Link>

        <Link
          href="/components"
          className="hidden rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-slate-700 sm:block"
        >
          カタログを見る
        </Link>
          <span className="w-10 sm:hidden" aria-hidden />
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-slate-950/50"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="relative flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="text-base font-bold text-slate-900">メニュー</span>
              <button
                type="button"
                aria-label="メニューを閉じる"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <form action="/search/" method="GET" className="mt-6 flex gap-2">
              <input
                type="text"
                name="q"
                placeholder="部品・企業を検索"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700"
              >
                検索
              </button>
            </form>

            <nav className="mt-8 space-y-8">
              {NAV_GROUPS.map((group) => (
                <div key={group.heading}>
                  <p className="text-xs font-semibold tracking-wide text-slate-400">{group.heading}</p>
                  <ul className="mt-3 space-y-2">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="text-sm font-medium text-slate-700 hover:text-slate-950"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
