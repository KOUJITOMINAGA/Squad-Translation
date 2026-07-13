// 簡易計算ツール: 円軌道 / ホーマン遷移 / ツィオルコフスキー / 自由空間伝搬損失
(function () {
  "use strict";
  const root = document.getElementById("calc-root");
  if (!root) return;

  const MU = 398600.4418;   // 地球重力定数 [km^3/s^2]
  const RE = 6378.137;      // 地球赤道半径 [km]
  const G0 = 9.80665;       // 標準重力加速度 [m/s^2]

  const T = s => (window.I18N ? I18N.t(s) : s);
  const num = v => { const x = parseFloat(v); return isFinite(x) ? x : null; };
  const f = (x, d) => x.toLocaleString(undefined, { maximumFractionDigits: d, minimumFractionDigits: 0 });

  // 各計算機の定義: {id, title, note, inputs:[{key,label,unit,ph}], compute(vals)->[[label,value],...]}
  const CALCS = [
    {
      id: "orbit",
      title: "円軌道計算",
      note: "円軌道の高度から、軌道周期・軌道速度・1日あたりの周回数を求めます。",
      inputs: [{ key: "h", label: "軌道高度", unit: "km", ph: "500" }],
      compute(v) {
        if (v.h == null || v.h < 0) return null;
        const a = RE + v.h;
        const Tsec = 2 * Math.PI * Math.sqrt(a * a * a / MU);
        const vel = Math.sqrt(MU / a);
        return [
          ["軌道周期", f(Tsec / 60, 2) + " " + T("分") + "(" + f(Tsec, 0) + " s)"],
          ["軌道速度", f(vel, 3) + " km/s"],
          ["1日あたり周回数", f(86400 / Tsec, 2) + " " + T("周")]
        ];
      }
    },
    {
      id: "hohmann",
      title: "ホーマン遷移ΔV",
      note: "円軌道間のホーマン遷移に必要なΔVを求めます(同一平面・円軌道間)。",
      inputs: [
        { key: "h1", label: "初期軌道高度", unit: "km", ph: "500" },
        { key: "h2", label: "目標軌道高度", unit: "km", ph: "35786" }
      ],
      compute(v) {
        if (v.h1 == null || v.h2 == null || v.h1 < 0 || v.h2 < 0 || v.h1 === v.h2) return null;
        const r1 = RE + v.h1, r2 = RE + v.h2, at = (r1 + r2) / 2;
        const dv1 = Math.abs(Math.sqrt(MU / r1) * (Math.sqrt(2 * r2 / (r1 + r2)) - 1));
        const dv2 = Math.abs(Math.sqrt(MU / r2) * (1 - Math.sqrt(2 * r1 / (r1 + r2))));
        const tof = Math.PI * Math.sqrt(at * at * at / MU);
        return [
          ["ΔV1(遷移軌道投入)", f(dv1 * 1000, 1) + " m/s"],
          ["ΔV2(円軌道化)", f(dv2 * 1000, 1) + " m/s"],
          ["合計ΔV", f((dv1 + dv2) * 1000, 1) + " m/s"],
          ["遷移時間", f(tof / 3600, 2) + " " + T("時間")]
        ];
      }
    },
    {
      id: "tsiolkovsky",
      title: "推進薬量(ツィオルコフスキー)",
      note: "必要ΔV・比推力・乾燥質量から、必要な推進薬質量を求めます。",
      inputs: [
        { key: "dv", label: "必要ΔV", unit: "m/s", ph: "150" },
        { key: "isp", label: "比推力", unit: "s", ph: "220" },
        { key: "md", label: "乾燥質量", unit: "kg", ph: "50" }
      ],
      compute(v) {
        if (v.dv == null || v.isp == null || v.md == null || v.dv < 0 || v.isp <= 0 || v.md <= 0) return null;
        const mr = Math.exp(v.dv / (v.isp * G0));
        const mp = v.md * (mr - 1);
        return [
          ["質量比 m0/mf", f(mr, 4)],
          ["必要推進薬質量", f(mp, 2) + " kg"],
          ["初期質量(ウェット)", f(v.md + mp, 2) + " kg"],
          ["推進薬質量比", f(mp / (v.md + mp) * 100, 1) + " %"]
        ];
      }
    },
    {
      id: "fspl",
      title: "自由空間伝搬損失(FSPL)",
      note: "距離と周波数から自由空間伝搬損失を求めます。EIRPと受信アンテナ利得を入れると受信電力の目安も計算します。",
      inputs: [
        { key: "d", label: "距離(スラントレンジ)", unit: "km", ph: "2000" },
        { key: "fq", label: "周波数", unit: "GHz", ph: "8.2" },
        { key: "eirp", label: "EIRP(任意)", unit: "dBW", ph: "10" },
        { key: "gr", label: "受信アンテナ利得(任意)", unit: "dBi", ph: "30" }
      ],
      compute(v) {
        if (v.d == null || v.fq == null || v.d <= 0 || v.fq <= 0) return null;
        const fspl = 92.45 + 20 * Math.log10(v.d) + 20 * Math.log10(v.fq);
        const out = [["自由空間伝搬損失", f(fspl, 2) + " dB"]];
        if (v.eirp != null && v.gr != null) {
          out.push(["受信電力の目安", f(v.eirp - fspl + v.gr, 2) + " dBW"]);
          out.push(["", T("※ 大気損失・ポインティング損失等は含みません。")]);
        }
        return out;
      }
    }
  ];

  function build() {
    root.innerHTML = CALCS.map(c =>
      '<section class="calc-card" data-calc="' + c.id + '">' +
        '<h3>' + T(c.title) + '</h3>' +
        '<p class="calc-note">' + T(c.note) + '</p>' +
        '<div class="calc-inputs">' +
          c.inputs.map(i =>
            '<label class="calc-field">' + T(i.label) +
              '<span><input type="number" step="any" inputmode="decimal" data-key="' + i.key + '" placeholder="' + i.ph + '"> ' + i.unit + '</span>' +
            '</label>'
          ).join("") +
        '</div>' +
        '<div class="calc-result" aria-live="polite"></div>' +
      '</section>'
    ).join("");
  }

  function recalc(card) {
    const def = CALCS.find(c => c.id === card.dataset.calc);
    const vals = {};
    card.querySelectorAll("input").forEach(i => { vals[i.dataset.key] = num(i.value); });
    const res = def.compute(vals);
    const box = card.querySelector(".calc-result");
    if (!res) { box.innerHTML = ""; return; }
    box.innerHTML = '<table class="spec-table"><tbody>' +
      res.map(r => '<tr><th>' + (r[0] ? T(r[0]) : "") + '</th><td class="mono">' + r[1] + '</td></tr>').join("") +
      '</tbody></table>';
  }

  root.addEventListener("input", e => {
    const card = e.target.closest(".calc-card");
    if (card) recalc(card);
  });

  build();
  window.__satcatHooks = window.__satcatHooks || [];
  window.__satcatHooks.push(() => {
    // 入力値を保持したまま言語切替
    const saved = {};
    root.querySelectorAll(".calc-card").forEach(card => {
      const id = card.dataset.calc; saved[id] = {};
      card.querySelectorAll("input").forEach(i => { saved[id][i.dataset.key] = i.value; });
    });
    build();
    root.querySelectorAll(".calc-card").forEach(card => {
      const id = card.dataset.calc;
      card.querySelectorAll("input").forEach(i => { i.value = (saved[id] && saved[id][i.dataset.key]) || ""; });
      recalc(card);
    });
  });
})();
