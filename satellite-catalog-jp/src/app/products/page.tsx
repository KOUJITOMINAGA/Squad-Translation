import Link from "next/link";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { companies } from "@/data/companies";
import { subsystems, getSubsystem } from "@/data/subsystems";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "部品カタログ",
  description: "サブシステム・企業・キーワードで衛星部品を検索・絞り込みできます。",
};

type SearchParams = { [key: string]: string | string[] | undefined };

function toSingle(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const q = toSingle(params.q)?.trim().toLowerCase() ?? "";
  const subsystemFilter = toSingle(params.subsystem) ?? "";
  const companyFilter = toSingle(params.company) ?? "";

  const filtered = products.filter((p) => {
    if (subsystemFilter && p.subsystem !== subsystemFilter) return false;
    if (companyFilter && p.companySlug !== companyFilter) return false;
    if (q) {
      const company = companies.find((c) => c.slug === p.companySlug);
      const haystack = [p.name, p.category, p.summary, company?.name, ...p.tags]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const activeSubsystem = subsystemFilter ? getSubsystem(subsystemFilter) : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-white sm:text-3xl">部品カタログ</h1>
      <p className="mt-2 text-sm text-slate-400">
        姿勢制御・電源・推進・通信・構造・衛星バス・地上系まで、サブシステム別に部品を絞り込めます。
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-8">
          <form action="/products" method="GET">
            <label htmlFor="q" className="text-sm font-semibold text-slate-200">
              キーワード検索
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="q"
                type="text"
                name="q"
                defaultValue={q}
                placeholder="部品名・企業名など"
                className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
              />
              {subsystemFilter && <input type="hidden" name="subsystem" value={subsystemFilter} />}
              {companyFilter && <input type="hidden" name="company" value={companyFilter} />}
              <button
                type="submit"
                className="rounded-md bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-500"
              >
                検索
              </button>
            </div>
          </form>

          <div>
            <p className="text-sm font-semibold text-slate-200">サブシステムで絞り込み</p>
            <ul className="mt-2 space-y-1 text-sm">
              <li>
                <Link
                  href={{ pathname: "/products", query: { ...(q && { q }), ...(companyFilter && { company: companyFilter }) } }}
                  className={`block rounded px-2 py-1.5 ${
                    !subsystemFilter ? "bg-sky-600/20 text-sky-300" : "text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  すべて
                </Link>
              </li>
              {subsystems.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={{
                      pathname: "/products",
                      query: { subsystem: s.slug, ...(q && { q }), ...(companyFilter && { company: companyFilter }) },
                    }}
                    className={`flex items-center gap-2 rounded px-2 py-1.5 ${
                      subsystemFilter === s.slug ? "bg-sky-600/20 text-sky-300" : "text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <span aria-hidden>{s.icon}</span>
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {companyFilter && (
            <div>
              <p className="text-sm font-semibold text-slate-200">企業で絞り込み中</p>
              <Link
                href={{ pathname: "/products", query: { ...(q && { q }), ...(subsystemFilter && { subsystem: subsystemFilter }) } }}
                className="mt-2 inline-block rounded bg-slate-800 px-2 py-1 text-xs text-slate-300 hover:bg-slate-700"
              >
                {companies.find((c) => c.slug === companyFilter)?.name ?? companyFilter} ✕ 解除
              </Link>
            </div>
          )}
        </aside>

        <div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-400">
              {activeSubsystem ? `${activeSubsystem.name} ・ ` : ""}
              {filtered.length}件の部品が見つかりました
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-lg border border-dashed border-slate-800 p-10 text-center text-slate-400">
              条件に一致する部品が見つかりませんでした。検索条件を変更してください。
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
