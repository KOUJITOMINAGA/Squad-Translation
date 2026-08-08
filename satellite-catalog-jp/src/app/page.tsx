import Link from "next/link";
import { subsystems } from "@/data/subsystems";
import { companies } from "@/data/companies";
import { products } from "@/data/products";
import CompanyCard from "@/components/CompanyCard";
import ProductCard from "@/components/ProductCard";

const featuredCompanySlugs = [
  "blue-canyon-technologies",
  "nanoavionics",
  "endurosat",
  "axelspace",
  "ksat",
  "isispace",
];

const featuredProductSlugs = [
  "bct-xact-50",
  "satixfy-esma",
  "enpulsion-nano",
  "aac-starbuck-nano",
];

export default function Home() {
  const featuredCompanies = featuredCompanySlugs
    .map((slug) => companies.find((c) => c.slug === slug))
    .filter((c): c is (typeof companies)[number] => Boolean(c));

  const featuredProducts = featuredProductSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  return (
    <div>
      <section className="border-b border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-sm font-semibold uppercase tracking-widest text-sky-400">
            衛星部品・衛星バス・地上局サービス検索プラットフォーム
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            世界の宇宙機コンポーネントを、
            <br />
            サブシステム別にすばやく検索。
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            スタートラッカーから電源システム、推進系、衛星バス、地上局サービスまで。
            衛星開発エンジニアが必要な部品とサプライヤーをすばやく見つけられる、
            衛星部品カタログの参考実装サイトです。
          </p>
          <form action="/products" method="GET" className="mt-8 flex max-w-xl gap-2">
            <input
              type="text"
              name="q"
              placeholder="例: スタートラッカー、CubeSat、EPS"
              className="w-full rounded-md border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-md bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-500"
            >
              部品を検索
            </button>
          </form>
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6 text-left">
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-400">掲載企業数</dt>
              <dd className="mt-1 text-2xl font-bold text-white">{companies.length}社</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-400">掲載部品数</dt>
              <dd className="mt-1 text-2xl font-bold text-white">{products.length}点</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-400">サブシステム分類</dt>
              <dd className="mt-1 text-2xl font-bold text-white">{subsystems.length}分類</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-white sm:text-2xl">サブシステムから探す</h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {subsystems.map((s) => (
            <Link
              key={s.slug}
              href={`/products?subsystem=${s.slug}`}
              className="group flex flex-col rounded-lg border border-slate-800 bg-slate-900/60 p-5 transition-colors hover:border-sky-600 hover:bg-slate-900"
            >
              <span className="text-3xl" aria-hidden>
                {s.icon}
              </span>
              <h3 className="mt-3 font-semibold text-white group-hover:text-sky-300">{s.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{s.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-800 bg-slate-950/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-bold text-white sm:text-2xl">注目の部品</h2>
            <Link href="/products" className="text-sm font-medium text-sky-400 hover:text-sky-300">
              すべての部品を見る &rarr;
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-xl font-bold text-white sm:text-2xl">注目の企業</h2>
          <Link href="/companies" className="text-sm font-medium text-sky-400 hover:text-sky-300">
            すべての企業を見る &rarr;
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCompanies.map((c) => (
            <CompanyCard key={c.slug} company={c} />
          ))}
        </div>
      </section>
    </div>
  );
}
