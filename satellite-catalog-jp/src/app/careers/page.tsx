import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description: "採用情報ページです。",
};

export default function CareersPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">Careers</span>
      </nav>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">Careers</h1>
      <p className="mt-4 leading-7 text-slate-600">
        現在、募集中のポジションはありません。今後の採用情報はこのページで案内する予定です。
      </p>
      <p className="mt-4 text-sm text-slate-500">
        ご興味・ご質問がある方は
        <Link href="/contact" className="mx-1 text-sky-700 hover:text-sky-900">
          お問い合わせ
        </Link>
        ページからご連絡ください。
      </p>
    </div>
  );
}
