"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { products } from "@/data/products";
import { getCompany } from "@/data/companies";

function parseFirstNumber(text: string): number | null {
  const m = text.replace(/,/g, "").match(/([\d]+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : null;
}

// ---------- Power Budget Simulator ----------
const SOLAR_CELLS = products
  .filter((p) => p.category === "solar-cell")
  .map((p) => {
    const spec = p.specs.find((s) => s.label.includes("変換効率"));
    const pct = spec ? parseFirstNumber(spec.value) : null;
    return {
      slug: p.slug,
      name: p.name,
      vendor: getCompany(p.companySlug)?.name ?? "",
      efficiency: pct ? pct / 100 : 0.28,
    };
  });

const SOLAR_CONSTANT_W_M2 = 1361; // 1AUでの太陽定数（参考値）

function PowerBudgetTool() {
  const [cellSlug, setCellSlug] = useState(SOLAR_CELLS[0]?.slug ?? "");
  const [areaM2, setAreaM2] = useState(0.3);
  const [sunlitFraction, setSunlitFraction] = useState(0.6);
  const [loadW, setLoadW] = useState(15);

  const cell = SOLAR_CELLS.find((c) => c.slug === cellSlug) ?? SOLAR_CELLS[0];

  const generatedW = useMemo(() => {
    if (!cell) return 0;
    return SOLAR_CONSTANT_W_M2 * areaM2 * cell.efficiency * sunlitFraction;
  }, [cell, areaM2, sunlitFraction]);

  const marginW = generatedW - loadW;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-slate-900">電力収支シミュレーター</h2>
      <p className="mt-1 text-sm text-slate-500">
        太陽電池セル・パネル面積・日照率から平均発電量を概算し、平均消費電力との収支を試算します。
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="font-medium text-slate-700">太陽電池セル（カタログ掲載製品）</span>
          <select
            value={cellSlug}
            onChange={(e) => setCellSlug(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
          >
            {SOLAR_CELLS.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}（{c.vendor}・変換効率{(c.efficiency * 100).toFixed(1)}%）
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm">
          <span className="font-medium text-slate-700">パネル面積（m²）</span>
          <input
            type="number"
            min={0.01}
            step={0.01}
            value={areaM2}
            onChange={(e) => setAreaM2(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
          />
        </label>

        <label className="block text-sm">
          <span className="font-medium text-slate-700">日照率（0〜1・LEOの目安は0.5〜0.65）</span>
          <input
            type="number"
            min={0}
            max={1}
            step={0.05}
            value={sunlitFraction}
            onChange={(e) => setSunlitFraction(Math.min(1, Math.max(0, Number(e.target.value))))}
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
          />
        </label>

        <label className="block text-sm">
          <span className="font-medium text-slate-700">平均消費電力（W）</span>
          <input
            type="number"
            min={0}
            step={0.5}
            value={loadW}
            onChange={(e) => setLoadW(Math.max(0, Number(e.target.value)))}
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 rounded-lg bg-slate-50 p-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-slate-400">平均発電量</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{generatedW.toFixed(2)} W</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">平均消費電力</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{loadW.toFixed(2)} W</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">収支</p>
          <p className={`mt-1 text-xl font-bold ${marginW >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
            {marginW >= 0 ? "+" : ""}
            {marginW.toFixed(2)} W
          </p>
        </div>
      </div>
      <p className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${marginW >= 0 ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
        {marginW >= 0 ? "電力収支はプラスです（参考値）" : "電力収支がマイナスです。バッテリー放電で補う必要があります（参考値）"}
      </p>
      <p className="mt-4 text-xs leading-5 text-slate-400">
        ※ 太陽定数1361W/m²（1AU）を用いた簡易計算です。実ミッションの熱・姿勢損失、電池効率、劣化等は考慮していません。概算の参考値としてご利用ください。
      </p>
    </div>
  );
}

// ---------- Mass Budget Checker ----------
const CATEGORY_DEFAULT_CAPACITY_KG: Record<string, number> = {
  "cubesat-platform": 20,
  "smallsat-platform": 180,
  "mediumsat-platform": 700,
  "largesat-platform": 2500,
  "special-platform": 100,
};

const BUS_OPTIONS = products
  .filter((p) => p.subsystem === "bus")
  .map((p) => {
    const massSpec = p.specs.find((s) => /kg/i.test(s.value));
    const parsedKg = massSpec ? parseFirstNumber(massSpec.value) : null;
    const isEstimate = parsedKg === null;
    const capacityKg = parsedKg ?? CATEGORY_DEFAULT_CAPACITY_KG[p.category] ?? 100;
    return {
      slug: p.slug,
      name: p.name,
      vendor: getCompany(p.companySlug)?.name ?? "",
      capacityKg,
      isEstimate,
    };
  });

interface MassRow {
  id: number;
  name: string;
  massKg: number;
}

let rowId = 0;
function nextId() {
  rowId += 1;
  return rowId;
}

function MassBudgetTool() {
  const [busSlug, setBusSlug] = useState(BUS_OPTIONS[0]?.slug ?? "");
  const [rows, setRows] = useState<MassRow[]>([
    { id: nextId(), name: "スタートラッカー", massKg: 0.9 },
    { id: nextId(), name: "リアクションホイール ×3", massKg: 1.2 },
    { id: nextId(), name: "EPS/PCDU", massKg: 0.4 },
  ]);

  const bus = BUS_OPTIONS.find((b) => b.slug === busSlug) ?? BUS_OPTIONS[0];
  const totalKg = rows.reduce((sum, r) => sum + (Number.isFinite(r.massKg) ? r.massKg : 0), 0);
  const marginKg = (bus?.capacityKg ?? 0) - totalKg;

  function updateRow(id: number, patch: Partial<MassRow>) {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function addRow() {
    setRows((rs) => [...rs, { id: nextId(), name: "", massKg: 0 }]);
  }

  function removeRow(id: number) {
    setRows((rs) => rs.filter((r) => r.id !== id));
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-slate-900">質量予算チェッカー</h2>
      <p className="mt-1 text-sm text-slate-500">
        搭載コンポーネントの質量を積み上げ、選択した衛星バスの質量クラスと比較します。
      </p>

      <label className="mt-6 block text-sm">
        <span className="font-medium text-slate-700">衛星バス（カタログ掲載製品）</span>
        <select
          value={busSlug}
          onChange={(e) => setBusSlug(e.target.value)}
          className="mt-1.5 w-full max-w-md rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
        >
          {BUS_OPTIONS.map((b) => (
            <option key={b.slug} value={b.slug}>
              {b.name}（{b.vendor}・容量目安 {b.capacityKg}kg{b.isEstimate ? "・カテゴリ平均" : ""}）
            </option>
          ))}
        </select>
      </label>

      <div className="mt-6 space-y-2">
        <div className="grid grid-cols-[1fr_120px_36px] gap-2 text-xs font-medium text-slate-400">
          <span>コンポーネント名</span>
          <span>質量（kg）</span>
          <span />
        </div>
        {rows.map((row) => (
          <div key={row.id} className="grid grid-cols-[1fr_120px_36px] gap-2">
            <input
              type="text"
              value={row.name}
              onChange={(e) => updateRow(row.id, { name: e.target.value })}
              placeholder="例：カメラペイロード"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            />
            <input
              type="number"
              min={0}
              step={0.01}
              value={row.massKg}
              onChange={(e) => updateRow(row.id, { massKg: Number(e.target.value) })}
              className="rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => removeRow(row.id)}
              aria-label="行を削除"
              className="flex items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-rose-600"
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addRow}
          className="mt-1 text-sm font-medium text-sky-700 hover:text-sky-900"
        >
          ＋ コンポーネントを追加
        </button>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 rounded-lg bg-slate-50 p-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-slate-400">合計質量</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{totalKg.toFixed(2)} kg</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">バス容量目安</p>
          <p className="mt-1 text-xl font-bold text-slate-900">{bus?.capacityKg ?? 0} kg</p>
        </div>
        <div>
          <p className="text-xs text-slate-400">余裕</p>
          <p className={`mt-1 text-xl font-bold ${marginKg >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
            {marginKg >= 0 ? "+" : ""}
            {marginKg.toFixed(2)} kg
          </p>
        </div>
      </div>
      <p className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${marginKg >= 0 ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
        {marginKg >= 0 ? "質量予算内です（参考値）" : "質量がバス容量目安を超過しています（参考値）"}
      </p>
      <p className="mt-4 text-xs leading-5 text-slate-400">
        ※ 「カテゴリ平均」の容量は、カタログに具体的な質量仕様がないバスについてサイズ級から概算した目安値です。正式な質量予算は各社の最新資料でご確認ください。
      </p>
    </div>
  );
}

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <nav className="text-sm text-slate-400">
        <Link href="/" className="hover:text-slate-900">
          ホーム
        </Link>
        {" / "}
        <span className="text-slate-600">Tools</span>
      </nav>
      <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">Tools</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
        衛星ミッションの初期検討（フォーミュレーション）を支援する簡易計算ツールです。カタログ掲載製品のスペックを使って、電力収支と質量予算をその場で試算できます。
      </p>

      <div className="mt-10 space-y-8">
        <PowerBudgetTool />
        <MassBudgetTool />
      </div>

      <p className="mt-10 text-sm text-slate-500">
        より高度な設計支援ツールのご要望は
        <Link href="/contact" className="mx-1 text-sky-700 hover:text-sky-900">
          お問い合わせ
        </Link>
        ページからご連絡ください。
      </p>
    </div>
  );
}
