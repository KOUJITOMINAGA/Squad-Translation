import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { companies, getCompany } from "@/data/companies";
import { getProductsByCompany } from "@/data/products";
import { getSubsystem } from "@/data/subsystems";
import ProductCard from "@/components/ProductCard";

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

export default async function CompanyDetailPage({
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
        <Link href="/companies" className="hover:text-white">
          企業一覧
        </Link>
        {" / "}
        <span className="text-slate-300">{company.name}</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold text-white">{company.name}</h1>
      <p className="mt-2 text-slate-300">
        {company.country} ・ {company.hq} ・ 設立: {company.founded}
      </p>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-200">{company.summary}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {company.subsystems.map((s) => {
          const sub = getSubsystem(s);
          if (!sub) return null;
          return (
            <Link
              key={s}
              href={`/products?subsystem=${sub.slug}&company=${company.slug}`}
              className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200 hover:bg-slate-700"
            >
              {sub.icon} {sub.shortName}
            </Link>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
        <div>
          <h2 className="text-lg font-semibold text-white">企業概要</h2>
          <p className="mt-3 leading-7 text-slate-300">{company.description}</p>

          <h2 className="mt-10 text-lg font-semibold text-white">タグ</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {company.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <aside className="h-fit rounded-lg border border-slate-800 bg-slate-900/60 p-5 text-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">企業情報</h2>
          <dl className="mt-3 space-y-2">
            <div>
              <dt className="text-slate-400">本社所在地</dt>
              <dd className="font-medium text-slate-100">
                {company.country} / {company.hq}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">設立</dt>
              <dd className="font-medium text-slate-100">{company.founded}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Webサイト</dt>
              <dd className="font-medium text-sky-400">{company.website}</dd>
            </div>
          </dl>
        </aside>
      </div>

      {companyProducts.length > 0 && (
        <div className="mt-14">
          <h2 className="text-xl font-bold text-white">掲載製品（{companyProducts.length}件）</h2>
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
