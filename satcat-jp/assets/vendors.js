// ベンダーディレクトリ: データからメーカー一覧を自動生成
(function () {
  "use strict";
  const root = document.getElementById("vendor-root");
  if (!root) return;

  const vendors = {};
  COMPONENTS.forEach(c => {
    if (!vendors[c.maker]) vendors[c.maker] = { region: c.region, items: [], types: new Set(), subs: new Set() };
    vendors[c.maker].items.push(c);
    vendors[c.maker].types.add(c.type);
    vendors[c.maker].subs.add(c.sub);
  });

  const names = Object.keys(vendors).sort((a, b) => {
    const ra = vendors[a].region === "jp" ? 0 : 1;
    const rb = vendors[b].region === "jp" ? 0 : 1;
    return ra - rb || a.localeCompare(b, "ja");
  });

  const linkBase = root.dataset.linkbase || "catalog.html";
  function renderVendors() {
    root.innerHTML = names.map(name => {
      const v = vendors[name];
      const subLabels = [...v.subs].map(k => I18N.tSubLabel(k)).join(" / ");
      const href = linkBase.indexOf("#") === 0
        ? linkBase
        : linkBase + "?q=" + encodeURIComponent(name);
      const meta = I18N.lang === "en"
        ? v.items.length + " items / " + v.types.size + " types"
        : "掲載 " + v.items.length + " 件 / " + v.types.size + " 種別";
      return '<article class="vendor-card">' +
        '<div class="vendor-head">' +
          '<h3>' + name + '</h3>' +
          (v.region === "jp" ? '<span class="tag tag-jp">' + I18N.t("国産") + '</span>' : '<span class="tag">' + I18N.tRegion(REGIONS[v.region]) + '</span>') +
        '</div>' +
        '<div class="vendor-meta mono">' + meta + '</div>' +
        '<div class="vendor-subs">' + subLabels + '</div>' +
        '<a class="btn btn-ghost vendor-link" data-vendor="' + name.replace(/"/g, "&quot;") + '" href="' + href + '">' + I18N.t("この社の製品を見る →") + '</a>' +
      '</article>';
    }).join("");

    const total = document.getElementById("vendor-total");
    if (total) total.textContent = I18N.unit(names.length, "社");
  }
  renderVendors();
  window.__satcatHooks = window.__satcatHooks || [];
  window.__satcatHooks.push(renderVendors);

  // 単一ファイル版: カタログセクションへスクロールしキーワードを注入
  if (linkBase.indexOf("#") === 0 && window.SATCAT) {
    root.addEventListener("click", e => {
      const a = e.target.closest(".vendor-link");
      if (!a) return;
      const kw = document.getElementById("kw");
      if (kw) {
        kw.value = a.dataset.vendor;
        kw.dispatchEvent(new Event("input", { bubbles: true }));
      }
    });
  }
})();
