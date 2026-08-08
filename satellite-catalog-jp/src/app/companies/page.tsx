import Link from "next/link";
import type { Metadata } from "next";
import { companies } from "@/data/companies";
import { subsystems } from "@/data/subsystems";
import CompanyCard from "@/components/CompanyCard";

export const metadata: Metadata = {
  title: "企業一覧",
  description: "衛星部品・衛星バス・地上局サービスを手がける世界のメーカー一覧。",
};

type SearchParams = { [key: string]: string | string[] | undefined };

function toSingle(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function CompaniesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const q = toSingle(params.q)?.trim().toLowerCase() ?? "";
  const subsystemFilter = toSingle(params.subsystem) ?? "";

  const filtered = companies.filter((c) => {
    if (subsystemFilter && !c.subsystems.includes(subsystemFilter as (typeof c.subsystems)[number])) {
      return false;
    }
    if (q) {
      const haystack = [c.name, c.country, c.hq, c.summary, ...c.tags].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-white sm:text-3xl">企業一覧</h1>
      <p className="mt-2 text-sm text-slate-400">
        世界の衛星部品メーカー・衛星バスメーカー・地上局サービス事業者を掲載しています。
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/companies"
          className={`rounded-full px-3 py-1.5 text-sm ${
            !subsystemFilter ? "bg-sky-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
        >
          すべて
        </Link>
        {subsystems.map((s) => (
          <Link
            key={s.slug}
            href={{ pathname: "/companies", query: { subsystem: s.slug, ...(q && { q }) } }}
            className={`rounded-full px-3 py-1.5 text-sm ${
              subsystemFilter === s.slug ? "bg-sky-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            {s.icon} {s.shortName}
          </Link>
        ))}
      </div>

      <form action="/companies" method="GET" className="mt-6 flex max-w-md gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="企業名・国・キーワードで検索"
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
        />
        {subsystemFilter && <input type="hidden" name="subsystem" value={subsystemFilter} />}
        <button type="submit" className="rounded-md bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-500">
          検索
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-400">{filtered.length}社が見つかりました</p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-slate-800 p-10 text-center text-slate-400">
          条件に一致する企業が見つかりませんでした。
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CompanyCard key={c.slug} company={c} />
          ))}
        </div>
      )}
    </div>
  );
}
