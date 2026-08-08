import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { companies, getCompany } from "@/data/companies";
import { getProductsByCompany } from "@/data/products";
import { getSubsystem } from "@/data/subsystems";
import ProductCard from "@/components/ProductCard";
import { SubsystemIcon } from "@/components/CategoryIcon";

export function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompany(slug);
  if (!company) return {};
  return {
    title: company.name,
    description: company.summary,
  };
}

export default async function VendorDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = getCompany(slug);
  if (!company) notFound();

  const companyProducts = getProductsByCompany(company.slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/vendors" className="hover:text-slate-900">
          企業一覧
        </Link>
        {" / "}
        <span className="text-slate-600">{company.name}</span>
      </nav>

      <div className="mt-4 flex items-center gap-2">
        <h1 className="text-3xl font-bold text-slate-900">{company.name}</h1>
        {company.serviceOnly && (
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
            サービス事業者
          </span>
        )}
      </div>
      <p className="mt-2 text-slate-500">
        {company.country} ・ {company.hq} ・ 設立: {company.founded}
      </p>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">{company.summary}</p>

      {company.subsystems.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {company.subsystems.map((s) => {
            const sub = getSubsystem(s);
            if (!sub) return null;
            return (
              <Link
                key={s}
                href={`/components/${sub.slug}`}
                className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 hover:bg-slate-200"
              >
                <SubsystemIcon subsystem={sub.slug} className="h-3.5 w-3.5" />
                {sub.shortName}
              </Link>
            );
          })}
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">企業概要</h2>
          <p className="mt-3 leading-7 text-slate-600">{company.description}</p>

          <h2 className="mt-10 text-lg font-semibold text-slate-900">タグ</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {company.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-600">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <aside className="h-fit rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">企業情報</h2>
          <dl className="mt-3 space-y-2">
            <div>
              <dt className="text-slate-400">本社所在地</dt>
              <dd className="font-medium text-slate-800">
                {company.country} / {company.hq}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">設立</dt>
              <dd className="font-medium text-slate-800">{company.founded}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Webサイト</dt>
              <dd className="font-medium text-sky-700">{company.website}</dd>
            </div>
          </dl>
        </aside>
      </div>

      {companyProducts.length > 0 && (
        <div className="mt-14">
          <h2 className="text-xl font-bold text-slate-900">掲載製品（{companyProducts.length}件）</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {companyProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
