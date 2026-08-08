import Link from "next/link";
import type { Metadata } from "next";
import { companies } from "@/data/companies";
import { subsystems } from "@/data/subsystems";
import VendorCard from "@/components/VendorCard";

export const metadata: Metadata = {
  title: "企業一覧",
  description: "衛星部品・衛星バス・地上支援機材（GSE）を手がける世界のメーカー・サービス事業者一覧。",
};

type SearchParams = { [key: string]: string | string[] | undefined };

function toSingle(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function VendorsPage({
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
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">企業一覧</h1>
      <p className="mt-2 text-sm text-slate-500">
        世界の衛星部品メーカー・衛星バスメーカー・GSEメーカー、および地上局サービス事業者を掲載しています。
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/vendors"
          className={`rounded-full px-3 py-1.5 text-sm ${
            !subsystemFilter ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          すべて
        </Link>
        {subsystems.map((s) => (
          <Link
            key={s.slug}
            href={{ pathname: "/vendors", query: { subsystem: s.slug, ...(q && { q }) } }}
            className={`rounded-full px-3 py-1.5 text-sm ${
              subsystemFilter === s.slug ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {s.shortName}
          </Link>
        ))}
      </div>

      <form action="/vendors" method="GET" className="mt-6 flex max-w-md gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="企業名・国・キーワードで検索"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
        />
        {subsystemFilter && <input type="hidden" name="subsystem" value={subsystemFilter} />}
        <button type="submit" className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
          検索
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-500">{filtered.length}社が見つかりました</p>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-lg border border-dashed border-slate-300 p-10 text-center text-slate-500">
          条件に一致する企業が見つかりませんでした。
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <VendorCard key={c.slug} company={c} />
          ))}
        </div>
      )}
    </div>
  );
}
