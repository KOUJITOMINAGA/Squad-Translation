import Link from "next/link";

const COLUMNS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "SOLUTIONS",
    links: [
      { href: "/components", label: "Components" },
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
  {
    heading: "LEGAL",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

const SOCIAL = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.94-1.79-2.94-1.8 0-2.08 1.4-2.08 2.85V21H9z",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    path: "M13.5 21v-7.5H16l.4-3H13.5V8.4c0-.87.24-1.46 1.5-1.46H16.5V4.35C16.2 4.31 15.2 4.2 14 4.2c-2.4 0-4 1.47-4 4.16V10.5H7.5v3H10V21z",
  },
  {
    label: "X (旧Twitter)",
    href: "https://x.com/",
    path: "M4 4l7.2 9.7L4.4 21H6l6-6.5 4.3 6.5H20l-7.5-10.2L19.4 4h-1.6l-5.6 6-4-6z",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-2 text-base font-bold text-slate-900">
              <span
                aria-hidden
                className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white"
              >
                衛
              </span>
              衛星部品カタログJP
            </Link>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              9系統・約60カテゴリで検索できる、衛星部品・衛星バス・地上支援機材（GSE）の参考カタログサイトです。
            </p>
            <div className="mt-5 flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-500 transition-colors hover:border-slate-900 hover:text-slate-900"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="text-xs font-semibold tracking-wide text-slate-400">{col.heading}</p>
                <ul className="mt-3 space-y-2">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-slate-600 hover:text-slate-950">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-6 text-xs leading-5 text-slate-400">
          <p>&copy; {new Date().getFullYear()} 衛星部品カタログJP | All rights reserved</p>
          <p>掲載企業名・製品名・商標は各社に帰属します。本サイトは参考カタログであり、特定サービスの公式サイトではありません。</p>
        </div>
      </div>
    </footer>
  );
}
