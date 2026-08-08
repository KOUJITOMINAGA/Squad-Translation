import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSubsystem } from "@/data/subsystems";
import { categories, getCategory, getCategoriesBySubsystem } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { getCompany } from "@/data/companies";
import ProductCard from "@/components/ProductCard";
import CategoryIcon from "@/components/CategoryIcon";

export function generateStaticParams() {
  return categories.map((c) => ({ system: c.subsystem, category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ system: string; category: string }>;
}): Promise<Metadata> {
  const { system, category } = await params;
  const subsystem = getSubsystem(system);
  const cat = getCategory(category);
  if (!subsystem || !cat || cat.subsystem !== subsystem.slug) return {};
  return {
    title: `${cat.nameJa} | ${subsystem.shortName}`,
    description: `${cat.nameJa}（${cat.nameEn}）の製品一覧。`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ system: string; category: string }>;
}) {
  const { system, category } = await params;
  const subsystem = getSubsystem(system);
  const cat = getCategory(category);
  if (!subsystem || !cat || cat.subsystem !== subsystem.slug) notFound();

  const items = getProductsByCategory(subsystem.slug, cat.slug);
  const siblingCats = getCategoriesBySubsystem(subsystem.slug).filter((c) => c.slug !== cat.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <Link href="/components" className="hover:text-slate-900">
          コンポーネント
        </Link>
        {" / "}
        <Link href={`/components/${subsystem.slug}`} className="hover:text-slate-900">
          {subsystem.shortName}
        </Link>
        {" / "}
        <span className="text-slate-600">{cat.nameJa}</span>
      </nav>

      <div className="mt-4 flex items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
          <CategoryIcon category={cat.slug} className="h-6 w-6" />
        </span>
        <div>
          <p className="text-xs font-mono text-slate-400">{cat.nameEn}</p>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{cat.nameJa}</h1>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <aside>
          <p className="text-sm font-semibold text-slate-700">{subsystem.shortName}の他のカテゴリ</p>
          <ul className="mt-3 space-y-1 text-sm">
            {siblingCats.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/components/${subsystem.slug}/${c.slug}`}
                  className="block rounded px-2 py-1.5 text-slate-600 hover:bg-slate-100"
                >
                  {c.nameJa}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <div>
          <p className="text-sm text-slate-500">{items.length}件の製品が見つかりました</p>

          {items.length === 0 ? (
            <div className="mt-6 rounded-lg border border-dashed border-slate-300 p-10 text-center text-slate-500">
              <p>このカテゴリの製品は準備中です。</p>
              <p className="mt-1 text-sm">
                <Link href={`/components/${subsystem.slug}`} className="text-sky-700 hover:text-sky-900">
                  {subsystem.shortName}の他のカテゴリを見る
                </Link>
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}

          {items.length > 0 && (
            <p className="mt-6 text-xs text-slate-400">
              掲載企業：
              {Array.from(new Set(items.map((p) => p.companySlug)))
                .map((slug) => getCompany(slug)?.name)
                .filter(Boolean)
                .join(" / ")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
