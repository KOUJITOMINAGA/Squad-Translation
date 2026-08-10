const path = require("path");
const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333in x 7.5in

const SLIDE_W = 13.333;
const SLIDE_H = 7.5;
const M = 0.6;

// ---- Design tokens ----
const ink = "1A1A1A";
const ink2 = "555555";
const ink3 = "8E8E8E";
const accent = "173F66";
const accentTint = "EEF3F8";
const onBand = "FFFFFF";
const onBandMuted = "CADCFC";
const hairline = "D9D9D9";
const fillGray = "E7E9EC";
const negative = "A33C2E";

const DECK_TITLE = "PPTX Report Design サンプル資料";

// ---- Logos (top-right, right-aligned, aspect ratio preserved) ----
const LOGO1_PATH = path.join(__dirname, "assets/logo-primary.png");
const LOGO2_PATH = path.join(__dirname, "assets/logo-jaxa.png");
const LOGO_H = 0.5;
const LOGO1_W = LOGO_H * (1077 / 1050);
const LOGO2_W = LOGO_H * (407 / 246);
const LOGO_GAP = 0.18;
const LOGO_Y = 0.25;
const LOGOS_RIGHT_X = SLIDE_W - M;
const LOGO2_X = LOGOS_RIGHT_X - LOGO2_W;
const LOGO1_X = LOGO2_X - LOGO_GAP - LOGO1_W;

function addLogos(slide) {
  slide.addImage({ path: LOGO1_PATH, x: LOGO1_X, y: LOGO_Y, w: LOGO1_W, h: LOGO_H });
  slide.addImage({ path: LOGO2_PATH, x: LOGO2_X, y: LOGO_Y, w: LOGO2_W, h: LOGO_H });
}

// ---- Title band (body slides) ----
const BAND_H = 1.0;
function addTitleBand(slide, { no, title }) {
  slide.addShape(pres.ShapeType.rect, {
    x: 0, y: 0, w: SLIDE_W, h: BAND_H,
    fill: { color: accent }, line: { type: "none" },
  });
  slide.addText(
    no
      ? [
          { text: no + "  ", options: { color: onBandMuted, bold: true } },
          { text: title, options: { color: onBand, bold: true } },
        ]
      : title,
    {
      x: 0.6, y: 0, w: 10.3, h: BAND_H, valign: "middle",
      fontFace: "Meiryo", fontSize: 21, bold: true, color: onBand, margin: 0,
    }
  );
  addLogos(slide);
}

function addMessage(slide, message) {
  slide.addText(message, {
    x: 0.6, y: BAND_H + 0.2, w: 11.5, h: 0.6,
    fontFace: "Meiryo", fontSize: 17, bold: true, color: ink, margin: 0,
  });
}

function addFooter(slide, page) {
  slide.addText(DECK_TITLE, {
    x: 0.6, y: SLIDE_H - 0.4, w: 6, h: 0.3,
    fontFace: "Meiryo", fontSize: 9.5, color: ink3, margin: 0,
  });
  slide.addText(String(page), {
    x: SLIDE_W - 1.2, y: SLIDE_H - 0.4, w: 0.6, h: 0.3,
    fontFace: "Calibri", fontSize: 9.5, color: ink3, align: "right", margin: 0,
  });
}

// =========================================================
// 1. 表紙
// =========================================================
{
  const slide = pres.addSlide();
  const COVER_BAND_H = 2.9;
  slide.addShape(pres.ShapeType.rect, {
    x: 0, y: 0, w: SLIDE_W, h: COVER_BAND_H,
    fill: { color: accent }, line: { type: "none" },
  });
  slide.addText("サンプル ／ Draft", {
    x: 0.6, y: 0.7, w: 8, h: 0.3,
    fontFace: "Meiryo", fontSize: 10.5, color: onBandMuted, charSpacing: 2, margin: 0,
  });
  slide.addText(DECK_TITLE, {
    x: 0.6, y: 1.15, w: 11, h: 1.2,
    fontFace: "Cambria", fontSize: 29, bold: true, color: onBand, margin: 0,
  });
  addLogos(slide);

  slide.addText(
    "pptx-report-design スキルの標準コンポーネント（タイトル帯・KPI行・表・チャート・矢羽根・推奨アクション）を" +
      "一通り並べた簡単な例です。",
    {
      x: 0.6, y: COVER_BAND_H + 0.35, w: 10.5, h: 0.7,
      fontFace: "Meiryo", fontSize: 13.5, color: ink2, margin: 0,
    }
  );
  slide.addText("作成日: 2026年8月10日　　作成: サンプル資料生成", {
    x: 0.6, y: COVER_BAND_H + 1.15, w: 10.5, h: 0.3,
    fontFace: "Meiryo", fontSize: 11, color: ink3, margin: 0,
  });
}

