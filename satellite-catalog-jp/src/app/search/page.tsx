import Link from "next/link";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { companies } from "@/data/companies";
import { categories } from "@/data/categories";
import { getSubsystem } from "@/data/subsystems";
import ProductCard from "@/components/ProductCard";
import VendorCard from "@/components/VendorCard";
import CategoryIcon from "@/components/CategoryIcon";

export const metadata: Metadata = {
  title: "検索結果",
  description: "部品・企業・カテゴリを横断して検索します。",
};

type SearchParams = { [key: string]: string | string[] | undefined };

function toSingle(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const q = toSingle(params.q)?.trim().toLowerCase() ?? "";

  const matchedProducts = q
    ? products.filter((p) => {
        const company = companies.find((c) => c.slug === p.companySlug);
        const haystack = [p.name, p.summary, p.description, company?.name, ...p.tags]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
    : [];

  const matchedCompanies = q
    ? companies.filter((c) => {
        const haystack = [c.name, c.country, c.hq, c.summary, ...c.tags].join(" ").toLowerCase();
        return haystack.includes(q);
      })
    : [];

  const matchedCategories = q
    ? categories.filter((c) => [c.nameJa, c.nameEn].join(" ").toLowerCase().includes(q))
    : [];

  const totalCount = matchedProducts.length + matchedCompanies.length + matchedCategories.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">検索結果</h1>

      <form action="/search" method="GET" className="mt-6 flex max-w-xl gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="部品名・カテゴリ・企業名で検索"
          className="w-full rounded-md border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-md bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          検索
        </button>
      </form>

      {!q ? (
        <p className="mt-8 text-sm text-slate-500">検索キーワードを入力してください。</p>
      ) : totalCount === 0 ? (
        <div className="mt-8 rounded-lg border border-dashed border-slate-300 p-10 text-center text-slate-500">
          「{q}」に一致する結果が見つかりませんでした。
          <p className="mt-2 text-sm">
            <Link href="/components" className="text-sky-700 hover:text-sky-900">
              部品カタログから探す
            </Link>
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-14">
          <p className="text-sm text-slate-500">
            「{q}」の検索結果：製品 {matchedProducts.length}件 ・ 企業 {matchedCompanies.length}件 ・ カテゴリ{" "}
            {matchedCategories.length}件
          </p>

          {matchedCategories.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-slate-900">カテゴリ</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {matchedCategories.map((c) => {
                  const sub = getSubsystem(c.subsystem);
                  return (
                    <Link
                      key={c.slug}
                      href={`/components/${c.subsystem}/${c.slug}`}
                      className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 hover:border-slate-400"
                    >
                      <CategoryIcon category={c.slug} className="h-4 w-4 text-slate-500" />
                      {c.nameJa}
                      <span className="text-xs text-slate-400">{sub?.shortName}</span>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {matchedProducts.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-slate-900">製品（{matchedProducts.length}）</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {matchedProducts.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </section>
          )}

          {matchedCompanies.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-slate-900">企業（{matchedCompanies.length}）</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {matchedCompanies.map((c) => (
                  <VendorCard key={c.slug} company={c} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
