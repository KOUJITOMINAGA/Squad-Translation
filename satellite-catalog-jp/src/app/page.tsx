import Link from "next/link";
import { subsystems } from "@/data/subsystems";
import { getCategoriesBySubsystem } from "@/data/categories";
import { companies } from "@/data/companies";
import { products } from "@/data/products";
import CategoryIcon, { SubsystemIcon } from "@/components/CategoryIcon";

export default function Home() {
  return (
    <div>
      <section className="relative bg-slate-950">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(56,110,180,0.35), transparent 45%), radial-gradient(circle at 80% 60%, rgba(56,110,180,0.25), transparent 50%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 sm:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
            Satellite Component Catalog
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl">
            衛星部品カタログJP
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            衛星バス・部品・地上支援機材（GSE）まで。9系統・約60カテゴリで検索できる衛星機器カタログ。
          </p>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-16 max-w-3xl px-4 sm:-mt-20 sm:px-6">
        <form
          action="/search/"
          method="GET"
          className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:flex-row sm:items-center"
        >
          <input
            type="text"
            name="q"
            placeholder="部品名・カテゴリ・企業名で検索（例：スタートラッカー、CubeSat、EPS）"
            className="w-full rounded-md border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-md bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
          >
            検索
          </button>
        </form>
      </div>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6">
        <dl className="grid grid-cols-3 gap-6 border-y border-slate-200 py-6 text-center sm:max-w-xl">
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">系統数</dt>
            <dd className="mt-1 text-2xl font-bold text-slate-900">{subsystems.length}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">掲載企業数</dt>
            <dd className="mt-1 text-2xl font-bold text-slate-900">{companies.length}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-slate-400">掲載部品数</dt>
            <dd className="mt-1 text-2xl font-bold text-slate-900">{products.length}</dd>
          </div>
        </dl>
      </section>

      {subsystems.map((system, i) => {
        const cats = getCategoriesBySubsystem(system.slug);
        return (
          <section
            key={system.slug}
            className={i % 2 === 1 ? "bg-slate-50" : "bg-white"}
          >
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <SubsystemIcon subsystem={system.slug} className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{system.name}</h2>
                    {system.slug === "gse" && (
                      <span className="rounded-full bg-sky-100 px-2 py-0.5 text-xs font-semibold text-sky-700">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">{system.description}</p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {cats.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/components/${system.slug}/${cat.slug}`}
                    className="group flex flex-col items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-5 text-center transition-colors hover:border-slate-400 hover:shadow-sm"
                  >
                    <CategoryIcon category={cat.slug} className="h-7 w-7 text-slate-500 group-hover:text-slate-900" />
                    <span className="text-xs font-medium leading-tight text-slate-700">{cat.nameJa}</span>
                  </Link>
                ))}
              </div>

              <Link
                href={`/components/${system.slug}`}
                className="mt-5 inline-block text-sm font-medium text-sky-700 hover:text-sky-900"
              >
                {system.shortName}をすべて見る &rarr;
              </Link>
            </div>
          </section>
        );
      })}
    </div>
  );
}
