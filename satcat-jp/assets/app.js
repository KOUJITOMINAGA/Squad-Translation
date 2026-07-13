// カタログ検索・比較アプリ
(function () {
  "use strict";

  // ---- ゲージ正規化用スケール(対数)----
  const MASS_MIN = 1, MASS_MAX = 2500000;      // g
  const POWER_MIN = 0.1, POWER_MAX = 120;      // W
  function logRatio(v, lo, hi) {
    if (v == null) return null;
    const x = Math.max(lo, Math.min(hi, v));
    return (Math.log10(x) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo));
  }
  function fmtMass(g) {
    if (g == null) return "—";
    if (g >= 1000000) return (g / 1000000).toFixed(1) + " t";
    if (g >= 1000) return (g / 1000).toFixed(g >= 10000 ? 0 : 1) + " kg";
    return g + " g";
  }
  function fmtPower(w) { return w == null ? "—" : w + " W"; }

  // ---- 状態 ----
  const state = { kw: "", subs: new Set(), regions: new Set(), types: new Set(), massMax: null, powerMax: null, trl9: false, sort: "default" };
  const compare = [];   // component ids, max 3
  const byId = {};
  COMPONENTS.forEach(c => { byId[c.id] = c; });

  // ---- URLパラメータ初期化 ----
  const params = new URLSearchParams(location.search);
  (params.get("sub") || "").split(",").forEach(k => { if (SUBSYSTEMS[k]) state.subs.add(k); });
  (params.get("region") || "").split(",").forEach(k => { if (REGIONS[k]) state.regions.add(k); });
  if (params.get("q")) state.kw = params.get("q").trim().toLowerCase();
  (params.get("type") || "").split(",").forEach(t => { if (t) state.types.add(t); });
  if (params.get("trl9") === "1") state.trl9 = true;
  if (params.get("massmax")) { const v = parseFloat(params.get("massmax")); if (isFinite(v) && v > 0) state.massMax = v; }
  if (params.get("powermax")) { const v = parseFloat(params.get("powermax")); if (isFinite(v) && v > 0) state.powerMax = v; }
  if (params.get("sort")) state.sort = params.get("sort");

  // 状態→URL同期(共有可能な検索URL)
  function updateUrl() {
    try {
      const p = new URLSearchParams();
      if (state.kw) p.set("q", state.kw);
      if (state.subs.size) p.set("sub", [...state.subs].join(","));
      if (state.types.size) p.set("type", [...state.types].join(","));
      if (state.regions.size) p.set("region", [...state.regions].join(","));
      if (state.trl9) p.set("trl9", "1");
      if (state.massMax != null) p.set("massmax", String(state.massMax));
      if (state.powerMax != null) p.set("powermax", String(state.powerMax));
      if (state.sort !== "default") p.set("sort", state.sort);
      const qs = p.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
    } catch (_) { /* file://等でreplaceState不可の場合は無視 */ }
  }

  // ---- フィルタUI構築 ----
  const fSub = document.getElementById("f-sub");
  Object.entries(SUBSYSTEMS).forEach(([key, s]) => {
    const n = COMPONENTS.filter(c => c.sub === key).length;
    const label = document.createElement("label");
    label.className = "filter-option";
    label.innerHTML = '<input type="checkbox" value="' + key + '"' + (state.subs.has(key) ? " checked" : "") + '> ' +
      s.label + ' <span class="n">' + n + "</span>";
    fSub.appendChild(label);
  });
  const fRegion = document.getElementById("f-region");
  Object.entries(REGIONS).forEach(([key, name]) => {
    const n = COMPONENTS.filter(c => c.region === key).length;
    const label = document.createElement("label");
    label.className = "filter-option";
    label.innerHTML = '<input type="checkbox" value="' + key + '"' + (state.regions.has(key) ? " checked" : "") + '> ' +
      name + ' <span class="n">' + n + "</span>";
    fRegion.appendChild(label);
  });

  // ---- 種別(コンポーネントタイプ)ファセット ----
  const fType = document.getElementById("f-type");
  function rebuildTypeFacet() {
    if (!fType) return;
    const scope = state.subs.size ? COMPONENTS.filter(c => state.subs.has(c.sub)) : COMPONENTS;
    const counts = {};
    scope.forEach(c => { counts[c.type] = (counts[c.type] || 0) + 1; });
    const types = Object.keys(counts).sort((a, b) => a.localeCompare(b, "ja"));
    [...state.types].forEach(t => { if (!counts[t]) state.types.delete(t); });
    fType.innerHTML = types.map(t =>
      '<label class="filter-option"><input type="checkbox" value="' + t + '"' +
      (state.types.has(t) ? " checked" : "") + '> ' + I18N.tType(t) + ' <span class="n">' + counts[t] + "</span></label>"
    ).join("");
  }
  rebuildTypeFacet();

  // ---- イベント ----
  const kwInput = document.getElementById("kw");
  if (state.kw) kwInput.value = params.get("q") || "";
  kwInput.addEventListener("input", e => { state.kw = e.target.value.trim().toLowerCase(); render(); });
  fSub.addEventListener("change", e => { toggleSet(state.subs, e.target); rebuildTypeFacet(); render(); });
  if (fType) fType.addEventListener("change", e => { toggleSet(state.types, e.target); render(); });
  const fMassMax = document.getElementById("f-mass-max");
  const fPowerMax = document.getElementById("f-power-max");
  if (fMassMax) fMassMax.addEventListener("input", e => {
    const v = parseFloat(e.target.value); state.massMax = isFinite(v) && v > 0 ? v : null; render();
  });
  if (fPowerMax) fPowerMax.addEventListener("input", e => {
    const v = parseFloat(e.target.value); state.powerMax = isFinite(v) && v > 0 ? v : null; render();
  });
  // URLパラメータからのUI初期値反映
  document.getElementById("f-trl9").checked = state.trl9;
  document.getElementById("sort").value = ["default","mass-asc","mass-desc","power-asc","trl-desc","name"].includes(state.sort) ? state.sort : "default";
  state.sort = document.getElementById("sort").value;
  if (fMassMax && state.massMax != null) fMassMax.value = state.massMax;
  if (fPowerMax && state.powerMax != null) fPowerMax.value = state.powerMax;
  fRegion.addEventListener("change", e => { toggleSet(state.regions, e.target); render(); });
  document.getElementById("f-trl9").addEventListener("change", e => { state.trl9 = e.target.checked; render(); });
  document.getElementById("sort").addEventListener("change", e => { state.sort = e.target.value; render(); });
  document.getElementById("reset").addEventListener("click", () => {
    state.kw = ""; state.subs.clear(); state.regions.clear(); state.types.clear();
    state.massMax = null; state.powerMax = null; state.trl9 = false; state.sort = "default";
    document.getElementById("kw").value = "";
    document.getElementById("f-trl9").checked = false;
    document.getElementById("sort").value = "default";
    if (fMassMax) fMassMax.value = "";
    if (fPowerMax) fPowerMax.value = "";
    rebuildTypeFacet();
    document.querySelectorAll('.filters input[type="checkbox"]').forEach(cb => { if (cb.id !== "f-trl9") cb.checked = false; });
    render();
  });
  function toggleSet(set, input) { if (input.checked) set.add(input.value); else set.delete(input.value); }

  // ---- フィルタ・ソート ----
  function filtered() {
    let list = COMPONENTS.filter(c => {
      if (state.subs.size && !state.subs.has(c.sub)) return false;
      if (state.types.size && !state.types.has(c.type)) return false;
      if (state.regions.size && !state.regions.has(c.region)) return false;
      if (state.massMax != null && !(c.mass != null && c.mass <= state.massMax)) return false;
      if (state.powerMax != null && !(c.power != null && c.power <= state.powerMax)) return false;
      if (state.trl9 && c.trl < 9) return false;
      if (state.kw) {
        const hay = (c.name + " " + c.maker + " " + c.type + " " + c.desc + " " + SUBSYSTEMS[c.sub].label + " " + I18N.hayExtra(c)).toLowerCase();
        if (!hay.includes(state.kw)) return false;
      }
      return true;
    });
    const cmp = {
      "mass-asc":  (a, b) => (a.mass ?? Infinity) - (b.mass ?? Infinity),
      "mass-desc": (a, b) => (b.mass ?? -1) - (a.mass ?? -1),
      "power-asc": (a, b) => (a.power ?? Infinity) - (b.power ?? Infinity),
      "trl-desc":  (a, b) => b.trl - a.trl,
      "name":      (a, b) => a.name.localeCompare(b.name, "ja")
    }[state.sort];
    if (cmp) list = list.slice().sort(cmp);
    return list;
  }

  // ---- カード描画 ----
  const results = document.getElementById("results");
  const emptyEl = document.getElementById("empty");
  const countEl = document.getElementById("count");

  function gaugeHTML(label, ratio, valueText, cls) {
    const pct = ratio == null ? 0 : Math.round(ratio * 100);
    const barInner = ratio == null ? "" : '<span style="width:' + pct + '%"></span>';
    return '<div class="gauge ' + (cls || "") + '">' +
      '<span class="gk">' + label + '</span>' +
      '<span class="bar">' + barInner + '</span>' +
      '<span class="gv">' + valueText + '</span></div>';
  }

  function cardHTML(c) {
    const inCmp = compare.includes(c.id);
    return '<article class="comp-card" data-id="' + c.id + '">' +
      '<div class="comp-art" aria-hidden="true">' + (window.COMP_ART ? COMP_ART(c) : "") + '</div>' +
      '<div class="comp-tags">' +
        '<span class="tag tag-sub">' + I18N.tSubLabel(c.sub) + '</span>' +
        '<span class="tag">' + I18N.tType(c.type) + '</span>' +
        (c.region === "jp" ? '<span class="tag tag-jp">' + I18N.t("国産") + '</span>' : '<span class="tag">' + I18N.tRegion(REGIONS[c.region]) + '</span>') +
      '</div>' +
      '<h3>' + I18N.tName(c) + '</h3>' +
      '<div class="comp-maker">' + c.maker + '</div>' +
      '<p class="comp-desc">' + I18N.tDesc(c) + '</p>' +
      '<div class="gauges">' +
        gaugeHTML(I18N.t("質量"), logRatio(c.mass, MASS_MIN, MASS_MAX), fmtMass(c.mass)) +
        gaugeHTML(I18N.t("消費電力"), logRatio(c.power, POWER_MIN, POWER_MAX), fmtPower(c.power)) +
        gaugeHTML("TRL", c.trl / 9, "TRL " + c.trl, "trl") +
      '</div>' +
      '<div class="comp-actions">' +
        '<button class="btn-sm act-detail">' + I18N.t("詳細") + '</button>' +
        '<button class="btn-sm act-compare' + (inCmp ? " in-compare" : "") + '">' +
          (inCmp ? I18N.t("比較に追加済み ✓") : I18N.t("比較に追加")) + '</button>' +
      '</div></article>';
  }

  function render() {
    updateUrl();
    const list = filtered();
    countEl.textContent = list.length;
    results.innerHTML = list.map(cardHTML).join("");
    emptyEl.style.display = list.length ? "none" : "block";
    renderTray();
  }

  results.addEventListener("click", e => {
    const card = e.target.closest(".comp-card");
    if (!card) return;
    const id = card.dataset.id;
    if (e.target.classList.contains("act-detail")) openDetail(id);
    else if (e.target.classList.contains("act-compare")) toggleCompare(id);
  });

  // ---- 比較トレイ ----
  const tray = document.getElementById("tray");
  const trayChips = document.getElementById("tray-chips");

  function toggleCompare(id) {
    const i = compare.indexOf(id);
    if (i >= 0) compare.splice(i, 1);
    else {
      if (compare.length >= 3) { trayNotice(I18N.t("比較は最大3件までです。トレイから1件外してください。")); return; }
      compare.push(id);
    }
    render();
  }

  function renderTray() {
    if (!compare.length) { tray.classList.remove("visible"); return; }
    tray.classList.add("visible");
    trayChips.innerHTML = compare.map(id =>
      '<span class="tray-chip">' + I18N.tName(byId[id]) +
      ' <button data-remove="' + id + '" aria-label="' + I18N.t("比較から外す") + '">×</button></span>'
    ).join(" ");
  }
  trayChips.addEventListener("click", e => {
    const id = e.target.dataset.remove;
    if (id) toggleCompare(id);
  });
  document.getElementById("tray-clear").addEventListener("click", () => { compare.length = 0; render(); });
  document.getElementById("tray-compare").addEventListener("click", () => {
    if (compare.length >= 2) openCompare();
    else trayNotice(I18N.t("2件以上を追加すると比較できます。"));
  });

  // ---- トレイ内通知(非ブロッキング)----
  let noticeTimer = null;
  function trayNotice(msg) {
    const tray = document.getElementById("tray");
    tray.classList.add("visible");
    let el = document.getElementById("tray-notice");
    if (!el) {
      el = document.createElement("div");
      el.id = "tray-notice";
      el.className = "tray-notice";
      el.setAttribute("role", "status");
      tray.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { el.classList.remove("show"); renderTray(); }, 2600);
  }

  // ---- モーダル共通 ----
  const modalBg = document.getElementById("modal-bg");
  const modalBox = document.getElementById("modal-box");
  function openModal(html) {
    modalBox.innerHTML = html;
    modalBg.classList.add("open");
    modalBox.querySelector(".modal-close").focus();
  }
  function closeModal() { modalBg.classList.remove("open"); }
  modalBg.addEventListener("click", e => { if (e.target === modalBg) closeModal(); });
  modalBox.addEventListener("click", e => { if (e.target.classList.contains("modal-close")) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

  // ---- 詳細モーダル ----
  function openDetail(id) {
    const c = byId[id];
    const rows = [
      [I18N.t("メーカー"), c.maker],
      [I18N.t("サブシステム"), I18N.tSubLabel(c.sub) + "(" + SUBSYSTEMS[c.sub].en + ")"],
      [I18N.t("種別"), I18N.tType(c.type)],
      [I18N.t("地域"), I18N.tRegion(REGIONS[c.region])],
      [I18N.t("質量(参考)"), fmtMass(c.mass)],
      [I18N.t("消費電力(参考)"), fmtPower(c.power)],
      [I18N.t("TRL(参考)"), "TRL " + c.trl],
      [I18N.t("価格帯(目安)"), I18N.tPrice(c.price)],
      [I18N.t("実績"), I18N.tHeritage(c)]
    ].concat(c.specs.map(I18N.tSpec));
    openModal(
      '<div class="modal-head"><div>' +
        '<div class="comp-tags" style="margin-bottom:8px">' +
          '<span class="tag tag-sub">' + I18N.tSubLabel(c.sub) + '</span>' +
          (c.region === "jp" ? '<span class="tag tag-jp">' + I18N.t("国産") + '</span>' : "") +
        '</div>' +
        '<h2>' + I18N.tName(c) + '</h2></div>' +
        '<button class="modal-close" aria-label="' + I18N.t("閉じる") + '">×</button></div>' +
      '<div class="comp-art modal-art" aria-hidden="true">' + (window.COMP_ART ? COMP_ART(c) : "") + '</div>' +
      '<p style="color:var(--muted);font-size:13.5px;margin-bottom:16px">' + I18N.tDesc(c) + '</p>' +
      '<table class="spec-table"><tbody>' +
        rows.map(r => '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>').join("") +
      '</tbody></table>' +
      '<div class="modal-actions">' +
        (c.link ? '<a class="btn btn-primary" target="_blank" rel="noopener" href="' + c.link + '">' + I18N.t("公式ページ・製品写真 ↗") + '</a>' : "") +
        '<button class="btn btn-primary" id="rfq-toggle" data-id="' + c.id + '">' + I18N.t("見積・データシート請求(RFQ)") + '</button>' +
        '<a class="btn btn-ghost" target="_blank" rel="noopener" href="https://www.google.com/search?q=' +
          encodeURIComponent(c.maker + " " + c.name + " datasheet") + '">' + I18N.t("データシートを検索 ↗") + '</a>' +
      '</div>' +
      '<div id="rfq-panel" class="rfq-panel" hidden>' +
        '<h3>' + I18N.t("RFQ(見積依頼)文面") + '</h3>' +
        '<p class="rfq-hint">' + I18N.t("下書きを生成しました。◯◯の箇所を編集し、メーカー窓口宛にお送りください(宛先はメーカー公式サイトでご確認ください)。") + '</p>' +
        '<textarea id="rfq-text" rows="14" spellcheck="false"></textarea>' +
        '<div class="rfq-actions">' +
          '<button class="btn btn-primary" id="rfq-copy">' + I18N.t("文面をコピー") + '</button>' +
          '<a class="btn btn-ghost" id="rfq-mail" href="#">' + I18N.t("メールアプリで開く") + '</a>' +
        '</div>' +
      '</div>' +
      '<p class="note">' + I18N.t("※ 参考値。正式な仕様はメーカーの最新データシートを参照してください。") + '</p>'
    );
  }

  // ---- RFQ文面生成 ----
  function rfqTemplate(c) {
    if (I18N.lang === "en") {
      return (
        "Dear " + c.maker + " team,\n\n" +
        "My name is ____ from ____ (company / department).\n" +
        "We would like to request a quotation and documentation for the following product.\n\n" +
        "PRODUCT\n" +
        "  Name: " + I18N.tName(c) + "\n" +
        "  Type: " + I18N.tType(c.type) + " (" + I18N.tSubLabel(c.sub) + ")\n\n" +
        "REQUEST\n" +
        "  - Budgetary quotation (estimated quantity: __ units)\n" +
        "  - Latest datasheet / ICD\n" +
        "  - Standard lead time\n" +
        "  - Export-control considerations (classification, etc.)\n\n" +
        "INTENDED USE\n" +
        "  - Mission outline: ____ (e.g. LEO Earth-observation satellite, __-year design life)\n" +
        "  - Desired delivery: around __ /__ (year/month)\n\n" +
        "Thank you very much for your consideration.\n\n" +
        "----------------------------------------\n" +
        "Company: ____\nName: ____\nEmail: ____\nPhone: ____\n" +
        "----------------------------------------"
      );
    }
    return (
      c.maker + " 御中\n\n" +
      "お世話になっております。◯◯(会社名・部署)の◯◯と申します。\n" +
      "貴社製品について、下記のとおりお見積とデータシートのご提供をお願いいたします。\n\n" +
      "■ 対象製品\n" +
      "  製品名: " + c.name + "\n" +
      "  種別: " + c.type + "(" + SUBSYSTEMS[c.sub].label + ")\n\n" +
      "■ 依頼内容\n" +
      "  ・概算見積(想定数量: ◯台)\n" +
      "  ・最新データシート/ICDのご提供\n" +
      "  ・標準納期とリードタイム\n" +
      "  ・輸出管理上の留意事項(該非判定等)\n\n" +
      "■ 想定用途・条件\n" +
      "  ・ミッション概要: ◯◯(例: LEO地球観測衛星、設計寿命◯年)\n" +
      "  ・希望納期: ◯◯年◯月頃\n\n" +
      "ご多忙のところ恐れ入りますが、ご対応のほどよろしくお願いいたします。\n\n" +
      "----------------------------------------\n" +
      "会社名: ◯◯\n氏名: ◯◯\nメール: ◯◯\n電話: ◯◯\n" +
      "----------------------------------------"
    );
  }
  modalBox.addEventListener("input", e => {
    if (e.target.id === "rfq-text") {
      const mail = document.getElementById("rfq-mail");
      if (mail) mail.href = mail.href.replace(/&body=.*$/, "&body=" + encodeURIComponent(e.target.value));
    }
  });
  modalBox.addEventListener("click", e => {
    if (e.target.id === "rfq-toggle") {
      const c = byId[e.target.dataset.id];
      const panel = document.getElementById("rfq-panel");
      const ta = document.getElementById("rfq-text");
      if (panel.hidden) {
        if (!ta.value) ta.value = rfqTemplate(c);
        const mail = document.getElementById("rfq-mail");
        mail.href = "mailto:?subject=" + encodeURIComponent(I18N.lang === "en" ? "[RFQ] " + I18N.tName(c) : "【お見積・資料のご依頼】" + c.name + " について") +
          "&body=" + encodeURIComponent(ta.value);
        panel.hidden = false;
        e.target.textContent = I18N.t("RFQ文面を閉じる");
      } else {
        panel.hidden = true;
        e.target.textContent = I18N.t("見積・データシート請求(RFQ)");
      }
    }
    if (e.target.id === "rfq-copy") {
      const ta = document.getElementById("rfq-text");
      const done = () => {
        e.target.textContent = I18N.t("コピーしました ✓");
        setTimeout(() => { e.target.textContent = I18N.t("文面をコピー"); }, 1800);
      };
      // 編集内容をmailtoにも反映
      const mail = document.getElementById("rfq-mail");
      if (mail) mail.href = mail.href.replace(/&body=.*$/, "&body=" + encodeURIComponent(ta.value));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(ta.value).then(done, done);
      } else {
        ta.select();
        try { document.execCommand("copy"); } catch (_) {}
        done();
      }
    }
  });

  // ---- 比較モーダル ----
  function openCompare() {
    const items = compare.map(id => byId[id]);
    const masses = items.map(c => c.mass);
    const powers = items.map(c => c.power);
    const trls = items.map(c => c.trl);
    const minMass = Math.min.apply(null, masses.filter(v => v != null));
    const minPower = Math.min.apply(null, powers.filter(v => v != null));
    const maxTrl = Math.max.apply(null, trls);

    function row(label, cells) {
      return '<tr><th>' + label + '</th>' + cells.join("") + '</tr>';
    }
    function td(v, best) { return '<td' + (best ? ' class="best"' : "") + '>' + v + '</td>'; }

    openModal(
      '<div class="modal-head"><h2>' + (I18N.lang === "en" ? "Component Comparison (" + items.length + ")" : "コンポーネント比較(" + items.length + "件)") + '</h2>' +
      '<button class="modal-close" aria-label="閉じる">×</button></div>' +
      '<div style="overflow-x:auto"><table class="compare-table">' +
      '<thead><tr><th></th>' + items.map(c => "<th>" + I18N.tName(c) + "<br><span style='color:var(--muted);font-weight:400;font-size:11.5px'>" + c.maker + "</span></th>").join("") + '</tr></thead>' +
      '<tbody>' +
        row(I18N.t("サブシステム"), items.map(c => td(I18N.tSubLabel(c.sub)))) +
        row(I18N.t("種別"), items.map(c => td(I18N.tType(c.type)))) +
        row(I18N.t("地域"), items.map(c => td(c.region === "jp" ? I18N.t("日本(国産)") : I18N.tRegion(REGIONS[c.region])))) +
        row(I18N.t("質量(参考)"), items.map(c => td(fmtMass(c.mass), c.mass != null && c.mass === minMass))) +
        row(I18N.t("消費電力(参考)"), items.map(c => td(fmtPower(c.power), c.power != null && c.power === minPower))) +
        row(I18N.t("TRL(参考)"), items.map(c => td("TRL " + c.trl, c.trl === maxTrl))) +
        row(I18N.t("価格帯(目安)"), items.map(c => td(I18N.tPrice(c.price)))) +
        row(I18N.t("実績"), items.map(c => td(I18N.tHeritage(c)))) +
        row("主要スペック", items.map(c => td(c.specs.map(s => s[0] + ": " + s[1]).join("<br>")))) +
      '</tbody></table></div>' +
      '<div class="modal-actions">' +
        '<button class="btn btn-ghost" id="compare-csv">' + I18N.t("CSVをエクスポート") + '</button>' +
      '</div>' +
      '<p class="note">' + I18N.t("※ シアンのハイライトは比較対象内での最良値(最小質量・最小消費電力・最高TRL)を示します。数値はすべて参考値です。") + '</p>'
    );
  }

  // ---- CSVエクスポート ----
  function csvEscape(v) {
    const t = String(v == null ? "" : v);
    return /[",\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
  }
  function toCsv(rows) {
    return "\ufeff" + rows.map(r => r.map(csvEscape).join(",")).join("\r\n");
  }
  function downloadCsv(filename, rows) {
    const blob = new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function componentCsvRows(list) {
    const head = ["名称","メーカー","サブシステム","種別","地域","質量[g](参考)","消費電力[W](参考)","TRL(参考)","価格帯(目安)","実績","主要スペック","概要"].map(I18N.t);
    return [head].concat(list.map(c => [
      I18N.tName(c), c.maker, I18N.tSubLabel(c.sub), I18N.tType(c.type),
      c.region === "jp" ? I18N.t("日本(国産)") : I18N.tRegion(REGIONS[c.region]),
      c.mass != null ? c.mass : "", c.power != null ? c.power : "",
      c.trl, I18N.tPrice(c.price), I18N.tHeritage(c),
      c.specs.map(sp => I18N.tSpec(sp)).map(sp => sp[0] + ": " + sp[1]).join(" / "),
      I18N.tDesc(c)
    ]));
  }
  modalBox.addEventListener("click", e => {
    if (e.target.id === "compare-csv") {
      downloadCsv("satcat-jp_compare.csv", componentCsvRows(compare.map(id => byId[id])));
      e.target.textContent = I18N.t("エクスポートしました ✓");
      setTimeout(() => { e.target.textContent = I18N.t("CSVをエクスポート"); }, 1800);
    }
  });
  const exportBtn = document.getElementById("export-csv");
  if (exportBtn) exportBtn.addEventListener("click", () => {
    downloadCsv("satcat-jp_results.csv", componentCsvRows(filtered()));
    exportBtn.textContent = "✓";
    setTimeout(() => { exportBtn.textContent = "CSV"; }, 1500);
  });

  // 言語切替時の再描画フック
  window.__satcatHooks = window.__satcatHooks || [];
  window.__satcatHooks.push(() => { rebuildTypeFacet(); render(); });

  // 初期描画
  render();
})();