// =========================================================
// 2. エグゼクティブサマリー
// =========================================================
{
  const slide = pres.addSlide();
  addTitleBand(slide, { title: "エグゼクティブサマリー" });

  const items = [
    { label: "結論", body: "主要KPIは前四半期比で改善し、当初目標を上回るペースで推移している。" },
    { label: "根拠の要点", body: "稼働率・売上高がともに上昇。一方で営業利益率はコスト増によりわずかに悪化。" },
    { label: "依頼・次の判断", body: "コスト増の要因を精査のうえ、来月の予算会議で対応策の承認を依頼したい。" },
  ];

  let y = 1.5;
  items.forEach((it, i) => {
    slide.addText(`${i + 1}`, {
      x: 0.6, y, w: 0.4, h: 0.5,
      fontFace: "Calibri", fontSize: 16, bold: true, color: accent, margin: 0,
    });
    slide.addText(
      [
        { text: it.label + "　", options: { bold: true, color: ink } },
        { text: it.body, options: { color: ink2 } },
      ],
      { x: 1.1, y, w: 10.8, h: 0.7, fontFace: "Meiryo", fontSize: 13, valign: "top", margin: 0 }
    );
    y += 1.0;
  });

  addFooter(slide, 2);
}

// =========================================================
// 3. 本文セクション: KPIと表
// =========================================================
{
  const slide = pres.addSlide();
  addTitleBand(slide, { no: "1", title: "業績サマリー" });
  addMessage(slide, "売上高・稼働率は改善する一方、営業利益率はコスト増で低下している。");

  // KPI row
  const kpis = [
    { v: "12.4", unit: "億円", l: "売上高" },
    { v: "▲3.2", unit: "pt", l: "営業利益率 前年比" },
    { v: "87", unit: "%", l: "稼働率" },
  ];
  let x = 0.6;
  const kpiY = 2.1;
  kpis.forEach((k, i) => {
    if (i > 0) {
      slide.addShape(pres.ShapeType.line, {
        x: x - 0.2, y: kpiY, w: 0, h: 0.85,
        line: { color: hairline, width: 0.75 },
      });
    }
    slide.addText(
      [
        { text: k.v, options: { fontSize: 30, bold: true, color: accent } },
        { text: " " + k.unit, options: { fontSize: 14, bold: true, color: accent } },
      ],
      { x, y: kpiY, w: 2.2, h: 0.55, fontFace: "Calibri", margin: 0 }
    );
    slide.addText(k.l, {
      x, y: kpiY + 0.55, w: 2.2, h: 0.3,
      fontFace: "Meiryo", fontSize: 10.5, color: ink3, margin: 0,
    });
    x += 2.5;
  });

  // Table
  const header = ["項目", "前年度", "当年度", "前年比"].map((t) => ({
    text: t,
    options: {
      bold: true, color: ink, fontSize: 11.5, fontFace: "Meiryo",
      border: [
        { type: "solid", pt: 2, color: ink },
        { type: "none" },
        { type: "solid", pt: 1, color: ink },
        { type: "none" },
      ],
    },
  }));

  const dataRows = [
    ["売上高（億円）", "10.8", "12.4", "+14.8%"],
    ["営業利益（億円）", "1.6", "1.4", "▲12.5%"],
    ["稼働率（%）", "82", "87", "+5.0pt"],
  ].map((cols) =>
    cols.map((t, ci) => ({
      text: t,
      options: {
        color: ink, fontSize: 11.5, fontFace: "Calibri",
        align: ci === 0 ? "left" : "right",
        border: [
          { type: "none" },
          { type: "none" },
          { type: "solid", pt: 0.75, color: hairline },
          { type: "none" },
        ],
      },
    }))
  );

  const totalRow = ["合計（3指標平均伸長率）", "", "", "+2.4%"].map((t, ci) => ({
    text: t,
    options: {
      bold: true, color: ink, fontSize: 11.5, fontFace: "Calibri",
      align: ci === 0 ? "left" : "right",
      fill: { color: accentTint },
      border: [
        { type: "solid", pt: 1.5, color: ink },
        { type: "none" },
        { type: "solid", pt: 1.5, color: ink },
        { type: "none" },
      ],
    },
  }));

  slide.addTable([header, ...dataRows, totalRow], {
    x: 0.6, y: 3.25, w: 7.3, colW: [3.1, 1.4, 1.4, 1.4],
    border: { type: "none" },
    autoPage: false,
  });

  slide.addText("出所: 社内管理会計データ（推計含む）", {
    x: 0.6, y: SLIDE_H - 0.75, w: 6, h: 0.3,
    fontFace: "Meiryo", fontSize: 9.5, color: ink3, margin: 0,
  });

  addFooter(slide, 3);
}

