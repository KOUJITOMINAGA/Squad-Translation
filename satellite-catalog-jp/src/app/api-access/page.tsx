import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "API Access",
  description: "掲載データのAPI提供構想について説明します。",
};

export default function ApiAccessPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">API Access</span>
      </nav>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">API Access</h1>
      <p className="mt-3 leading-7 text-slate-600">
        本サイトが掲載している部品（Components）・企業（Vendors）・カテゴリ（Categories）のデータは、将来的にAPI経由でも取得できるようにする構想です。現時点では公開APIの提供は行っておらず、以下はデータ構造のイメージです。
      </p>

      <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-5">
        <pre className="text-xs leading-6 text-slate-200">
{`GET /api/v1/components?subsystem=adcs&category=star-tracker

{
  "count": 3,
  "results": [
    {
      "slug": "jena-astro-aps",
      "name": "ASTRO APS",
      "vendor": "jena-optronik",
      "subsystem": "adcs",
      "category": "star-tracker",
      "specs": [
        { "label": "検出器方式", "value": "放射線耐性CMOS APS" }
      ]
    }
  ]
}`}
        </pre>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 p-4">
          <p className="font-semibold text-slate-900">Components API</p>
          <p className="mt-1 text-sm text-slate-500">系統・カテゴリ・ベンダーで部品を絞り込み検索。</p>
        </div>
        <div className="rounded-lg border border-slate-200 p-4">
          <p className="font-semibold text-slate-900">Bus API</p>
          <p className="mt-1 text-sm text-slate-500">サイズ級別の衛星バス・プラットフォーム情報を取得。</p>
        </div>
        <div className="rounded-lg border border-slate-200 p-4">
          <p className="font-semibold text-slate-900">Vendor API</p>
          <p className="mt-1 text-sm text-slate-500">企業プロフィールと取扱カテゴリを取得。</p>
        </div>
      </div>

      <p className="mt-10 text-sm text-slate-500">
        APIの提供にご関心がある場合は
        <Link href="/contact" className="mx-1 text-sky-700 hover:text-sky-900">
          お問い合わせ
        </Link>
        よりご連絡ください。
      </p>
    </div>
  );
}
