import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "利用規約",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">Terms</span>
      </nav>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">利用規約</h1>

      <div className="mt-6 space-y-6 text-sm leading-7 text-slate-600">
        <section>
          <h2 className="font-semibold text-slate-900">1. 本サイトの位置づけ</h2>
          <p className="mt-2">
            衛星部品カタログJP（以下「本サイト」）は、衛星部品・衛星バス・地上支援機材に関する情報を参考としてまとめた非公式のカタログサイトです。特定企業・サービスの公式サイトではありません。
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-900">2. 掲載情報の正確性</h2>
          <p className="mt-2">
            掲載している企業名・製品名・仕様値は、公開情報をもとに独自に要約した参考情報です。正式な仕様・最新情報については、必ず各社公式サイトをご確認ください。本サイトの情報を用いた意思決定により生じた損害について、運営者は責任を負いかねます。
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-900">3. 商標について</h2>
          <p className="mt-2">
            掲載されている企業名・製品名・ロゴ等の商標は、各社の登録商標または商標です。本サイトはこれらの商標権者との提携・承認を示すものではありません。
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-900">4. 改訂</h2>
          <p className="mt-2">本規約は予告なく変更される場合があります。</p>
        </section>
        <p>
          ご不明な点は
          <Link href="/contact" className="mx-1 text-sky-700 hover:text-sky-900">
            お問い合わせ
          </Link>
          ページからご連絡ください。
        </p>
      </div>
    </div>
  );
}
