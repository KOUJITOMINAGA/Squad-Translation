import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { insights, getInsight } from "@/data/insights";
import { getCompany } from "@/data/companies";

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  const relatedVendors = (post.relatedVendorSlugs ?? [])
    .map((s) => getCompany(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/insights" className="hover:text-slate-900">
          Insights
        </Link>
        {" / "}
        <span className="text-slate-600">{post.title}</span>
      </nav>

      <p className="mt-4 text-xs text-slate-400">{post.date}</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{post.title}</h1>

      <div className="prose-p:leading-7 mt-8 space-y-5 text-slate-700">
        {post.body.map((para, i) => (
          <p key={i} className="leading-7">
            {para}
          </p>
        ))}
      </div>

      {relatedVendors.length > 0 && (
        <div className="mt-12 rounded-lg border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-semibold text-slate-700">関連する企業</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {relatedVendors.map((v) => (
              <Link
                key={v.slug}
                href={`/vendors/${v.slug}`}
                className="rounded-full bg-white px-3 py-1.5 text-sm text-slate-700 ring-1 ring-slate-200 hover:ring-slate-400"
              >
                {v.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