// =========================================================
// 4. 本文セクション: チャートと矢羽根
// =========================================================
{
  const slide = pres.addSlide();
  addTitleBand(slide, { no: "2", title: "月次推移とプロセス" });
  addMessage(slide, "稼働率は4月以降一貫して改善し、直近では目標水準に到達した。");

  // Native chart: single accent series, gray gridlines
  const chartData = [
    {
      name: "稼働率",
      labels: ["1月", "2月", "3月", "4月", "5月", "6月"],
      values: [78, 79, 81, 83, 85, 87],
    },
  ];
  slide.addChart(pres.ChartType.line, chartData, {
    x: 0.6, y: 2.15, w: 6.6, h: 2.7,
    showTitle: false,
    showLegend: false,
    showValue: true,
    dataLabelPosition: "t",
    dataLabelColor: accent,
    dataLabelFontSize: 9,
    chartColors: [accent],
    lineSize: 2.25,
    lineDataSymbol: "circle",
    lineDataSymbolSize: 5,
    catAxisLabelColor: ink3,
    catAxisLabelFontSize: 10,
    catAxisLineColor: hairline,
    valAxisHidden: true,
    valGridLine: { style: "none" },
    catGridLine: { style: "none" },
  });

  // Chevron process
  const phases = ["計画", "検証", "実行", "改善"];
  const onIdx = [2];
  let cx = 7.7, cw = 1.2;
  const chevY = 3.1;
  phases.forEach((p, i) => {
    slide.addShape(pres.ShapeType.chevron, {
      x: cx, y: chevY, w: cw, h: 0.65,
      fill: { color: onIdx.includes(i) ? accent : fillGray },
      line: { type: "none" },
    });
    slide.addText(p, {
      x: cx, y: chevY, w: cw, h: 0.65, align: "center", valign: "middle",
      fontFace: "Meiryo", fontSize: 12, bold: true,
      color: onIdx.includes(i) ? onBand : ink, margin: 0,
    });
    cx += cw - 0.22;
  });
  slide.addText("現在地: 「実行」フェーズ", {
    x: 7.7, y: chevY + 0.95, w: 4.5, h: 0.3,
    fontFace: "Meiryo", fontSize: 10.5, color: ink3, margin: 0,
  });

  addFooter(slide, 4);
}

// =========================================================
// 5. 推奨アクション
// =========================================================
{
  const slide = pres.addSlide();
  addTitleBand(slide, { title: "推奨アクション" });
  addMessage(slide, "コスト増要因の精査と是正策の承認を、来月の予算会議までに完了する。");

  const header = ["アクション", "オーナー", "期限"].map((t) => ({
    text: t,
    options: {
      bold: true, color: ink, fontSize: 12, fontFace: "Meiryo",
      border: [
        { type: "solid", pt: 2, color: ink },
        { type: "none" },
        { type: "solid", pt: 1, color: ink },
        { type: "none" },
      ],
    },
  }));

  const rows = [
    ["原価上昇要因の分解分析を実施する", "経理部", "2026/08/22"],
    ["対応策（3案）を作成し、部門長レビューを受ける", "企画部", "2026/09/05"],
    ["予算会議で是正策の承認を得る", "経営企画室", "2026/09/12"],
  ].map((cols) =>
    cols.map((t, ci) => ({
      text: t,
      options: {
        color: ink, fontSize: 12, fontFace: "Meiryo",
        align: ci === 0 ? "left" : "left",
        border: [
          { type: "none" },
          { type: "none" },
          { type: "solid", pt: 0.75, color: hairline },
          { type: "none" },
        ],
      },
    }))
  );

  slide.addTable([header, ...rows], {
    x: 0.6, y: 2.2, w: 11.5, colW: [6.5, 2.5, 2.5],
    border: { type: "none" },
    autoPage: false,
  });

  addFooter(slide, 5);
}

pres.writeFile({ fileName: path.join(__dirname, "pptx-report-design-example.pptx") }).then(() => {
  console.log("done");
});
