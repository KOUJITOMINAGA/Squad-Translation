// 簡易ミッションデザイナ: サブシステムごとに部品を選び、質量・電力・価格帯を自動集計
(function () {
  "use strict";
  const root = document.getElementById("designer-root");
  if (!root) return;

  const picks = {};   // subKey -> { id, qty }

  function fmtMass(g) {
    if (g == null) return "—";
    if (g >= 1000000) return (g / 1000000).toFixed(2) + " t";
    if (g >= 1000) return (g / 1000).toFixed(2) + " kg";
    return g + " g";
  }

  function build() {
    root.innerHTML = Object.entries(SUBSYSTEMS).filter(([, s]) => s.budget !== false).map(([key, s]) => {
      const opts = COMPONENTS.filter(c => c.sub === key)
        .sort((a, b) => a.type.localeCompare(b.type, "ja"))
        .map(c => '<option value="' + c.id + '">[' + I18N.tType(c.type) + '] ' + I18N.tName(c) + ' — ' + c.maker + '</option>')
        .join("");
      return '<div class="dsg-row" data-sub="' + key + '">' +
        '<div class="dsg-sub"><span class="dsg-label">' + I18N.tSubLabel(key) + '</span><span class="dsg-en">' + s.en + '</span></div>' +
        '<select class="dsg-select" aria-label="' + I18N.tSubLabel(key) + '">' +
          '<option value="">' + I18N.t("— 選択しない —") + '</option>' + opts + '</select>' +
        '<label class="dsg-qty">' + I18N.t("数量") + ' <input type="number" min="1" max="8" value="1" disabled></label>' +
        '<div class="dsg-pick mono">—</div>' +
      '</div>';
    }).join("");
  }

  function recalc() {
    let mass = 0, power = 0, count = 0, trlMin = 10, unknownMass = 0, unknownPower = 0;
    const lines = [];
    Object.entries(picks).forEach(([sub, p]) => {
      if (!p || !p.id) return;
      const c = COMPONENTS.find(x => x.id === p.id);
      if (!c) return;
      const q = p.qty || 1;
      count += q;
      if (c.mass != null) mass += c.mass * q; else unknownMass++;
      if (c.power != null) power += c.power * q; else unknownPower++;
      trlMin = Math.min(trlMin, c.trl);
      lines.push(I18N.tSubLabel(sub) + ": " + I18N.tName(c) + "(" + c.maker + ")×" + q +
        " / " + fmtMass(c.mass) + " / " + (c.power != null ? c.power + " W" : "—") + " / TRL" + c.trl + " / " + c.price);
    });
    document.getElementById("dsg-mass").textContent = count ? fmtMass(mass) + (unknownMass ? I18N.t(" +不明") + unknownMass : "") : "—";
    document.getElementById("dsg-power").textContent = count ? power.toFixed(1) + " W" + (unknownPower ? I18N.t(" +不明") + unknownPower : "") : "—";
    document.getElementById("dsg-trl").textContent = count ? "TRL " + trlMin + I18N.t("(最小)") : "—";
    document.getElementById("dsg-count").textContent = count ? I18N.unit(count, "点") : "—";

    // 質量クラスの目安
    const cls =
      !count ? "—" :
      mass <= 2000   ? I18N.t("1U CubeSat 級(〜2 kg)") :
      mass <= 8000   ? I18N.t("3U CubeSat 級(〜8 kg)") :
      mass <= 16000  ? I18N.t("6U CubeSat 級(〜16 kg)") :
      mass <= 60000  ? I18N.t("超小型衛星級(〜60 kg)") :
      mass <= 200000 ? I18N.t("小型衛星級(〜200 kg)") :
      I18N.t("中型衛星級以上");
    document.getElementById("dsg-class").textContent = cls;
    root.dataset.summary = lines.join("\n");
  }

  root.addEventListener("change", e => {
    const row = e.target.closest(".dsg-row");
    if (!row) return;
    const sub = row.dataset.sub;
    const sel = row.querySelector("select");
    const qty = row.querySelector("input");
    const pickEl = row.querySelector(".dsg-pick");
    if (e.target === sel) {
      qty.disabled = !sel.value;
      if (!sel.value) qty.value = 1;
    }
    picks[sub] = sel.value ? { id: sel.value, qty: parseInt(qty.value, 10) || 1 } : null;
    const c = sel.value ? COMPONENTS.find(x => x.id === sel.value) : null;
    pickEl.textContent = c ? fmtMass(c.mass) + " / " + (c.power != null ? c.power + " W" : "—") + " / TRL" + c.trl : "—";
    recalc();
  });

  document.getElementById("dsg-copy").addEventListener("click", () => {
    const head = I18N.t("SAT-CAT/JP ミッションデザイナ 構成メモ\n") +
      I18N.t("合計質量: ") + document.getElementById("dsg-mass").textContent +
      I18N.t(" / 合計消費電力: ") + document.getElementById("dsg-power").textContent +
      " / " + document.getElementById("dsg-trl").textContent + "\n" +
      I18N.t("クラス目安: ") + document.getElementById("dsg-class").textContent + "\n---\n";
    const text = head + (root.dataset.summary || I18N.t("(部品未選択)"));
    const done = () => {
      const b = document.getElementById("dsg-copy");
      const t = b.textContent; b.textContent = I18N.t("コピーしました ✓");
      setTimeout(() => { b.textContent = t; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, done);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta); done();
    }
  });

  document.getElementById("dsg-clear").addEventListener("click", () => {
    Object.keys(picks).forEach(k => { picks[k] = null; });
    build(); recalc();
  });

  // ---- 構成のURL共有 ----
  function serialize() {
    return Object.entries(picks)
      .filter(([, p]) => p && p.id)
      .map(([, p]) => p.id + ":" + (p.qty || 1))
      .join(",");
  }
  function applyPicks() {
    root.querySelectorAll(".dsg-row").forEach(row => {
      const sub = row.dataset.sub;
      const p = picks[sub];
      const sel = row.querySelector("select");
      const qty = row.querySelector("input");
      const pickEl = row.querySelector(".dsg-pick");
      if (p && p.id) {
        sel.value = p.id;
        qty.disabled = false;
        qty.value = p.qty || 1;
        const c = COMPONENTS.find(x => x.id === p.id);
        pickEl.textContent = c ? fmtMass(c.mass) + " / " + (c.power != null ? c.power + " W" : "—") + " / TRL" + c.trl : "—";
      }
    });
  }
  function restoreFromUrl() {
    const q = new URLSearchParams(location.search).get("c");
    if (!q) return;
    q.split(",").forEach(pair => {
      const [id, qtyStr] = pair.split(":");
      const c = COMPONENTS.find(x => x.id === id);
      if (!c) return;
      const qty = Math.min(8, Math.max(1, parseInt(qtyStr, 10) || 1));
      picks[c.sub] = { id: c.id, qty: qty };
    });
    applyPicks();
  }

  const shareBtn = document.getElementById("dsg-share");
  if (shareBtn) shareBtn.addEventListener("click", () => {
    const enc = serialize();
    const base = location.href.split("#")[0].split("?")[0];
    const singleFile = !!document.getElementById("vendors"); // 単一ファイル版判定
    const url = enc ? base + "?c=" + encodeURIComponent(enc) + (singleFile ? "#designer" : "") : base;
    const done = () => {
      const t = shareBtn.textContent;
      shareBtn.textContent = enc ? I18N.t("URLをコピーしました ✓") : I18N.t("部品が未選択です");
      setTimeout(() => { shareBtn.textContent = t; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done, done);
    } else {
      const ta = document.createElement("textarea");
      ta.value = url; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (_) {}
      document.body.removeChild(ta); done();
    }
  });

  window.__satcatHooks = window.__satcatHooks || [];
  window.__satcatHooks.push(() => { build(); applyPicks(); recalc(); });

  build(); restoreFromUrl(); recalc();
})();
