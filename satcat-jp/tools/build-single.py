#!/usr/bin/env python3
# SAT-CAT/JP 単一ファイル版ビルダー
# 使い方: python3 build-single.py  (サイトのルートフォルダと同じ階層で実行)
import os

# tools/ の親 = サイトのルートフォルダ、その親に出力
SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(os.path.dirname(SRC), "satcatalog-jp-single.html")

def read(p):
    with open(os.path.join(SRC, p), encoding="utf-8") as f:
        return f.read()

css  = read("assets/style.css")
data = read("assets/catalog-data.js")
art  = read("assets/art.js")
i18n = read("assets/i18n.js")
app  = read("assets/app.js")
dsg  = read("assets/designer.js")
vnd  = read("assets/vendors.js")
calc = read("assets/calc.js")
cat  = read("catalog.html")
idx  = read("index.html")
dpage = read("designer.html")

# favicon をデータURI化
from urllib.parse import quote
favicon_uri = quote(read("assets/favicon.svg").strip(), safe="")

# --- 単一ファイル版API注入(クイックフィルタ・キーワードクリア込み) ---
anchor = "  // 初期描画\n  render();\n})();"
assert anchor in app, "app.js anchor not found"
api = """  // ---- 単一ファイル版用API(クイックフィルタ)----
  function syncFilterBoxes() {
    fSub.querySelectorAll("input").forEach(cb => { cb.checked = state.subs.has(cb.value); });
    fRegion.querySelectorAll("input").forEach(cb => { cb.checked = state.regions.has(cb.value); });
  }
  window.SATCAT = {
    clearKw() { const el = document.getElementById("kw"); el.value = ""; state.kw = ""; },
    setSub(key) { this.clearKw(); state.subs.clear(); if (key) state.subs.add(key); syncFilterBoxes(); rebuildTypeFacet(); render(); },
    setRegion(key) { this.clearKw(); state.regions.clear(); if (key) state.regions.add(key); syncFilterBoxes(); render(); },
    setKw(q) {
      const el = document.getElementById("kw");
      el.value = q; state.kw = q.trim().toLowerCase(); render();
    },
    resetAll() { document.getElementById("reset").click(); }
  };

  // 初期描画
  render();
})();"""
app_single = app.replace(anchor, api)

# --- セクション抽出 ---
body_core = cat[cat.index('<div class="catalog-layout">'):cat.index('<footer class="site-footer">')].rstrip()
hv_start = idx.index('<div class="hero-visual"')
hv_end = idx.index('</div>', idx.index('scene-caption')) + len('</div>')
hero_visual = idx[hv_start:hv_end] + '\n    </div>'
dsec = dpage[dpage.index('<div class="dsg-totals"'):dpage.index('<footer class="site-footer">')].rstrip()

