import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, getProduct, getProductsByCompany } from "@/data/products";
import { getCompany } from "@/data/companies";
import { getSubsystem } from "@/data/subsystems";
import ProductCard from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const company = getCompany(product.companySlug);
  const subsystem = getSubsystem(product.subsystem);
  const related = getProductsByCompany(product.companySlug).filter((p) => p.slug !== product.slug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/products" className="hover:text-white">
          部品カタログ
        </Link>
        {subsystem && (
          <>
            {" / "}
            <Link href={`/products?subsystem=${subsystem.slug}`} className="hover:text-white">
              {subsystem.shortName}
            </Link>
          </>
        )}
        {" / "}
        <span className="text-slate-300">{product.name}</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium text-sky-400">
        <span aria-hidden>{subsystem?.icon}</span>
        <span>{product.category}</span>
      </div>
      <h1 className="mt-2 text-3xl font-bold text-white">{product.name}</h1>
      {company && (
        <p className="mt-2 text-slate-300">
          製造元：
          <Link href={`/companies/${company.slug}`} className="font-medium text-sky-400 hover:text-sky-300">
            {company.name}
          </Link>
        </p>
      )}
      <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-200">{product.summary}</p>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <h2 className="text-lg font-semibold text-white">製品概要</h2>
          <p className="mt-3 leading-7 text-slate-300">{product.description}</p>

          <h2 className="mt-10 text-lg font-semibold text-white">主な用途</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.applications.map((app) => (
              <span key={app} className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-200">
                {app}
              </span>
            ))}
          </div>

          <h2 className="mt-10 text-lg font-semibold text-white">タグ</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <aside className="h-fit rounded-lg border border-slate-800 bg-slate-900/60 p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">仕様（参考値）</h2>
          <dl className="mt-3 divide-y divide-slate-800">
            {product.specs.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-0.5 py-2 text-sm">
                <dt className="text-slate-400">{spec.label}</dt>
                <dd className="font-medium text-slate-100">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs leading-5 text-slate-500">
            ※ 掲載仕様は公開情報をもとにした参考値です。正式な仕様は製造元の最新資料をご確認ください。
          </p>
        </aside>
      </div>

      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="text-xl font-bold text-white">{company?.name}の他の製品</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
