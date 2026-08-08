import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "お問い合わせページです。",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">Contact</span>
      </nav>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">お問い合わせ</h1>
      <p className="mt-4 leading-7 text-slate-600">
        掲載情報の修正依頼、Vendor Programへのお申し込み、その他ご質問は、以下のメールアドレスまでご連絡ください。
      </p>

      <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-6">
        <p className="text-sm text-slate-500">お問い合わせ先</p>
        <a href="mailto:contact@example.com" className="mt-1 block text-lg font-semibold text-sky-700 hover:text-sky-900">
          contact@example.com
        </a>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        本サイトは参考カタログとして運営しているため、返信までにお時間をいただく場合があります。あらかじめご了承ください。
      </p>
    </div>
  );
}
