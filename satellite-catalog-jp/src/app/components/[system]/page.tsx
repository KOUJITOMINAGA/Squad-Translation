import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { subsystems, getSubsystem } from "@/data/subsystems";
import { getCategoriesBySubsystem } from "@/data/categories";
import { getProductsBySubsystem, getProductsByCategory } from "@/data/products";
import CategoryIcon, { SubsystemIcon } from "@/components/CategoryIcon";

export function generateStaticParams() {
  return subsystems.map((s) => ({ system: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ system: string }>;
}): Promise<Metadata> {
  const { system } = await params;
  const subsystem = getSubsystem(system);
  if (!subsystem) return {};
  return { title: subsystem.name, description: subsystem.description };
}

export default async function SystemPage({
  params,
}: {
  params: Promise<{ system: string }>;
}) {
  const { system } = await params;
  const subsystem = getSubsystem(system);
  if (!subsystem) notFound();

  const cats = getCategoriesBySubsystem(subsystem.slug);
  const productCount = getProductsBySubsystem(subsystem.slug).length;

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
        <span className="text-slate-600">{subsystem.shortName}</span>
      </nav>

      <div className="mt-4 flex items-center gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
          <SubsystemIcon subsystem={subsystem.slug} className="h-6 w-6" />
        </span>
        <div>
          <p className="text-xs font-mono text-slate-400">{subsystem.code} ／ {subsystem.nameEn}</p>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{subsystem.name}</h1>
        </div>
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">{subsystem.description}</p>
      <p className="mt-2 text-xs font-medium text-slate-400">
        {cats.length}カテゴリ ・ 掲載製品 {productCount}件
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {cats.map((cat) => {
          const count = getProductsByCategory(subsystem.slug, cat.slug).length;
          return (
            <Link
              key={cat.slug}
              href={`/components/${subsystem.slug}/${cat.slug}`}
              className="group flex flex-col items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-6 text-center transition-colors hover:border-slate-400 hover:shadow-sm"
            >
              <CategoryIcon category={cat.slug} className="h-8 w-8 text-slate-500 group-hover:text-slate-900" />
              <span className="text-sm font-medium leading-tight text-slate-700">{cat.nameJa}</span>
              <span className="text-xs text-slate-400">{cat.nameEn}</span>
              <span className="mt-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-500">
                {count > 0 ? `${count}件` : "準備中"}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
