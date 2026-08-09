import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "検索結果",
  description: "部品・企業・カテゴリを横断して検索します。",
};

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return children;
}
