import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vendor Program",
  description: "自社製品をカタログに掲載したい企業向けの案内です。",
};

const STEPS = [
  { title: "掲載申請", description: "お問い合わせページから、企業情報と掲載を希望する製品カテゴリをご連絡ください。" },
  { title: "情報確認", description: "公開情報をもとに、企業プロフィールと製品情報の掲載内容を確認します。" },
  { title: "掲載開始", description: "系統・カテゴリに沿って企業ページ・製品ページを公開します。" },
];

export default function VendorProgramPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">Vendor Program</span>
      </nav>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">Vendor Program</h1>
      <p className="mt-3 leading-7 text-slate-600">
        衛星部品・衛星バス・地上支援機材（GSE）を手がける企業様は、本カタログに製品情報を掲載できます。9系統・約60カテゴリの体系に沿って、エンジニアが探しやすい形で製品を紹介します。
      </p>

      <ol className="mt-8 space-y-4">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex gap-4 rounded-lg border border-slate-200 bg-white p-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
              {i + 1}
            </span>
            <div>
              <p className="font-semibold text-slate-900">{step.title}</p>
              <p className="mt-1 text-sm text-slate-500">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10 rounded-lg border border-slate-200 bg-slate-50 p-6">
        <p className="font-semibold text-slate-900">掲載をご希望の企業様へ</p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          現在は編集チームが公開情報をもとに掲載内容を作成しています。掲載・修正のご依頼は
          <Link href="/contact" className="mx-1 text-sky-700 hover:text-sky-900">
            お問い合わせ
          </Link>
          ページからご連絡ください。
        </p>
      </div>
    </div>
  );
}
