import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "プライバシーポリシー",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">Privacy</span>
      </nav>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">プライバシーポリシー</h1>

      <div className="mt-6 space-y-6 text-sm leading-7 text-slate-600">
        <p>
          衛星部品カタログJP（以下「本サイト」）は、掲載情報を参照する利用者のプライバシーを尊重します。本ポリシーは、本サイトにおける情報の取扱いについて説明するものです。
        </p>
        <section>
          <h2 className="font-semibold text-slate-900">取得する情報</h2>
          <p className="mt-2">
            本サイトは会員登録機能を提供しておらず、氏名や住所などの個人情報を収集する仕組みはありません。お問い合わせページからご連絡いただいた場合は、返信のために必要な範囲でメールアドレス等をお預かりします。
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-900">アクセス解析</h2>
          <p className="mt-2">
            サイト改善の目的で、一般的なアクセス解析（閲覧ページ、参照元など）を行う場合があります。これらの情報は個人を特定する目的では使用しません。
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-900">掲載データの出典</h2>
          <p className="mt-2">
            掲載している企業・製品情報は、各社の公開情報をもとに独自にまとめた参考データです。個人情報保護方針の詳細についてご不明な点は
            <Link href="/contact" className="mx-1 text-sky-700 hover:text-sky-900">
              お問い合わせ
            </Link>
            ください。
          </p>
        </section>
      </div>
    </div>
  );
}
