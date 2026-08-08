import Link from "next/link";
import type { Metadata } from "next";
import { insights } from "@/data/insights";

export const metadata: Metadata = {
  title: "Insights",
  description: "小型衛星産業の動向やコンポーネント選定に関するコラムです。",
};

export default function InsightsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">Insights</span>
      </nav>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">Insights</h1>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        小型衛星産業の動向や、部品選定・地上支援機材にまつわるコラムを掲載しています。今後も順次追加していく予定です。
      </p>

      <div className="mt-10 space-y-6">
        {insights.map((post) => (
          <Link
            key={post.slug}
            href={`/insights/${post.slug}`}
            className="block rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-slate-400 hover:shadow-sm"
          >
            <p className="text-xs text-slate-400">{post.date}</p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900">{post.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{post.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