html = f"""<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>SAT-CAT/JP | 衛星コンポーネント・カタログ 日本語版(単一ファイル版)</title>
<meta name="description" content="衛星コンポーネントを日本語で探し、比べ、選ぶ。9サブシステム・50種別を収録した検索カタログ。比較・ミッションデザイナ・RFQ作成機能付き(単一ファイル版)。">
<meta name="theme-color" content="#0C1526">
<meta name="robots" content="noindex, nofollow">
<meta property="og:site_name" content="SAT-CAT/JP">
<meta property="og:title" content="SAT-CAT/JP | 衛星コンポーネント・カタログ 日本語版">
<meta property="og:description" content="衛星コンポーネントを日本語で探し、比べ、選ぶ。検索・比較・ミッションデザイナを単一HTMLで。">
<meta property="og:type" content="website">
<meta property="og:locale" content="ja_JP">
<link rel="icon" href="data:image/svg+xml,{favicon_uri}">
<style>
{css}

/* ===== 単一ファイル版 追加スタイル ===== */
.hero-lite {{ max-width: 1360px; margin: 0 auto; padding: 28px 24px 8px; }}
.hero-lite .hero-grid {{ display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 22px; align-items: center; margin-bottom: 14px; }}
.hero-lite h1 {{ font-size: clamp(20px, 4.5vw, 30px); line-height: 1.35; margin: 0 0 8px; }}
.hero-lite p {{ color: var(--muted, #93A3BB); font-size: 13.5px; margin: 0; max-width: 720px; }}
.stat-strip {{
  display: flex; flex-wrap: wrap; gap: 8px 22px; padding: 10px 14px; margin-bottom: 14px;
  border: 1px solid var(--line-soft, #24354F); border-radius: 8px; font-size: 12.5px;
}}
.stat-strip b {{ color: var(--gold, #D9A441); font-weight: 700; margin-left: 6px; }}
.quick-chips {{ display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 6px; }}
.quick-chips button {{
  background: transparent; color: inherit; border: 1px solid var(--line, #2E4568);
  border-radius: 999px; padding: 7px 13px; font-size: 12.5px; cursor: pointer;
  transition: border-color .15s ease, color .15s ease, transform .15s ease;
}}
.quick-chips button:hover {{ border-color: var(--gold, #D9A441); color: var(--gold, #D9A441); transform: translateY(-1px); }}
.quick-chips button.jp {{ border-color: rgba(217,164,65,0.5); color: var(--gold, #D9A441); }}
.single-section {{ max-width: 1360px; margin: 0 auto; padding: 34px 24px 10px; }}
.single-section > .section-head {{ margin-bottom: 12px; }}
@media (max-width: 820px) {{ .hero-lite .hero-grid {{ grid-template-columns: 1fr; }} }}
@media (prefers-reduced-motion: reduce) {{ .quick-chips button:hover {{ transform: none; }} }}
</style>
</head>
<body>

<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="#top">
      <span class="brand-mark">SAT-CAT/JP</span>
      <span class="brand-sub">衛星コンポーネント・カタログ 日本語版</span>
    </a>
    <nav class="nav">
      <a href="#top" class="active">ホーム</a>
      <a href="#catalog" id="nav-all">カタログ検索</a>
      <a href="#designer">デザイナ</a>
      <a href="#calc">計算</a>
      <a href="#vendors">ベンダー</a>
      <a href="#catalog" id="nav-jp">国産</a>
    </nav>
  </div>
</header>
<div class="ruler" aria-hidden="true"></div>

<section class="hero-lite" id="top">
  <div class="hero-grid">
    <div>
      <h1>衛星コンポーネントを、日本語で<span class="accent">探し、比べ、選ぶ。</span></h1>
      <p>サブシステム・種別・地域・パラメトリック条件で絞り込み、最大3件を並列比較。ミッションデザイナで質量・電力バジェットの当たり付けまで。単一HTMLで動作し、通信・ログイン不要です。</p>
      <form class="hero-search" id="sf-search" role="search">
        <input type="search" id="sf-q" placeholder="製品名・メーカー・種別で検索(例: スタートラッカ)" aria-label="カタログ検索">
        <button type="submit" class="btn btn-primary">検索</button>
      </form>
    </div>
    {hero_visual}
  </div>
  <div class="stat-strip" id="stat-strip"></div>
  <div class="quick-chips" id="quick-chips"></div>
</section>

<div id="catalog"></div>
{body_core}

<section class="single-section" id="designer">
  <div class="section-head">
    <h2>ミッションデザイナ</h2>
    <span class="en">EARLY FORMULATION — MASS &amp; POWER BUDGET</span>
  </div>
  <p class="section-lede">サブシステムごとに部品を選ぶと、質量・消費電力・TRLのバジェットを自動集計します(参考値)。</p>
  {dsec}
</section>

<section class="single-section" id="calc">
  <div class="section-head">
    <h2>計算ツール</h2>
    <span class="en">QUICK ENGINEERING CALCULATORS</span>
  </div>
  <p class="section-lede">構想検討の当たり付けに使える簡易計算ツールです。入力すると即座に結果が表示されます。いずれも理想化した式に基づく概算であり、詳細設計には各分野の正式な解析をご利用ください。</p>
  <div id="calc-root" class="calc-grid"></div>
</section>

<section class="single-section" id="vendors">
  <div class="section-head">
    <h2>ベンダーディレクトリ</h2>
    <span class="en">VENDOR DIRECTORY — <span id="vendor-total">—</span></span>
  </div>
  <p class="section-lede">国産メーカーを先頭に表示。「この社の製品を見る」でカタログ検索に反映されます。</p>
  <div id="vendor-root" class="vendor-grid" data-linkbase="#catalog"></div>
</section>

<footer class="site-footer">
  <div class="footer-inner">
    <div>SAT-CAT/JP — 衛星コンポーネント・カタログ 日本語版(単一ファイル版・社内リファレンス版)</div>
    <div>データはすべて参考値です。</div>
  </div>
</footer>

<script>
{data}
</script>
<script>
{i18n}
</script>
<script>
{art}
</script>
<script>
{app_single}
</script>
<script>
{dsg}
</script>
<script>
{vnd}
</script>
<script>
{calc}
</script>
<script>
(function () {{
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) {{
    document.querySelectorAll("animateMotion, animate").forEach(function (a) {{ a.remove(); }});
  }}
  function renderHero() {{
    var strip = document.getElementById("stat-strip");
    var jp = COMPONENTS.filter(function (c) {{ return c.region === "jp"; }}).length;
    var trl9 = COMPONENTS.filter(function (c) {{ return c.trl >= 9; }}).length;
    var vendors = {{}};
    COMPONENTS.forEach(function (c) {{ vendors[c.maker] = 1; }});
    strip.innerHTML =
      "<span>" + I18N.t("収録コンポーネント") + "<b>" + I18N.unit(COMPONENTS.length, "件") + "</b></span>" +
      "<span>" + I18N.t("ベンダー") + "<b>" + I18N.unit(Object.keys(vendors).length, "社") + "</b></span>" +
      "<span>" + I18N.t("サブシステム分類") + "<b>" + I18N.unit(Object.keys(SUBSYSTEMS).length, "系") + "</b></span>" +
      "<span>" + I18N.t("国産(日本)エントリ") + "<b>" + I18N.unit(jp, "件") + "</b></span>" +
      "<span>" + I18N.t("フライト実績 TRL 9") + "<b>" + I18N.unit(trl9, "件") + "</b></span>";

    var chips = document.getElementById("quick-chips");
    chips.innerHTML = "";
    var all = document.createElement("button");
    all.textContent = I18N.t("すべて表示");
    all.addEventListener("click", function () {{ SATCAT.resetAll(); }});
    chips.appendChild(all);
    Object.keys(SUBSYSTEMS).forEach(function (key) {{
      var b = document.createElement("button");
      b.textContent = I18N.tSubLabel(key);
      b.addEventListener("click", function () {{ SATCAT.setSub(key); location.hash = "catalog"; }});
      chips.appendChild(b);
    }});
    var jpBtn = document.createElement("button");
    jpBtn.className = "jp"; jpBtn.textContent = I18N.t("国産のみ");
    jpBtn.addEventListener("click", function () {{ SATCAT.setRegion("jp"); location.hash = "catalog"; }});
    chips.appendChild(jpBtn);
  }}
  renderHero();
  window.__satcatHooks = window.__satcatHooks || [];
  window.__satcatHooks.push(renderHero);

  document.getElementById("nav-all").addEventListener("click", function () {{ SATCAT.resetAll(); }});
  document.getElementById("nav-jp").addEventListener("click", function () {{ SATCAT.setRegion("jp"); }});

  document.getElementById("sf-search").addEventListener("submit", function (e) {{
    e.preventDefault();
    SATCAT.setKw(document.getElementById("sf-q").value);
    location.hash = "catalog";
  }});
}})();
</script>
</body>
</html>
"""
with open(OUT, "w", encoding="utf-8") as f:
    f.write(html)
print("built:", OUT, round(len(html.encode("utf-8")) / 1024, 1), "KB")
