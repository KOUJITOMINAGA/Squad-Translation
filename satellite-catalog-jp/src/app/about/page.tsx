import Link from "next/link";
import type { Metadata } from "next";
import { companies } from "@/data/companies";
import { products } from "@/data/products";
import { subsystems } from "@/data/subsystems";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: "このサイトについて",
  description: "衛星部品カタログJPの目的とデータの出典について説明します。",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">このサイトについて</span>
      </nav>
      <h1 className="mt-3 text-3xl font-bold text-slate-900">このサイトについて</h1>

      <div className="mt-8 space-y-6 leading-7 text-slate-600">
        <p>
          「衛星部品カタログJP」は、衛星開発に携わるエンジニアやビジネス担当者が、地上支援機材（GSE）・姿勢制御・指令データ処理・通信・機構・観測ペイロード・電源・推進・衛星バスという9系統・約{categories.length}
          カテゴリの体系で、世界の宇宙機コンポーネントメーカーと製品をすばやく検索・比較できることを目指した参考カタログサイトです。
        </p>
        <p>
          海外の衛星部品マーケットプレイス（衛星部品・衛星バス・地上支援機材をカテゴリ別に検索できるBtoBカタログサービス）の実際のトップページ・コンポーネントページを参照し、同種の機能（系統・カテゴリ別ブラウズ、企業ページ、部品詳細ページ、横断検索）を独自に実装したものであり、特定サービスの公式サイトやその後継サービスとは無関係です。
        </p>
        <p>
          現在、{companies.length}社・{products.length}点の部品情報を、{subsystems.length}
          系統・{categories.length}カテゴリの分類のもとに掲載しています。多くのカテゴリはまだ製品準備中（0件）の段階で、順次拡充していく予定です。
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">データの出典について</h2>
        <p>
          掲載している企業情報・製品情報は、各社の公式サイトや報道発表など公開されている情報をもとに独自に調査・要約したものです。製品仕様の数値は公開資料に基づく参考値であり、必ずしも最新の正式仕様と一致しない場合があります。発注や設計検討に用いる際は、必ず各社公式サイトの最新資料をご確認ください。
        </p>

        <h2 className="pt-4 text-xl font-bold text-slate-900">掲載・修正のご要望</h2>
        <p>
          掲載企業様からの情報修正のご依頼、または新規掲載のご要望は
          <Link href="/vendor-program" className="mx-1 text-sky-700 hover:text-sky-900">
            Vendor Program
          </Link>
          または
          <Link href="/contact" className="mx-1 text-sky-700 hover:text-sky-900">
            お問い合わせ
          </Link>
          ページよりご連絡ください。
        </p>
      </div>
    </div>
  );
}
