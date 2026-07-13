// コンポーネント種別ごとのSVG線画サムネイル(軽量・画像ファイル不要)
(function () {
  "use strict";
  const G = "#D4A94E";      // gold
  const I = "#8FB4DC";      // ice blue
  const M = "#5A7194";      // muted line
  const S = 'fill="none" stroke-linecap="round" stroke-linejoin="round"';

  // 各アイコンは 120×72 のviewBoxに描画
  const ART = {
    wheel: `<circle cx="60" cy="36" r="24" stroke="${I}" stroke-width="2" ${S}/>
      <circle cx="60" cy="36" r="15.5" stroke="${M}" stroke-width="1.2" ${S} stroke-dasharray="3 4"/>
      <circle cx="60" cy="36" r="6" stroke="${G}" stroke-width="2" ${S}/>
      <path d="M60 12v7M60 53v7M36 36h7M77 36h7" stroke="${M}" stroke-width="1.4" ${S}/>`,
    optic: `<rect x="34" y="22" width="34" height="28" rx="3" stroke="${I}" stroke-width="2" ${S}/>
      <circle cx="51" cy="36" r="8.5" stroke="${G}" stroke-width="2" ${S}/>
      <circle cx="51" cy="36" r="3" fill="${G}"/>
      <path d="M68 30l22-12M68 36h24M68 42l22 12" stroke="${M}" stroke-width="1.2" ${S} stroke-dasharray="2 4"/>
      <path d="M92 15l2 3 3 1-3 1-2 3-2-3-3-1 3-1z" fill="${I}"/>`,
    sun: `<rect x="40" y="26" width="40" height="24" rx="3" stroke="${I}" stroke-width="2" ${S}/>
      <circle cx="60" cy="38" r="6" stroke="${G}" stroke-width="2" ${S}/>
      <path d="M60 12v8M43 17l4 6M77 17l-4 6M30 38h6M84 38h6" stroke="${G}" stroke-width="1.6" ${S}/>`,
    torquer: `<rect x="26" y="31" width="68" height="10" rx="5" stroke="${I}" stroke-width="2" ${S}/>
      <path d="M36 31c0-6 6-6 6 0s6 6 6 0 6-6 6 0 6 6 6 0 6-6 6 0 6 6 6 0" stroke="${G}" stroke-width="1.5" ${S}/>
      <path d="M18 36h8M94 36h8" stroke="${M}" stroke-width="1.6" ${S}/>`,
    gyro: `<ellipse cx="60" cy="36" rx="26" ry="10" stroke="${M}" stroke-width="1.4" ${S}/>
      <ellipse cx="60" cy="36" rx="26" ry="10" stroke="${I}" stroke-width="1.6" ${S} transform="rotate(60 60 36)"/>
      <ellipse cx="60" cy="36" rx="26" ry="10" stroke="${I}" stroke-width="1.6" ${S} transform="rotate(-60 60 36)"/>
      <circle cx="60" cy="36" r="4.5" fill="${G}"/>`,
    gnss: `<rect x="42" y="34" width="36" height="20" rx="2" stroke="${I}" stroke-width="2" ${S}/>
      <circle cx="60" cy="44" r="4" stroke="${G}" stroke-width="1.8" ${S}/>
      <path d="M48 26a17 17 0 0 1 24 0M42 19a26 26 0 0 1 36 0" stroke="${G}" stroke-width="1.6" ${S}/>`,
    chip: `<rect x="40" y="18" width="40" height="36" rx="3" stroke="${I}" stroke-width="2" ${S}/>
      <rect x="50" y="28" width="20" height="16" rx="2" stroke="${G}" stroke-width="1.8" ${S}/>
      <path d="M46 10v8M60 10v8M74 10v8M46 54v8M60 54v8M74 54v8M32 26h8M32 36h8M32 46h8M80 26h8M80 36h8M80 46h8" stroke="${M}" stroke-width="1.6" ${S}/>`,
    radio: `<rect x="30" y="28" width="34" height="20" rx="3" stroke="${I}" stroke-width="2" ${S}/>
      <path d="M38 36h18M38 42h10" stroke="${M}" stroke-width="1.4" ${S}/>
      <path d="M72 26a14 14 0 0 1 0 20M79 20a24 24 0 0 1 0 32M86 14a34 34 0 0 1 0 44" stroke="${G}" stroke-width="1.6" ${S}/>`,
    dish: `<path d="M40 46a26 22 0 0 1 42-26z" stroke="${I}" stroke-width="2" ${S}/>
      <path d="M56 34l16-10" stroke="${M}" stroke-width="1.4" ${S}/>
      <circle cx="74" cy="22" r="3" fill="${G}"/>
      <path d="M52 48l-6 12M60 46l2 14" stroke="${I}" stroke-width="1.8" ${S}/>
      <path d="M80 16l14-8" stroke="${G}" stroke-width="1.2" ${S} stroke-dasharray="2 4"/>`,
    thruster: `<path d="M50 14h20v14l8 26H42l8-26z" stroke="${I}" stroke-width="2" ${S}/>
      <path d="M54 60c2 5 4 8 6 10 2-2 4-5 6-10" stroke="${G}" stroke-width="1.8" ${S}/>
      <path d="M60 58v7" stroke="${G}" stroke-width="1.4" ${S}/>
      <path d="M50 22h20" stroke="${M}" stroke-width="1.2" ${S}/>`,
    eprop: `<rect x="42" y="20" width="36" height="26" rx="3" stroke="${I}" stroke-width="2" ${S}/>
      <circle cx="60" cy="33" r="7" stroke="${G}" stroke-width="1.8" ${S}/>
      <path d="M82 26h8M82 33h12M82 40h8" stroke="${I}" stroke-width="1.4" ${S} stroke-dasharray="1.5 3.5"/>
      <path d="M54 52l-2 8M60 52v9M66 52l2 8" stroke="${G}" stroke-width="1.3" ${S} stroke-dasharray="2 3"/>`,
    valve: `<path d="M44 26l16 10-16 10zM76 26L60 36l16 10z" stroke="${I}" stroke-width="2" ${S}/>
      <path d="M60 36V20" stroke="${G}" stroke-width="1.8" ${S}/>
      <rect x="52" y="12" width="16" height="8" rx="2" stroke="${G}" stroke-width="1.8" ${S}/>
      <path d="M30 36h14M76 36h14" stroke="${M}" stroke-width="1.6" ${S}/>`,
    tank: `<circle cx="60" cy="36" r="22" stroke="${I}" stroke-width="2" ${S}/>
      <path d="M42 28a22 22 0 0 1 10-8" stroke="${G}" stroke-width="1.6" ${S}/>
      <path d="M60 14v-6M54 8h12" stroke="${M}" stroke-width="1.6" ${S}/>
      <path d="M46 52c4-4 24-4 28 0" stroke="${M}" stroke-width="1.2" ${S} stroke-dasharray="2 3"/>`,
    battery: `<rect x="34" y="24" width="46" height="26" rx="3" stroke="${I}" stroke-width="2" ${S}/>
      <rect x="80" y="32" width="7" height="10" rx="1.5" stroke="${I}" stroke-width="2" ${S}/>
      <path d="M58 28l-8 10h7l-4 9 11-12h-7z" stroke="${G}" stroke-width="1.7" ${S}/>`,
    solar: `<rect x="30" y="20" width="60" height="34" rx="2" stroke="${I}" stroke-width="2" ${S}/>
      <path d="M50 20v34M70 20v34M30 31h60M30 43h60" stroke="${M}" stroke-width="1.1" ${S}/>
      <path d="M96 12l8-6M99 20l9-2" stroke="${G}" stroke-width="1.3" ${S}/>`,
    eps: `<rect x="38" y="20" width="44" height="32" rx="3" stroke="${I}" stroke-width="2" ${S}/>
      <path d="M60 26l-7 9h6l-4 9 10-11h-6z" stroke="${G}" stroke-width="1.7" ${S}/>
      <path d="M28 28h10M28 36h10M28 44h10M82 28h10M82 36h10M82 44h10" stroke="${M}" stroke-width="1.4" ${S}/>`,
    frame: `<path d="M42 24l14-8 22 8-14 8z" stroke="${I}" stroke-width="1.8" ${S}/>
      <path d="M42 24v24l14 8V32zM78 24v24l-14 8V32" stroke="${I}" stroke-width="1.8" ${S}/>
      <path d="M42 36l14 8 22-8M56 16v16" stroke="${M}" stroke-width="1.1" ${S} stroke-dasharray="2 3"/>
      <circle cx="78" cy="24" r="2.5" fill="${G}"/>`,
    mech: `<circle cx="48" cy="36" r="12" stroke="${I}" stroke-width="2" ${S}/>
      <circle cx="48" cy="36" r="4" fill="${G}"/>
      <path d="M48 20v-5M48 57v-5M32 36h-5M69 36h-5M37 25l-4-4M63 25l4-4M37 47l-4 4M63 47l4 4" stroke="${I}" stroke-width="1.8" ${S}/>
      <path d="M60 36h30" stroke="${G}" stroke-width="1.6" ${S} stroke-dasharray="3 4"/>
      <path d="M84 30l8 6-8 6" stroke="${G}" stroke-width="1.6" ${S}/>`,
    bus: `<rect x="48" y="24" width="24" height="24" rx="2" stroke="${I}" stroke-width="2" ${S}/>
      <rect x="18" y="30" width="24" height="12" rx="1" stroke="${G}" stroke-width="1.6" ${S}/>
      <rect x="78" y="30" width="24" height="12" rx="1" stroke="${G}" stroke-width="1.6" ${S}/>
      <path d="M26 30v12M34 30v12M86 30v12M94 30v12M42 36h6M72 36h6" stroke="${M}" stroke-width="1.1" ${S}/>
      <circle cx="60" cy="18" r="2.5" stroke="${I}" stroke-width="1.4" ${S}/>`,
    sar: `<rect x="30" y="22" width="44" height="28" rx="2" stroke="${I}" stroke-width="2" ${S}/>
      <path d="M41 22v28M52 22v28M63 22v28M30 36h44" stroke="${M}" stroke-width="1.1" ${S}/>
      <path d="M80 26a20 20 0 0 1 0 20M87 20a30 30 0 0 1 0 32" stroke="${G}" stroke-width="1.5" ${S} stroke-dasharray="4 3"/>`,
    clock: `<rect x="38" y="20" width="44" height="32" rx="3" stroke="${I}" stroke-width="2" ${S}/>
      <circle cx="60" cy="36" r="10" stroke="${G}" stroke-width="1.8" ${S}/>
      <path d="M60 30v6l4 3" stroke="${G}" stroke-width="1.6" ${S}/>
      <path d="M28 28h10M28 36h10M28 44h10M82 28h10M82 36h10M82 44h10" stroke="${M}" stroke-width="1.4" ${S}/>`,
    chamber: `<path d="M40 18h32a10 18 0 0 1 0 36H40z" stroke="${I}" stroke-width="2" ${S}/>
      <ellipse cx="40" cy="36" rx="7" ry="18" stroke="${I}" stroke-width="2" ${S}/>
      <circle cx="40" cy="36" r="3" stroke="${G}" stroke-width="1.6" ${S}/>
      <path d="M78 24v-6M78 18h8" stroke="${M}" stroke-width="1.4" ${S}/>
      <circle cx="90" cy="18" r="3.5" stroke="${G}" stroke-width="1.5" ${S}/>
      <path d="M90 16v2l1.5 1" stroke="${G}" stroke-width="1.2" ${S}/>
      <path d="M52 60v6M64 60v6" stroke="${M}" stroke-width="1.6" ${S}/>`
  };

  // 種別文字列 → アイコンキー
  const RULES = [
    ["ホイール", "wheel"], ["CMG", "gyro"], ["スタートラッカ", "optic"], ["カメラ", "optic"], ["イメージャ", "optic"],
    ["ハイパースペクトル", "optic"], ["地球センサ", "optic"], ["光通信", "optic"],
    ["太陽センサ", "sun"], ["磁気", "torquer"], ["IMU", "gyro"], ["慣性", "gyro"], ["姿勢制御モジュール", "gyro"],
    ["GNSS", "gnss"], ["原子時計", "clock"], ["メモリ", "chip"], ["コンピュータ", "chip"], ["処理", "chip"], ["計算機", "chip"],
    ["SDR", "radio"], ["トランシーバ", "radio"], ["送信機", "radio"], ["反射鏡", "dish"], ["アンテナ", "dish"],
    ["電気推進", "eprop"], ["ホールスラスタ", "eprop"], ["スラスタ", "thruster"], ["コールドガス", "thruster"],
    ["グリーンプロペラント", "thruster"], ["アポジ", "thruster"],
    ["推薬弁", "valve"], ["タンク", "tank"],
    ["電池パドル", "solar"], ["太陽電池", "solar"], ["リチウム", "battery"], ["一次電池", "battery"], ["電力制御", "eps"],
    ["構体", "frame"], ["放出", "frame"], ["クリーンブース", "frame"], ["分離", "mech"], ["展開", "mech"], ["駆動", "mech"],
    ["アダプタ", "mech"], ["振動試験", "mech"], ["熱真空", "chamber"],
    ["バス", "bus"], ["SAR", "sar"]
  ];

  function iconKey(type) {
    for (const [kw, key] of RULES) if (type.includes(kw)) return key;
    return "frame";
  }

  // カード/モーダル用サムネイルSVG
  window.COMP_ART = function (c) {
    const key = iconKey(c.type);
    return '<svg viewBox="0 0 120 72" role="img" aria-label="' + c.type + 'の模式図" preserveAspectRatio="xMidYMid meet">' +
      '<defs><radialGradient id="artbg-' + key + '" cx="50%" cy="42%" r="75%">' +
      '<stop offset="0%" stop-color="#18294A"/><stop offset="100%" stop-color="#0C1526"/></radialGradient></defs>' +
      '<rect width="120" height="72" fill="url(#artbg-' + key + ')"/>' +
      '<g opacity="0.9">' + ART[key] + '</g>' +
      '<circle cx="12" cy="12" r="1" fill="#8FB4DC" opacity="0.5"/><circle cx="106" cy="60" r="1" fill="#8FB4DC" opacity="0.4"/>' +
      '<circle cx="100" cy="10" r="0.8" fill="#D4A94E" opacity="0.55"/>' +
      '</svg>';
  };
})();
