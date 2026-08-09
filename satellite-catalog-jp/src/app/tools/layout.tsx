import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tools",
  description: "電力収支・質量予算を試算できる設計支援ツールです。",
};

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
