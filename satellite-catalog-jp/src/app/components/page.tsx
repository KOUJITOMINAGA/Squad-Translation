import Link from "next/link";
import type { Metadata } from "next";
import { subsystems } from "@/data/subsystems";
import { getCategoriesBySubsystem } from "@/data/categories";
import { SubsystemIcon } from "@/components/CategoryIcon";

export const metadata: Metadata = {
  title: "部品カタログ",
  description: "9系統・約60カテゴリから衛星部品・衛星バス・GSEを検索できます。",
};

export default function ComponentsHubPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">コンポーネント</span>
      </nav>

      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">部品カタログ</h1>
      <p className="mt-2 max-w-2xl text-sm text-slate-500">
        姿勢制御・電源・推進・通信・機構・観測ペイロード・地上支援機材（GSE）・衛星バスまで、9系統から探せます。
      </p>

      <form action="/search/" method="GET" className="mt-6 flex max-w-xl gap-2">
        <input
          type="text"
          name="q"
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

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subsystems.map((system) => {
          const cats = getCategoriesBySubsystem(system.slug);
          return (
            <Link
              key={system.slug}
              href={`/components/${system.slug}`}
              className="group flex flex-col rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-slate-400 hover:shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <SubsystemIcon subsystem={system.slug} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-mono text-slate-400">{system.code}</p>
                  <h2 className="font-semibold text-slate-900 group-hover:text-slate-950">{system.name}</h2>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-500">{system.description}</p>
              <p className="mt-3 text-xs font-medium text-slate-400">{cats.length}カテゴリ</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
