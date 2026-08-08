import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-lg font-bold text-white">衛星部品カタログJP</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              世界の衛星部品メーカー・衛星バスメーカー・地上局サービス事業者を、サブシステム別に検索できる参考カタログサイトです。
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-200">サイトマップ</p>
            <ul className="mt-2 space-y-1 text-sm text-slate-400">
              <li>
                <Link href="/products" className="hover:text-white">
                  部品カタログ
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-white">
                  企業一覧
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  このサイトについて
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-200">データについて</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              掲載企業情報は各社の公開情報をもとに独自にまとめた参考データです。最新かつ正式な仕様は各社公式サイトでご確認ください。
            </p>
          </div>
        </div>
        <p className="mt-8 text-xs text-slate-500">
          &copy; {new Date().getFullYear()} 衛星部品カタログJP（非公式の参考カタログサイト）
        </p>
      </div>
    </footer>
  );
}
