import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tools",
  description: "衛星ミッションの初期検討を支援する設計支援ツールの構想を紹介します。",
};

const CONCEPTS = [
  {
    title: "質量特性早見表",
    status: "構想段階",
    description:
      "カタログ掲載製品の質量・サイズを組み合わせて、衛星バスの質量予算をおおまかに見積もるための早見ツール。",
  },
  {
    title: "電力収支シミュレーター",
    status: "構想段階",
    description:
      "太陽電池パネル・バッテリー・EPSの組み合わせから、軌道上での電力収支を簡易的に試算するツール。",
  },
  {
    title: "部品互換性チェッカー",
    status: "構想段階",
    description:
      "選定したバスと各部品のインターフェース（対応規格・電圧など）の相性を確認できるチェックリスト形式のツール。",
  },
];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">Tools</span>
      </nav>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">Tools</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
        衛星ミッションの初期検討（フォーミュレーション）を支援する設計支援ツールを、将来的にこのページで提供する構想です。現時点ではまだ開発着手前の構想段階のため、以下は企画中のコンセプトの紹介となります。
      </p>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {CONCEPTS.map((c) => (
          <div key={c.title} className="rounded-lg border border-slate-200 bg-white p-5">
            <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">
              {c.status}
            </span>
            <h2 className="mt-3 font-semibold text-slate-900">{c.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{c.description}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-sm text-slate-500">
        ツールの提供時期についてのお問い合わせは
        <Link href="/contact" className="mx-1 text-sky-700 hover:text-sky-900">
          お問い合わせ
        </Link>
        ページからご連絡ください。
      </p>
    </div>
  );
}
