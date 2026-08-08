import type { Metadata } from "next";
import { companies } from "@/data/companies";
import { products } from "@/data/products";
import { subsystems } from "@/data/subsystems";

export const metadata: Metadata = {
  title: "このサイトについて",
  description: "衛星部品カタログJPの目的とデータの出典について説明します。",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-bold text-white">このサイトについて</h1>

      <div className="mt-8 space-y-6 leading-7 text-slate-300">
        <p>
          「衛星部品カタログJP」は、衛星開発に携わるエンジニアやビジネス担当者が、姿勢制御・電源・推進・通信・構造・衛星バス・地上局サービスといったサブシステムごとに、世界の宇宙機コンポーネントメーカーと製品をすばやく検索・比較できることを目指した参考カタログサイトです。
        </p>
        <p>
          海外の衛星部品マーケットプレイス（衛星部品・衛星バス・地上局サービスをサブシステム別に検索できるBtoBカタログサービス）を参考に、同種の機能（サブシステム別カテゴリ検索、企業ページ、部品詳細ページ、キーワード検索）を独自に実装したものであり、特定サービスの公式サイトやその後継サービスとは無関係です。
        </p>
        <p>
          現在、{companies.length}社・{products.length}点の部品情報を、{subsystems.length}
          種類のサブシステム分類のもとに掲載しています。
        </p>

        <h2 className="pt-4 text-xl font-bold text-white">データの出典について</h2>
        <p>
          掲載している企業情報・製品情報は、各社の公式サイトや報道発表など公開されている情報をもとに独自に調査・要約したものです。製品仕様の数値は公開資料に基づく参考値であり、必ずしも最新の正式仕様と一致しない場合があります。発注や設計検討に用いる際は、必ず各社公式サイトの最新資料をご確認ください。
        </p>

        <h2 className="pt-4 text-xl font-bold text-white">掲載・修正のご要望</h2>
        <p>
          掲載企業様からの情報修正のご依頼、または新規掲載のご要望がある場合は、各社公式サイトをご確認のうえ、正式な情報源をもとに随時反映してまいります。
        </p>
      </div>
    </div>
  );
}
