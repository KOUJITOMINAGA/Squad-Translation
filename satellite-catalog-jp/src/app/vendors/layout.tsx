import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "企業一覧",
  description: "衛星部品・衛星バス・地上支援機材（GSE）を手がける世界のメーカー・サービス事業者一覧。",
};

export default function VendorsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
