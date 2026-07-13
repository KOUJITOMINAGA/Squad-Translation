// 日英切替モジュール — 日本語を正とし、EN辞書で置換する
// 第1弾: UI全文言・サブシステム・種別・スペック項目・実績
// 第2弾(予定): スペック値・製品解説の全訳(DESC/SPECV)
(function () {
  "use strict";
  let lang = "ja";
  try {
    const v = localStorage.getItem("satcat-lang");
    if (v === "en" || v === "ja") lang = v;
  } catch (_) { /* file:// 等でlocalStorage不可の場合はセッション内のみ */ }

  // ===== UI文言(静的テキスト+動的文言 共用)=====
  const UI = {
    // ヘッダ・ナビ
    "衛星コンポーネント・カタログ 日本語版": "Satellite Component Catalog — Japan Edition",
    "ホーム": "Home",
    "カタログ検索": "Catalog",
    "ミッションデザイナ": "Mission Designer",
    "デザイナ": "Designer",
    "計算": "Calc",
    "ベンダー": "Vendors",
    "国産": "Made in Japan",
    // ヒーロー
    "衛星コンポーネントを、": "Satellite components —",
    "衛星コンポーネントを、日本語で": "Satellite components —",
    "日本語で": "",
    "探し、比べ、選ぶ。": "find, compare, select.",
    "SatCatalog型の海外マーケットプレイスを参考に、日本語での検索性と「比較検討」の体験を強化したカタログサイトです。": "A component catalog inspired by SatCatalog-style marketplaces, with enhanced search and side-by-side comparison.",
    "検索": "Search",
    "カタログを見る": "Browse Catalog",
    "国産品のみ表示": "Japanese Products Only",
    "収録コンポーネント": "Components Listed",
    "サブシステム分類": "Subsystem Categories",
    "国産(日本)エントリ": "Made-in-Japan Entries",
    "フライト実績 TRL 9": "Flight Proven (TRL 9)",
    "データ種別": "Data Type",
    "参考値": "Reference values",
    "サブシステムから探す": "Browse by Subsystem",
    "本サイトの改良ポイント": "What Makes This Catalog Different",
    "完全日本語のスペック表記": "Fully Japanese Spec Sheets",
    "海外カタログでは英語のみのコンポーネント情報を、日本語の解説付きで整理。専門用語も国内の慣用表記(推薬弁、構体、C&DH等)に統一しています。": "Component information that is English-only in overseas catalogs, organized with Japanese commentary and standardized domestic terminology.",
    "正規化ゲージによる一覧比較": "Normalized Gauges at a Glance",
    "質量・消費電力・TRLをカード上のゲージで可視化。数値表を読み込む前に、候補間のスケール感を直感的に把握できます。": "Mass, power and TRL are visualized as gauges on each card, giving an instant sense of scale before reading the numbers.",
    "最大3件の並列比較": "Compare Up to 3 Side by Side",
    "本家にない比較トレイ機能。気になる製品を追加していくと、主要スペックを1つの表で横並び比較でき、最良値をハイライトします。": "A comparison tray not found in the original. Add products of interest and compare key specs in one table with best values highlighted.",
    "国産コンポーネントの明示": "Japanese Components Highlighted",
    "日本メーカーの製品にはゴールドの国産タグを付与。国内調達・輸出管理の観点からの絞り込みをワンクリックで行えます。": "Products from Japanese makers carry a gold tag, enabling one-click filtering for domestic procurement and export-control needs.",
    "ソートと複合フィルタ": "Sorting & Compound Filters",
    "サブシステム×地域×キーワードの複合絞り込みに加え、質量・TRL・価格帯でのソートに対応。URLパラメータで検索状態を共有できます。": "Combine subsystem, region and keyword filters, sort by mass, TRL or price class, and share search states via URL parameters.",
    "ログイン不要・ローカル完結": "No Login, Fully Local",
    "会員登録やサーバは不要。フォルダを開くだけで全機能が動作し、社内ネットワークやオフライン環境でも利用できます。": "No accounts or servers required. Everything works from a local folder, including on intranets and offline environments.",
    "SAT-CAT/JP — 衛星コンポーネント・カタログ 日本語版(社内リファレンス版)": "SAT-CAT/JP — Satellite Component Catalog, Japan Edition (Internal Reference)",
    "SAT-CAT/JP — 衛星コンポーネント・カタログ 日本語版(単一ファイル版・社内リファレンス版)": "SAT-CAT/JP — Satellite Component Catalog, Japan Edition (Single-file, Internal Reference)",
    "掲載スペックは公開情報に基づく参考値です。正式値は各メーカーの最新データシートをご確認ください。": "All listed specs are reference values based on public information. Confirm official values in each maker's latest datasheet.",
    "データはすべて参考値です。": "All data are reference values.",
    // カタログ: フィルタ
    "キーワード検索": "Keyword Search",
    "サブシステム": "Subsystem",
    "種別": "Component Type",
    "パラメトリック": "Parametric",
    "質量上限": "Max Mass",
    "g 以下": "g or less",
    "消費電力上限": "Max Power",
    "W 以下": "W or less",
    "地域": "Region",
    "成熟度": "Maturity",
    "フライト実績あり(TRL 9)のみ": "Flight proven (TRL 9) only",
    "フィルタをリセット": "Reset Filters",
    "件 表示中": "results",
    "標準の並び順": "Default order",
    "質量が小さい順": "Mass: low to high",
    "質量が大きい順": "Mass: high to low",
    "消費電力が小さい順": "Power: low to high",
    "TRLが高い順": "TRL: high to low",
    "名称順": "By name",
    "条件に一致するコンポーネントがありません。": "No components match the current filters.",
    "フィルタを緩めるか、キーワードを変更してください。": "Try relaxing filters or changing keywords.",
    "※ 掲載スペックは公開情報に基づく代表値・参考値です。設計検討の一次スクリーニング用であり、正式な値・最新の仕様は必ず各メーカーのデータシートでご確認ください。": "* Listed specs are representative reference values based on public information, intended for first-pass screening. Always confirm official, up-to-date values in each maker's datasheet.",
    // カタログ: カード・トレイ
    "質量": "Mass",
    "電力": "Power",
    "詳細": "Details",
    "比較に追加": "Add to Compare",
    "比較に追加済み ✓": "Added ✓",
    "比較から外す": "Remove",
    "比較トレイ(最大3件)": "Compare Tray (up to 3)",
    "すべて外す": "Clear All",
    "比較する": "Compare",
    "比較は最大3件までです。トレイから1件外してください。": "You can compare up to 3 items. Remove one from the tray first.",
    "2件以上を追加すると比較できます。": "Add at least 2 items to compare.",
    // 詳細モーダル
    "メーカー": "Maker",
    "消費電力": "Power",
    "価格帯(目安)": "Price Class (approx.)",
    "実績": "Heritage",
    "主要スペック": "Key Specs",
    "名称": "Name",
    "概要": "Description",
    "日本(国産)": "Japan (Domestic)",
    "見積・データシート請求(RFQ)": "Request Quote / Datasheet (RFQ)",
    "公式ページ・製品写真 ↗": "Official Page & Photos ↗",
    "RFQ文面を閉じる": "Close RFQ Draft",
    "データシートを検索 ↗": "Search Datasheet ↗",
    "RFQ(見積依頼)文面": "RFQ (Request for Quotation) Draft",
    "下書きを生成しました。◯◯の箇所を編集し、メーカー窓口宛にお送りください(宛先はメーカー公式サイトでご確認ください)。": "A draft has been generated. Edit the ◯◯ placeholders and send it to the maker's contact (find the address on the maker's official site).",
    "文面をコピー": "Copy Draft",
    "コピーしました ✓": "Copied ✓",
    "メールアプリで開く": "Open in Mail App",
    "※ 参考値。正式な仕様はメーカーの最新データシートを参照してください。": "* Reference values. Refer to the maker's latest datasheet for official specifications.",
    // 比較モーダル
    "コンポーネント比較": "Component Comparison",
    "CSVをエクスポート": "Export CSV",
    "エクスポートしました ✓": "Exported ✓",
    "※ シアンのハイライトは比較対象内での最良値(最小質量・最小消費電力・最高TRL)を示します。数値はすべて参考値です。": "* Cyan highlights indicate the best value among compared items (lowest mass, lowest power, highest TRL). All figures are reference values.",
    "質量(参考)": "Mass (ref.)",
    "消費電力(参考)": "Power (ref.)",
    // CSVヘッダ
    "質量[g](参考)": "Mass [g] (ref.)",
    "消費電力[W](参考)": "Power [W] (ref.)",
    "TRL(参考)": "TRL (ref.)",
    // デザイナ
    "サブシステムごとにカタログから部品を選ぶと、質量・消費電力・成熟度(TRL)のバジェットをその場で自動集計します。\n    構想検討(Pre-Phase A)レベルの当たり付けにご利用ください。数値はすべて参考値です。": "Select components from the catalog for each subsystem and mass, power and TRL budgets are totaled instantly. Intended for pre-Phase-A rough sizing. All figures are reference values.",
    "サブシステムごとに部品を選ぶと、質量・消費電力・TRLのバジェットを自動集計します(参考値)。": "Select a component per subsystem and mass, power and TRL budgets are totaled automatically (reference values).",
    "合計質量": "Total Mass",
    "合計消費電力": "Total Power",
    "選択点数": "Items Selected",
    "クラス目安": "Class Estimate",
    "構成メモをコピー": "Copy Configuration Memo",
    "構成URLをコピー": "Copy Configuration URL",
    "URLをコピーしました ✓": "URL Copied ✓",
    "部品が未選択です": "No components selected",
    "すべてクリア": "Clear All",
    "カタログで探す →": "Browse Catalog →",
    "※ 質量クラスの目安はコンポーネント合計のみで、構体マージン・ハーネス・推進薬等は含みません。": "* The class estimate covers component totals only, excluding structure margin, harness, propellant, etc.",
    "— 選択しない —": "— None —",
    "数量": "Qty",
    "1U CubeSat 級(〜2 kg)": "1U CubeSat class (up to 2 kg)",
    "3U CubeSat 級(〜8 kg)": "3U CubeSat class (up to 8 kg)",
    "6U CubeSat 級(〜16 kg)": "6U CubeSat class (up to 16 kg)",
    "超小型衛星級(〜60 kg)": "Microsatellite class (up to 60 kg)",
    "小型衛星級(〜200 kg)": "Small satellite class (up to 200 kg)",
    "中型衛星級以上": "Medium class or larger",
    "SAT-CAT/JP ミッションデザイナ 構成メモ\n": "SAT-CAT/JP Mission Designer — Configuration Memo\n",
    "合計質量: ": "Total mass: ",
    " / 合計消費電力: ": " / Total power: ",
    "クラス目安: ": "Class estimate: ",
    "(部品未選択)": "(no components selected)",
    "(最小)": " (min)",
    " +不明": " +unknown ",
    // ベンダー
    "ベンダーディレクトリ": "Vendor Directory",
    "カタログ収録メーカーの一覧です。国産メーカーを先頭に表示しています。各カードからそのメーカーの製品検索に移動できます。": "All makers listed in the catalog, with Japanese makers shown first. Each card links to that maker's product search.",
    "国産メーカーを先頭に表示。「この社の製品を見る」でカタログ検索に反映されます。": "Japanese makers are listed first. \"View this maker's products\" applies the maker to the catalog search.",
    "この社の製品を見る →": "View this maker's products →",
    // 単一ファイル版ヒーロー
    "サブシステム・種別・地域・パラメトリック条件で絞り込み、最大3件を並列比較。ミッションデザイナで質量・電力バジェットの当たり付けまで。単一HTMLで動作し、通信・ログイン不要です。": "Filter by subsystem, type, region and parametric limits, compare up to 3 items side by side, and rough-size mass and power budgets with the Mission Designer — all in a single HTML file, no network or login required.",
    "すべて表示": "Show All",
    "国産のみ": "Japan Only",
    // 計算ツール
    "計算ツール": "Calculators",
    "構想検討の当たり付けに使える簡易計算ツールです。入力すると即座に結果が表示されます。いずれも理想化した式に基づく概算であり、詳細設計には各分野の正式な解析をご利用ください。": "Quick calculators for rough mission sizing. Results update as you type. All are idealized estimates — use formal analyses for detailed design.",
    "円軌道計算": "Circular Orbit",
    "円軌道の高度から、軌道周期・軌道速度・1日あたりの周回数を求めます。": "Computes orbital period, velocity and revolutions per day from a circular orbit altitude.",
    "軌道高度": "Orbit Altitude",
    "軌道周期": "Orbital Period",
    "軌道速度": "Orbital Velocity",
    "1日あたり周回数": "Revolutions per Day",
    "分": "min",
    "周": "revs",
    "時間": "hours",
    "ホーマン遷移ΔV": "Hohmann Transfer ΔV",
    "円軌道間のホーマン遷移に必要なΔVを求めます(同一平面・円軌道間)。": "Computes the ΔV for a Hohmann transfer between coplanar circular orbits.",
    "初期軌道高度": "Initial Altitude",
    "目標軌道高度": "Target Altitude",
    "ΔV1(遷移軌道投入)": "ΔV1 (Transfer Injection)",
    "ΔV2(円軌道化)": "ΔV2 (Circularization)",
    "合計ΔV": "Total ΔV",
    "遷移時間": "Transfer Time",
    "推進薬量(ツィオルコフスキー)": "Propellant Mass (Tsiolkovsky)",
    "必要ΔV・比推力・乾燥質量から、必要な推進薬質量を求めます。": "Computes required propellant mass from ΔV, specific impulse and dry mass.",
    "必要ΔV": "Required ΔV",
    "比推力": "Specific Impulse",
    "乾燥質量": "Dry Mass",
    "質量比 m0/mf": "Mass Ratio m0/mf",
    "必要推進薬質量": "Required Propellant Mass",
    "初期質量(ウェット)": "Initial (Wet) Mass",
    "推進薬質量比": "Propellant Mass Fraction",
    "自由空間伝搬損失(FSPL)": "Free-Space Path Loss (FSPL)",
    "距離と周波数から自由空間伝搬損失を求めます。EIRPと受信アンテナ利得を入れると受信電力の目安も計算します。": "Computes free-space path loss from distance and frequency. Enter EIRP and receive gain for an estimated received power.",
    "距離(スラントレンジ)": "Distance (Slant Range)",
    "周波数": "Frequency",
    "EIRP(任意)": "EIRP (optional)",
    "受信アンテナ利得(任意)": "Receive Antenna Gain (optional)",
    "自由空間伝搬損失": "Free-Space Path Loss",
    "受信電力の目安": "Estimated Received Power",
    "※ 大気損失・ポインティング損失等は含みません。": "* Excludes atmospheric, pointing and other losses.",
    // 属性(placeholder等)
    "製品名・メーカー・種別・キーワードで検索(例: リアクションホイール)": "Search by product, maker, type or keyword (e.g. reaction wheel)",
    "製品名・メーカー・種別で検索(例: スタートラッカ)": "Search by product, maker or type (e.g. star tracker)",
    "製品名・メーカー・種別…": "Product, maker, type…",
    "検索フィルタ": "Search filters",
    "表示中の検索結果をCSV形式でダウンロード": "Download current results as CSV",
    "並べ替え": "Sort",
    "閉じる": "Close",
    // インデックス・ヒーロー(旧文言)
    "サブシステム・地域・キーワードで絞り込み、質量・消費電力・TRLを正規化ゲージで一覧し、最大3件を並列比較できます。\n      ログイン不要、ローカル環境だけで完結します。": "Filter by subsystem, region and keyword, scan mass, power and TRL on normalized gauges, and compare up to 3 items side by side. No login — everything runs locally."
  };

  // ===== サブシステム =====
  const SUBS = {
    adcs:    ["姿勢制御系 (ADCS)", "Attitude Determination & Control", "Sun sensors, star trackers, reaction wheels, etc."],
    cdh:     ["C&DH系", "Command & Data Handling", "On-board computers and data processing units"],
    comm:    ["通信系", "Communications", "Antennas, transceivers, optical terminals"],
    prop:    ["推進系", "Propulsion", "Thrusters, tanks, valves, electric propulsion"],
    power:   ["電源系", "Electrical Power", "Solar cells, batteries, power control units"],
    mech:    ["構造・機構系", "Structures & Mechanisms", "Structures, separation and deployment mechanisms"],
    payload: ["ミッション機器", "Payloads", "Cameras and observation sensors"],
    bus:     ["バス・プラットフォーム", "Bus & Platforms", "Commercial full-bus solutions"],
    gse:     ["地上支援装置", "Ground Support Equipment", "Vibration / thermal-vacuum test systems, clean booths"]
  };

  // ===== 地域・価格帯 =====
  const REGION = { "日本": "Japan", "北米": "North America", "欧州ほか": "Europe & Others" };
  const PRICE = { "低": "Low", "中": "Mid", "高": "High" };

  // ===== 種別(50)=====
  const TYPES = {
    "リアクションホイール": "Reaction Wheel", "スタートラッカ": "Star Tracker", "太陽センサ": "Sun Sensor",
    "磁気トルカ": "Magnetorquer", "磁気センサ": "Magnetometer", "地球センサ": "Earth Sensor",
    "IMU/慣性基準装置": "IMU / Inertial Reference Unit", "CMG": "Control Moment Gyro (CMG)",
    "GNSS受信機": "GNSS Receiver", "姿勢制御モジュール": "Integrated ADCS Module",
    "オンボードコンピュータ": "On-Board Computer", "データ処理装置": "Data Processing Unit",
    "エッジ処理計算機": "Edge Computing Unit", "メモリ": "Memory", "原子時計": "Atomic Clock",
    "S帯トランシーバ": "S-band Transceiver", "X帯送信機": "X-band Transmitter",
    "UHFトランシーバ": "UHF Transceiver", "SDR": "Software-Defined Radio",
    "アンテナ": "Antenna", "反射鏡アンテナ": "Reflector Antenna", "光通信端末": "Optical Communication Terminal",
    "1Nスラスタ": "1 N Thruster", "5Nスラスタ": "5 N Thruster", "20Nスラスタ": "20 N Thruster",
    "アポジエンジン": "Apogee Engine", "コールドガス推進": "Cold Gas Propulsion",
    "グリーンプロペラント推進": "Green Propellant Propulsion", "電気推進": "Electric Propulsion",
    "ホールスラスタ": "Hall-Effect Thruster", "推薬弁": "Propellant Valve", "推進薬タンク": "Propellant Tank",
    "太陽電池": "Solar Cell", "太陽電池パドル": "Solar Array", "リチウムイオン電池": "Li-ion Battery",
    "一次電池": "Primary Battery", "電力制御装置": "Power Control Unit (EPS)",
    "CubeSat構体": "CubeSat Structure", "CubeSat放出機構": "CubeSat Deployer",
    "分離機構": "Separation System", "打上げアダプタ": "Launch Adapter",
    "展開・駆動機構": "Deployment & Drive Mechanism",
    "小型衛星バス": "Small Satellite Bus", "静止衛星バス": "GEO Satellite Bus",
    "カメラ/イメージャ": "Camera / Imager", "ハイパースペクトルセンサ": "Hyperspectral Sensor",
    "SARペイロード": "SAR Payload",
    "振動試験装置": "Vibration Test System", "熱真空試験装置": "Thermal Vacuum Chamber", "クリーンブース": "Clean Booth"
  };

  // ===== スペック項目(91)=====
  const SPECL = {
    "角運動量容量": "Momentum Capacity", "最大トルク": "Max Torque", "バス電圧": "Bus Voltage", "寸法": "Dimensions",
    "姿勢決定精度": "Attitude Accuracy", "更新レート": "Update Rate", "視野": "Field of View", "構成": "Configuration",
    "精度": "Accuracy", "出力": "Output", "バイアス安定性": "Bias Stability", "出力レート": "Output Rate",
    "インタフェース": "Interface", "インターフェース": "Interface", "I/F": "I/F",
    "磁気モーメント": "Magnetic Moment", "残留磁気": "Residual Magnetism", "動作電圧": "Operating Voltage",
    "対応信号": "Signals", "位置精度": "Position Accuracy", "指向精度": "Pointing Accuracy", "体積": "Volume",
    "プロセッサ": "Processor", "メモリ": "Memory", "消費電力": "Power", "用途": "Application",
    "放射線対策": "Radiation Tolerance", "適用": "Applicability", "特長": "Features", "周波数": "Frequency",
    "展開方式": "Deployment", "伝送速度": "Data Rate", "変調": "Modulation", "波長": "Wavelength",
    "実証": "Demonstration", "応用": "Applications", "形式": "Type", "帯域": "Band",
    "推力": "Thrust", "比推力": "Specific Impulse", "推進薬": "Propellant", "推進剤": "Propellant",
    "製品群": "Product Range", "実績": "Heritage", "拠点": "Locations", "方式": "Method", "材質": "Material",
    "容量": "Capacity", "形態": "Form Factor", "採用例": "Adoptions", "変換効率": "Efficiency", "接合": "Junctions",
    "セル寸法": "Cell Size", "入力": "Input", "バッテリ": "Battery", "発生電力": "Power Generation",
    "規格": "Standard", "質量": "Mass", "径": "Diameter", "対応": "Compatibility", "GSD": "GSD",
    "ストレージ": "Storage", "分解能": "Resolution", "光学系": "Optics", "クラス": "Class",
    "納期": "Lead Time", "納入": "Delivery", "計測レンジ": "Measurement Range", "軸数": "Axes",
    "数値": "Values", "出力トルク": "Output Torque", "安定度": "Stability", "フォームファクタ": "Form Factor",
    "回線": "Link", "リンク距離": "Link Distance", "取付": "Mounting", "公称電圧": "Nominal Voltage",
    "構造": "Structure", "セル": "Cells", "バンド": "Bands", "バンド数": "Band Count", "種類": "Types",
    "受信": "Receive", "送信": "Transmit", "形状": "Shape", "機能": "Functions", "対応径": "Diameters",
    "試験": "Tests", "対象": "Target", "設計寿命": "Design Life", "消費電力(燃焼時)": "Power (firing)", "到達圧力": "Ultimate Pressure", "温度制御": "Temperature Control", "清浄度": "Cleanliness"
  };

  // ===== 実績(80)=====
  const HERITAGE = {
    "多数の小型衛星で飛行実績": "Flight heritage on numerous small satellites",
    "BCTバス搭載品として飛行実績多数": "Extensive flight heritage on BCT buses",
    "CubeSat多数で採用": "Adopted on many CubeSats",
    "多数ミッションで飛行実績": "Flight heritage on numerous missions",
    "コンステレーション向け量産実績": "Volume production for constellations",
    "欧州の科学衛星・商用衛星で長い実績": "Long heritage on European science and commercial satellites",
    "宇宙転用実績多数のタクティカルグレードIMU": "Tactical-grade IMU with extensive space adaptation heritage",
    "CubeSat向け定番品": "A CubeSat staple",
    "LEOでのCOTS転用実績多数": "Extensive COTS adaptation heritage in LEO",
    "NASA・商用ミッションで多数実績": "Extensive heritage on NASA and commercial missions",
    "CubeSatバス標準品として多数実績": "Standard equipment on many CubeSat buses",
    "GomSpaceバスで多数飛行": "Flown extensively on GomSpace buses",
    "軌道上AI処理の実証実績": "Demonstrated on-orbit AI processing",
    "JAXAミッションで長年の実績": "Long heritage on JAXA missions",
    "数百機規模の採用実績": "Adopted on hundreds of spacecraft",
    "欧州小型衛星で多数採用": "Widely adopted on European small satellites",
    "同社バスで飛行実績": "Flight heritage on the maker's own buses",
    "ISS「きぼう」での軌道上実証(SOLISS)": "Demonstrated on orbit from the ISS Kibo module (SOLISS)",
    "技術試験衛星・通信衛星で実績": "Heritage on engineering test and communications satellites",
    "国内外の衛星・探査機で豊富な実績": "Rich heritage on satellites and probes in Japan and abroad",
    "「はやぶさ2」等の探査機で実績": "Heritage on probes including Hayabusa2",
    "米国衛星・探査機の標準サプライヤ": "Standard supplier for US satellites and probes",
    "世界の商用・政府系衛星で標準採用": "Standard adoption on commercial and government satellites worldwide",
    "200基以上の軌道投入実績": "More than 200 spacecraft delivered to orbit",
    "月探査CubeSat等に採用": "Adopted on lunar CubeSats and others",
    "国内衛星バスで標準採用": "Standard on Japanese satellite buses",
    "CubeSatミッションで飛行実績": "Flight heritage on CubeSat missions",
    "ISS・国内外衛星で豊富な軌道上実績": "Rich on-orbit heritage on the ISS and satellites worldwide",
    "国内衛星・実証ミッションで採用": "Adopted on Japanese satellites and demonstration missions",
    "世界の衛星で標準的採用": "Standard adoption on satellites worldwide",
    "CubeSatのデファクト標準EPS": "De facto standard EPS for CubeSats",
    "国内衛星バスで標準": "Standard on Japanese satellite buses",
    "CubeSat標準構体として多数実績": "Extensive heritage as a standard CubeSat structure",
    "数百回規模の分離実績": "Hundreds of successful separations",
    "ライドシェアで多数の放出実績": "Numerous deployments on rideshare missions",
    "探査機・衛星駆動部で世界的実績": "Global heritage in probe and satellite drive mechanisms",
    "CE-SAT系列で軌道上実証": "Demonstrated on orbit on the CE-SAT series",
    "QPS-SARコンステレーションで運用中": "In operation on the QPS-SAR constellation",
    "GRUSコンステレーション運用の知見を反映": "Incorporates operational know-how from the GRUS constellation",
    "国内外の静止衛星で採用実績": "Adopted on GEO satellites in Japan and abroad",
    "米政府系・商用で多数採用": "Widely adopted by US government and commercial programs",
    "CubeSat・小型衛星で多数の飛行実績": "Extensive flight heritage on CubeSats and small satellites",
    "多数の小型衛星ミッションで採用": "Adopted on numerous small satellite missions",
    "CubeSat向けADCS製品群として飛行実績": "Flight heritage as part of a CubeSat ADCS product family",
    "多数のCubeSatで軌道上実績": "On-orbit heritage on many CubeSats",
    "国内の科学衛星・実用衛星で採用実績": "Adopted on Japanese science and operational satellites",
    "高機動観測衛星で飛行実績": "Flight heritage on agile observation satellites",
    "宇宙ミッションでの搭載実績あり": "Has flown on space missions",
    "小型衛星ミッションで飛行実績": "Flight heritage on small satellite missions",
    "国内の超小型衛星・観測機器で豊富な実績": "Rich heritage in Japanese microsatellites and instruments",
    "ナノ衛星ミッションで採用実績": "Adopted on nanosatellite missions",
    "CubeSatでの軌道上実証実績": "Demonstrated on orbit on a CubeSat",
    "コンステレーション向けに量産中": "In volume production for constellations",
    "小型衛星コンステレーションで採用実績": "Adopted on small satellite constellations",
    "国内超小型衛星ミッションで採用実績": "Adopted on Japanese microsatellite missions",
    "多数の商用・政府ミッションで飛行実績": "Flight heritage on numerous commercial and government missions",
    "惑星探査機を含む長期ミッションで実績": "Heritage on long-duration missions including planetary probes",
    "軌道上実証を完了(超小型衛星)": "On-orbit demonstration completed (microsatellite)",
    "欧州の静止衛星・探査機で多数の実績": "Extensive heritage on European GEO satellites and probes",
    "多数の衛星バッテリで標準採用": "Standard cell in many satellite batteries",
    "国内外の大型衛星・ISSで採用実績": "Adopted on large satellites and the ISS, in Japan and abroad",
    "米国系衛星で豊富な飛行実績": "Rich flight heritage on US satellites",
    "多数のCubeSatで採用": "Adopted on many CubeSats",
    "H-IIA/H3ロケットで多数の分離実績": "Numerous successful separations on H-IIA/H3 launch vehicles",
    "多数のCubeSatミッションで採用": "Adopted on many CubeSat missions",
    "CubeSat地球観測ミッションで採用実績": "Adopted on CubeSat Earth-observation missions",
    "軌道上実証段階": "In on-orbit demonstration phase",
    "複数の6U衛星を開発・軌道投入": "Multiple 6U satellites developed and delivered to orbit",
    "欧米の多数の衛星・探査機で採用": "Adopted on numerous US and European satellites and probes",
    "多数のCubeSatで飛行実績": "Flight heritage on many CubeSats",
    "PRISMA・商用コンステレーションで飛行実績": "Flight heritage on PRISMA and commercial constellations",
    "国内宇宙機の軌道変換用として飛行実績": "Flight heritage for orbit transfer on Japanese spacecraft",
    "2020年に軌道上実証、商用搭載が進行": "Demonstrated on orbit in 2020; commercial adoption underway",
    "打上げ機・宇宙機の一次電源として広く使用": "Widely used as primary power for launchers and spacecraft",
    "世界の主要ロケットで多数の分離実績": "Numerous separations on major launch vehicles worldwide",
    "商用・政府衛星で長年の飛行実績": "Decades of flight heritage on commercial and government satellites",
    "多数の商用ミッションで飛行実績": "Flight heritage on numerous commercial missions",
    "国内の宇宙機器試験設備で広く採用": "Widely used in Japanese space-hardware test facilities",
    "国内の研究機関・大学・企業試験設備で採用": "Used in Japanese research institutes, universities and corporate test facilities",
    "国内のクリーン環境機器として豊富な実績": "Rich track record in Japanese clean-environment equipment",
    "2001年以来、多数の衛星で飛行実績": "Flight heritage on numerous satellites since 2001",
    "コンステレーション向けに量産中": "In volume production for constellations",
    "近地球・深宇宙ミッション向けに展開中": "Being deployed for near-Earth and deep-space missions",
    "SpaceXライドシェア等で多数の飛行実績": "Extensive flight heritage on SpaceX rideshare and other missions",
    "世界初のヨウ素電気推進として軌道上実証(2020年)": "Demonstrated on orbit as the world's first iodine electric propulsion (2020)",
    "世界初のヨウ素コールドガス推進を軌道上実証(2019年)": "Demonstrated the world's first iodine cold-gas propulsion on orbit (2019)"
  };

  // ===== 製品名内の和語(暫定・第2弾でid別辞書に置換)=====
  const NAMEW = {
    "宇宙用高密度メモリモジュール": "Space-Grade High-Density Memory Module",
    "宇宙用光ファイバジャイロ(FOG)": "Space-Grade Fiber-Optic Gyro (FOG)",
    "宇宙用磁力計": "Space Magnetometer",
    "宇宙機器用振動試験システム": "Vibration Test System for Space Hardware",
    "小型衛星用熱真空チャンバ": "Thermal Vacuum Chamber for Small Satellites",
    "衛星組立用クリーンブース": "Clean Booth for Satellite Assembly",
    "超小型衛星用X帯送信機": "X-band Transmitter for Microsatellites",
    "超小型衛星用OBC": "OBC for Microsatellites",
    "衛星分離部(PAF)": "Payload Attach Fitting (PAF)",
    "500N級アポジエンジン": "500 N-class Apogee Engine",
    "水レジストジェットスラスタ": "Water Resistojet Thruster",
    "表面張力式推進薬タンク": "Surface-Tension Propellant Tank",
    "6U標準衛星バス": "Standard 6U Satellite Bus",
    "6Uナノ衛星バス": "6U Nanosatellite Bus",
    "CubeSat用展開太陽電池パネル": "Deployable Solar Panels for CubeSats",
    "大容量リチウムイオンセル": "Large-Capacity Li-ion Cell",
    "リチウムイオンセル": "Li-ion Cell",
    "リチウム一次電池セル": "Primary Lithium Cell",
    "太陽電池セル": "Solar Cell",
    "チップスケール原子時計(CSAC)": "Chip-Scale Atomic Clock (CSAC)",
    "ソフトウェア無線機(SDR)": "Software-Defined Radio (SDR)",
    "小型レーザ通信端末": "Compact Laser Communication Terminal",
    "衛星間光通信端末": "Inter-Satellite Optical Terminal",
    "S帯TT&Cアンテナ": "S-band TT&C Antenna",
    "S帯TT&Cパッチアンテナ": "S-band TT&C Patch Antenna",
    "VHF/UHFトランシーバ": "VHF/UHF Transceiver",
    "モノプロペラントスラスタ": "Monopropellant Thruster",
    "1N級スラスタ": "1 N-class Thruster",
    "グリーンプロペラントスラスタ": "Green Propellant Thruster",
    "ホールスラスタ(nano/micro)": "Hall Thruster (nano/micro)",
    "ペイロードアダプタシステム": "Payload Adapter System",
    "太陽電池パドル駆動機構": "Solar Array Drive Assembly",
    "マルチスペクトルイメージャ": "Multispectral Imager",
    "ハイパースペクトルイメージャ": "Hyperspectral Imager",
    "CubeSat用GNSS受信機": "GNSS Receiver for CubeSats",
    "デジタル太陽センサ": "Digital Sun Sensor",
    "コントロールモーメントジャイロ": "Control Moment Gyro",
    "一体型グリーン推進モジュール": "Integrated Green Propulsion Module",
    "グリーン二液スラスタ": "Green Bipropellant Thruster",
    "ヨウ素イオンスラスタ": "Iodine Ion Thruster",
    "ヨウ素コールドガススラスタ": "Iodine Cold-Gas Thruster",
    "RWシリーズ": "RW Series",
    "受信機": "Receiver"
  };

  // ===== 第2弾で拡充予定 =====
  const SPECV = {
    "数 arcsec級": "A few arcsec class", "最大10 Hz": "Up to 10 Hz", "光学ヘッド+処理部": "Optical head + processing unit",
    "0.3°未満": "Below 0.3°", "アナログ電流": "Analog current", "0.5°/h (ジャイロ)": "0.5°/h (gyro)",
    "最大2000 Hz": "Up to 2000 Hz", "単独測位 数m級": "Standalone positioning, few-meter class",
    "±0.003°(2軸)": "±0.003° (2 axes)", "約0.5U": "Approx. 0.5U", "オンボード画像解析": "On-board image analysis",
    "監視・回復機構内蔵": "Built-in watchdog and recovery", "耐放射線 HR5000系": "Rad-tolerant HR5000 series",
    "中大型衛星・科学衛星": "Medium/large and science satellites", "高信頼・冗長構成": "High-reliability redundant configuration",
    "最大4エレメント": "Up to 4 elements", "溶断式": "Burn-wire release", "X帯 8.0–8.4 GHz": "X-band 8.0–8.4 GHz",
    "最大約100 Mbps": "Up to approx. 100 Mbps", "QPSK/8PSK等": "QPSK/8PSK etc.", "S帯 2.0–2.3 GHz": "S-band 2.0–2.3 GHz",
    "最大約20 Mbps(DL)": "Up to approx. 20 Mbps (DL)", "1.5 µm帯": "1.5 µm band",
    "GEO-地上/ISS-地上リンク": "GEO-ground / ISS-ground links", "衛星間・対地上光通信": "Inter-satellite and space-to-ground optical links",
    "静止通信衛星等": "GEO communications satellites etc.", "展開式リフレクタ": "Deployable reflector",
    "S/Ku/Ka帯ほか": "S/Ku/Ka bands and others", "約1 N": "Approx. 1 N", "約215 s級": "Approx. 215 s class",
    "ヒドラジン(N2H4)": "Hydrazine (N2H4)", "約20 N": "Approx. 20 N", "ヒドラジン": "Hydrazine",
    "軌道制御・RCS": "Orbit control / RCS", "ソレノイド弁/ラッチ弁/レギュレータ": "Solenoid / latch valves, regulators",
    "化学・電気推進全般": "Chemical and electric propulsion in general", "惑星探査機含む": "Including planetary probes",
    "推薬弁/レギュレータ/スラスタ": "Propellant valves / regulators / thrusters", "1N級〜アポジエンジン": "1 N class to apogee engines",
    "米国・英国ほか": "USA, UK and others", "0.35 mN(公称)": "0.35 mN (nominal)", "インジウム(固体貯蔵)": "Indium (solid storage)",
    "最大1.1 mN": "Up to 1.1 mN", "約2100 s": "Approx. 2100 s", "ヨウ素": "Iodine",
    "ダイアフラム/表面張力式": "Diaphragm / surface-tension type", "チタン合金": "Titanium alloy",
    "ミッションに応じ設計": "Designed per mission", "コールドガス/温ガス": "Cold gas / warm gas",
    "25 mN級×4": "25 mN class ×4", "1U一体型": "Integrated 1U unit", "10–190 Ah級ラインアップ": "10–190 Ah class lineup",
    "ISS、静止衛星、探査機": "ISS, GEO satellites, probes", "長期軌道上実績": "Long on-orbit heritage",
    "30%超(AM0)": "Over 30% (AM0)", "リジッド/フレキシブル": "Rigid / flexible", "3接合化合物": "Triple-junction compound",
    "約30% (BOL)": "Approx. 30% (BOL)", "40×80 mm級": "40×80 mm class",
    "太陽電池 3系統(MPPT)": "3 solar array channels (MPPT)", "3.3 V/5 V/バッテリ直結": "3.3 V / 5 V / battery direct",
    "Li-ion 2直列内蔵可": "Optional built-in 2S Li-ion", "数百W〜数十kW": "Hundreds of W to tens of kW",
    "ヒンジ展開/巻取式ほか": "Hinged, roll-out and other deployment", "セル+基板+展開機構": "Cells + substrate + deployment mechanism",
    "アルミ合金(アルマイト)": "Aluminum alloy (anodized)", "約290 g": "Approx. 290 g",
    "モータ駆動(非火工品)": "Motor-driven (non-pyrotechnic)", "8〜38インチ級": "8–38 inch class",
    "低ショック・再試験可能": "Low-shock, re-testable", "最大16U": "Up to 16U", "バネ射出": "Spring ejection",
    "数百機規模": "Hundreds of spacecraft", "SADA/APM/ロボットアーム": "SADA / APM / robotic arms",
    "高減速比・ゼロバックラッシ": "High reduction ratio, zero backlash", "火星ローバ等にも採用": "Also used on Mars rovers",
    "約39 m @500 km(RGB)": "Approx. 39 m @500 km (RGB)", "内蔵SSD": "Built-in SSD", "約1U": "Approx. 1U",
    "地上分解能 約0.9 m級(CE-SAT-I)": "GSD approx. 0.9 m class (CE-SAT-I)", "反射望遠鏡": "Reflecting telescope",
    "民生技術の宇宙転用": "Space adaptation of consumer technology", "X帯": "X-band",
    "サブメートル級(スポットライト)": "Sub-meter class (spotlight)", "軽量展開アンテナ": "Lightweight deployable antenna",
    "100 kg級": "100 kg class", "短納期・量産指向": "Short lead time, volume production",
    "GRUS運用ノウハウ": "GRUS operational know-how", "静止大型(〜15 kW級)": "Large GEO (up to 15 kW class)",
    "ひまわり、QZSS等": "Himawari, QZSS, etc.", "高信頼の国産標準バス": "High-reliability Japanese standard bus",
    "マイクロサット〜ESPA級": "Microsat to ESPA class", "高精度(自社ADCS)": "High accuracy (in-house ADCS)",
    "バス+運用支援": "Bus + operations support", "0.5°級(参考)": "0.5° class (ref.)", "デジタル出力": "Digital output",
    "±60,000 nT級(参考)": "±60,000 nT class (ref.)", "3軸": "3 axes", "RS-485等": "RS-485 etc.",
    "CMOS撮像式": "CMOS imaging type", "0.2°級(参考)": "0.2° class (ref.)", "数十mm級": "Tens of mm class",
    "約120 mW": "Approx. 120 mW", "PC/104準拠": "PC/104 compliant", "光ファイバジャイロ": "Fiber-optic gyro",
    "姿勢基準・レートセンサ": "Attitude reference / rate sensor", "参考値(型式により異なる)": "Reference values (vary by model)",
    "15 N·m·s級": "15 N·m·s class", "45 N·m級": "45 N·m class", "高機動指向制御": "Agile pointing control",
    "短期 1e-10級(参考)": "Short-term 1e-10 class (ref.)", "LEON3FT系": "LEON3FT family", "EDAC付き": "With EDAC",
    "CAN / SpaceWire等": "CAN / SpaceWire etc.", "衛星管制・データ処理": "Satellite control and data processing",
    "参考値(構成により異なる)": "Reference values (vary by configuration)",
    "SoC FPGA + RFトランシーバ": "SoC FPGA + RF transceiver", "通信実験・IoT収集等": "Comms experiments, IoT data collection, etc.",
    "LEO→地上": "LEO to ground", "100 Mbps級": "100 Mbps class", "約0.3U": "Approx. 0.3U",
    "衛星間(OISL)": "Inter-satellite (OISL)", "Gbps級": "Gbps class", "数千km級": "Thousands of km class",
    "S帯": "S-band", "表面実装型": "Surface-mount type", "ミッションデータ伝送": "Mission data transmission",
    "約4.5 N": "Approx. 4.5 N", "約226 s(参考)": "Approx. 226 s (ref.)", "約200 s級(参考)": "Approx. 200 s class (ref.)",
    "水": "Water", "レジストジェット": "Resistojet", "軌道維持・離脱": "Orbit maintenance and deorbit",
    "表面張力式(PMD)": "Surface tension (PMD)", "チタン合金等": "Titanium alloy etc.",
    "4.5 Ah級": "4.5 Ah class", "LEO/GEOバッテリ": "LEO/GEO batteries", "100 Ah級": "100 Ah class",
    "GEO・大型衛星バッテリ": "GEO and large-satellite batteries", "30%超級(BOL)": "Over 30% class (BOL)",
    "3接合 GaAs系": "Triple-junction GaAs", "ベアセル/CIC": "Bare cell / CIC", "展開式パネル": "Deployable panels",
    "1U〜16U級": "1U to 16U class", "3接合セル搭載": "With triple-junction cells",
    "衛星/ロケット結合・分離": "Satellite/launcher attach and separation", "中大型衛星": "Medium/large satellites",
    "アルミ合金": "Aluminum alloy", "モジュール式": "Modular", "5 m級(500 km, 参考)": "5 m class (500 km, ref.)",
    "マルチスペクトル": "Multispectral", "1U級": "1U class", "数十〜100超級": "Tens to over 100",
    "5 m級(参考)": "5 m class (ref.)", "標準バス+ミッション部": "Standard bus + mission module",
    "IoT通信・観測・実証等": "IoT comms, observation, demonstration, etc.",
    "3D積層モジュール": "3D-stacked modules", "SDRAM / NANDフラッシュ等": "SDRAM / NAND flash etc.",
    "VHF帯": "VHF band", "UHF帯": "UHF band", "LMP-103S(低毒性)": "LMP-103S (low toxicity)",
    "ヒドラジン比 約+6%(参考)": "Approx. +6% vs. hydrazine (ref.)", "500 N級": "500 N class", "二液式": "Bipropellant",
    "ホール効果式": "Hall-effect type", "60 W級〜": "From 60 W class", "キセノン": "Xenon",
    "13 Ah級": "13 Ah class", "Dサイズ": "D size", "MPPT・充放電制御・配電": "MPPT, charge/discharge control, distribution",
    "1U〜12U級": "1U to 12U class", "クランプバンド分離": "Clamp-band separation", "937〜2624 mm等": "937–2624 mm etc.",
    "パドル回転駆動+電力伝達": "Array rotation drive + power transfer",
    "ステッピングモータ+スリップリング": "Stepper motor + slip rings", "推進系統合オプション": "Integrated propulsion option",
    "IoT・観測・技術実証": "IoT, observation, technology demonstration",
    "正弦・ランダム・衝撃": "Sine, random, shock", "コンポーネント〜衛星システム": "Components to full satellites",
    "高真空領域": "High-vacuum range", "シュラウドによる高低温": "Hot/cold via thermal shroud",
    "クラス100〜10000級(構成による)": "Class 100–10000 (per configuration)", "据置型・可搬型": "Stationary and portable",
    "完全自律型(単体動作)": "Fully autonomous (standalone)", "ピコ〜ナノ衛星": "Pico- to nanosatellites",
    "15/30/50 mN·m·s(3モデル)": "15/30/50 mN·m·s (3 models)", "コントローラ内蔵": "Built-in controller",
    "高精度指向・ホイール脱飽和": "Precision pointing / wheel desaturation", "コンパクト受信機ボード": "Compact receiver board",
    "CubeSat/SmallSat/Torque/High の4ライン": "Four lines: CubeSat / SmallSat / Torque / High",
    "制御・監視機能内蔵": "Built-in control and monitoring", "単体/統合ADCS(Arcus)対応": "Standalone or integrated ADCS (Arcus)",
    "600 kg級衛星まで": "Satellites up to 600 kg class", "最長12年": "Up to 12 years", "耐放射線型/LEO型": "Rad-hard / LEO variants",
    "近地球〜深宇宙ミッション": "Near-Earth to deep-space missions", "高速データ伝送": "High-rate data transmission",
    "再構成可能SDR": "Reconfigurable SDR", "CubeSat・ナノ衛星": "CubeSats and nanosatellites",
    "0.8U/2U/4U 一体型モジュール": "Integrated 0.8U/2U/4U modules",
    "N2O/プロペン(自己加圧・低毒性)": "N2O / propene (self-pressurizing, low toxicity)",
    "285 s超(参考)": "Over 285 s (ref.)", "約12.5 W/スラスタ": "Approx. 12.5 W per thruster",
    "約20 N": "Approx. 20 N", "ホット/コールド両モード": "Hot and cold-gas dual mode", "CubeSat〜200 kg級": "CubeSats to 200 kg class",
    "1U級一体型": "Integrated 1U-class unit", "2020年軌道投入・2021年Nature誌掲載": "Orbited in 2020; published in Nature in 2021",
    "ヨウ素(無加圧・固体貯蔵)": "Iodine (unpressurized, solid storage)", "高圧タンク不要": "No high-pressure tank required"
  };
  const DESC = {
    "rw-sinclair-003": { desc: "A staple reaction wheel widely adopted from 3U CubeSats to small satellites, with 0.03 N·m·s-class momentum capacity." },
    "rw-bct-rwp015": { desc: "Compact BCT reaction wheel, also integrated into the company's XACT attitude control module." },
    "rw-cubespace": { desc: "Affordable CubeSat reaction wheel from South Africa, notable for its small size and low power draw." },
    "st-bct-nst": { desc: "High-accuracy star tracker for small satellites with 6 arcsec-class cross-boresight accuracy." },
    "st-sodern-auriga": { desc: "Compact star tracker aimed at volume constellation demand, with a separable optical-head architecture." },
    "ss-koheras-fss": { desc: "High-accuracy analog fine sun sensor. Radiation-tolerant design suited even to GEO missions." },
    "imu-stim300": { desc: "MEMS 3-axis gyro plus accelerometer. A COTS unit with space heritage on many small satellites." },
    "mtq-nctr": { desc: "CubeSat magnetorquer rod with 0.2 A·m²-class magnetic moment." },
    "gnss-oem719": { desc: "Compact multi-frequency GNSS receiver board, widely adapted for orbit determination on LEO smallsats." },
    "adcs-xact": { desc: "Turnkey ADCS integrating a star tracker, wheels, torquers and control computer into roughly 0.5U." },
    "obc-isis": { desc: "ARM9-based CubeSat OBC in a daisy-chainable stack configuration." },
    "obc-gomspace-a3200": { desc: "Ultra-compact, low-power CubeSat flight computer supporting the CSP protocol." },
    "obc-unibap": { desc: "Heterogeneous computer for on-orbit AI inference and image processing, combining x86, GPU and FPGA." },
    "obc-nec-std": { desc: "Flight computer system proven on Japanese satellites, often built around rad-tolerant HR5000-series processors." },
    "ant-isis-dipole": { desc: "Tape-measure deployable UHF/VHF antenna — the standard choice for CubeSats." },
    "xbt-syrlinks": { desc: "X-band high-rate downlink transmitter for small satellites, up to roughly 100 Mbps." },
    "sband-endurosat": { desc: "S-band transceiver for both TT&C and mission data, with software-configurable parameters." },
    "oct-sony": { desc: "Compact optical communication terminal built on optical-disc technology; demonstrated ISS-to-ground laser links." },
    "ant-mitsubishi": { desc: "Large deployable antennas for communications and navigation satellites — a core technology of Japanese comsats." },
    "thr-ihi-1n": { desc: "Monopropellant (hydrazine) thruster for attitude control and orbit trim, known for long life and high reliability." },
    "thr-ihi-20n": { desc: "Medium-thrust thruster for orbit control, also adopted for RCS on deep-space probes." },
    "valve-vacco": { desc: "Flow-control product family including solenoid valves, latch valves and filters for propulsion systems." },
    "valve-moog": { desc: "Comprehensive supplier of propulsion fluid-control hardware: propellant valves, check valves, regulators and more." },
    "ep-enpulsion": { desc: "FEEP electric propulsion using indium propellant, for orbit maintenance and deorbit of CubeSats to smallsats." },
    "ep-busek-bit3": { desc: "RF ion engine using iodine propellant, enabling deep-space missions by CubeSats." },
    "tank-ihi": { desc: "Diaphragm and surface-tension propellant tanks, primarily in titanium alloy." },
    "cgs-vacco-mips": { desc: "CubeSat propulsion module integrating tank, valves and nozzles — self-contained and easy to integrate." },
    "bat-gsyuasa": { desc: "Space-grade large-capacity Li-ion cells adopted on satellites and spacecraft worldwide, with long life and high reliability." },
    "sol-sharp": { desc: "High-efficiency inverted metamorphic (IMM) triple-junction cells, also available in lightweight flexible form." },
    "sol-azur": { desc: "Europe's standard 30%-efficiency-class triple-junction GaAs cell, used from CubeSats to large satellites." },
    "eps-gomspace": { desc: "CubeSat power control and distribution unit integrating MPPT, battery management and output switching." },
    "paddle-nec": { desc: "Solar array assemblies including deployment mechanisms, substrates and cell lay-down, designed per satellite scale." },
    "str-isis-3u": { desc: "Modular aluminum 3U structure compatible with the PC/104 stack standard." },
    "sep-lightband": { desc: "Motor-driven, non-pyrotechnic low-shock separation ring — the de facto standard for smallsat separation." },
    "disp-exolaunch": { desc: "CubeSat deployer supporting up to 16U, with rich heritage on Falcon 9 rideshare missions." },
    "mech-harmonic": { desc: "High-precision strain-wave gearing used for array drives and antenna pointing." },
    "cam-gecko": { desc: "Compact Earth-observation camera for CubeSats with RGB/NIR support and built-in storage." },
    "cam-canon": { desc: "Compact high-resolution optics leveraging consumer camera technology, proven across the CE-SAT series." },
    "sar-iqps": { desc: "Small SAR built around a high-stowage-ratio deployable antenna, achieving high resolution on a 100 kg-class satellite." },
    "bus-axelspace": { desc: "Mass-producible 100 kg-class smallsat bus — a Japanese platform offering one-stop mission delivery." },
    "bus-mitsubishi-ds2000": { desc: "Japan's standard large GEO bus, serving communications, meteorology, navigation and more." },
    "bus-bct-xsat": { desc: "Small-satellite bus family up to ESPA class, with high-accuracy in-house ADCS as standard." },
    "ss-solarmems-d60": { desc: "Ultra-compact MEMS digital sun sensor — a few grams, and one of the standard CubeSat choices." },
    "mag-nss-nmrm": { desc: "3-axis fluxgate magnetometer for small satellites — the basic sensor for magnetic attitude control with magnetorquers." },
    "es-cubespace-sense": { desc: "Compact CMOS-camera Earth (horizon) sensor, used integrated with the maker's ADCS product family." },
    "gnss-skyfox-pinav": { desc: "L1 GNSS receiver for CubeSats specialized in low power, providing continuous positioning at the 100 mW level." },
    "fog-tamagawa": { desc: "Japanese space-grade fiber-optic gyro, used as a high-reliability inertial reference on small and medium satellites." },
    "cmg-airbus-1545": { desc: "Compact CMG for agile observation satellites, delivering far greater torque than reaction wheels for rapid slews." },
    "clk-microchip-csac": { desc: "Palm-sized atomic clock drawing about 120 mW, used for timekeeping during GNSS outages and as a reference for navigation payloads." },
    "obc-aac-sirius": { desc: "Small-satellite OBC with a LEON3-family processor and space-hardened design including error-correcting memory." },
    "obc-meisei": { desc: "Flight computer for microsatellites by a Japanese maker, frequently adopted on domestic missions with instrument integration." },
    "sdr-alen-totem": { desc: "Reconfigurable software-defined radio platform for nanosatellites — frequency and waveform defined in software." },
    "oct-tesat-cubelct": { desc: "Ultra-compact laser communication terminal for CubeSats; demonstrated 100 Mbps-class LEO-to-ground downlinks." },
    "oct-mynaric-condor": { desc: "Laser terminal for inter-satellite links (OISL), targeting mesh networking of large constellations." },
    "ant-anywaves-sband": { desc: "Ceramic S-band TT&C antenna for small satellites, addressing volume constellation demand." },
    "xbt-addnics": { desc: "X-band transmitter for microsatellites by a Japanese maker, for high-rate downlink of observation data." },
    "thr-moog-monarc5": { desc: "5 N-class (1 lbf) hydrazine monopropellant thruster — a staple for orbit adjustment and attitude control." },
    "thr-aerojet-mr103": { desc: "The archetypal 1 N-class hydrazine thruster — a high-reliability unit also used for attitude control on deep-space probes." },
    "ep-paleblue-water": { desc: "Japanese small propulsion system using safe water as propellant; adoption on CubeSats and smallsats is growing thanks to easy handling and low cost." },
    "tank-mt-aerospace": { desc: "Surface-tension tanks from Europe's leading tank maker, separating gas and liquid in microgravity for stable propellant feed." },
    "bat-saft-ves16": { desc: "Europe's standard space Li-ion cell, combined into battery packs for a wide range of satellites." },
    "bat-gsyuasa-lse": { desc: "Japanese large-capacity cells for large satellites — 100 Ah class, powering GEO satellites and space stations." },
    "sol-spectrolab-xtj": { desc: "Triple-junction solar cell exceeding 30% efficiency — a leading US space cell in widespread use." },
    "paddle-endurosat": { desc: "Deployable solar panels for CubeSats, with a standardized lineup from 1U to 16U." },
    "paf-kawasaki": { desc: "Payload attach fittings for Japan's flagship launch vehicles, supporting domestic satellite launches together with fairings." },
    "str-endurosat-6u": { desc: "6U CubeSat structure — modular with high internal layout flexibility, suited also to volume production." },
    "cam-simera-xscape": { desc: "CubeSat-class multispectral optical imager targeting 5 m-class GSD from 500 km altitude." },
    "hsi-simera-hyperscape": { desc: "CubeSat-class hyperspectral imager aimed at agriculture, resources and environmental monitoring." },
    "bus-arkedge-6u": { desc: "Japanese standard 6U CubeSat bus designed for volume production, deployed across communications, observation and deep-space missions." },
    "mem-3dplus": { desc: "A leading maker of space memory using 3D stacking technology, supplying radiation-tolerant high-density modules." },
    "uhf-isis-trxvu": { desc: "The staple VHF/UHF transceiver for CubeSats — a standard choice for TT&C links including amateur bands." },
    "thr-ecaps-hpgp": { desc: "1 N-class thruster using low-toxicity LMP-103S propellant, offering easier handling and higher performance than hydrazine." },
    "thr-ihi-apogee": { desc: "Japanese 500 N-class bipropellant engine used for GEO orbit insertion and spacecraft orbit transfer." },
    "thr-exotrail-hall": { desc: "Low-power Hall-effect thruster for small satellites, covering constellation orbit raising, station keeping and deorbit." },
    "bat-saft-lsh20": { desc: "High-reliability lithium thionyl-chloride primary cell with excellent shelf life, powering separation systems and early operations." },
    "eps-aac-starbuck": { desc: "A staple CubeSat EPS series integrating solar-input maximum power point tracking, battery management and distribution." },
    "adapter-beyondgravity": { desc: "The industry-standard satellite separation adapter, combining secure clamp-band retention with low-shock release." },
    "sada-moog": { desc: "Drive assembly that rotates solar arrays to track the Sun, transferring power and signals through slip rings." },
    "bus-nanoavionics-m6p": { desc: "The flagship mass-produced 6U CubeSat bus — a propulsion-integrated platform with extensive rideshare heritage." },
    "gse-imv-vib": { desc: "Random and sine vibration test systems simulating launch environments, configured for space hardware by Japan's leading shaker maker." },
    "gse-ulvac-tvac": { desc: "Test chambers simulating on-orbit vacuum and thermal environments, configured for small satellites and components by a major Japanese vacuum-equipment maker." },
    "gse-airtech-clean": { desc: "Simple clean environments for assembling and storing satellites and components, including portable configurations for existing rooms." },
    "st-aac-st200": { desc: "One of the world's smallest and lightest fully autonomous star trackers, designed for low power on pico- and nanosatellites." },
    "rw-aac-rw400": { desc: "High-performance wheel for 6–12U CubeSats. Built-in fire-and-forget controller offloads the host computer." },
    "mtq-aac-800": { desc: "Precision magnetorquer for small satellites, used for reaction-wheel desaturation and magnetic attitude control." },
    "gnss-aac-701": { desc: "The maker's best-selling compact, high-performance GNSS receiver, widely used for orbit determination on micro- and smallsats." },
    "rw-astrofein": { desc: "German wheel pioneer offering four classes from CubeSat to High line — an early mover in intelligent wheels with built-in control and monitoring." },
    "st-arcsec-sagitta": { desc: "Compact star tracker from Belgium, also integrated into the maker's Arcus ADCS to support precision pointing on CubeSats." },
    "rw-rocketlab-12nms": { desc: "High-capacity constellation wheel for satellites up to 600–650 kg with 12-year design life, in rad-hard and LEO variants." },
    "sdr-rocketlab-frontierx": { desc: "SDR delivering high-rate data for small satellite missions from near Earth to deep space — a new addition to the maker's heritage component line." },
    "sdr-tui-swift": { desc: "A staple SDR series for CubeSats and nanosatellites, supporting reconfigurable bands and waveforms across diverse comms experiments." },
    "prop-dawn-cubedrive": { desc: "Turnkey CubeSat propulsion module using self-pressurizing nitrous oxide / propene bipropellant. Catalyst-free spark ignition enables cold starts in under 100 ms." },
    "thr-dawn-b20": { desc: "20 N-class N2O/propene bipropellant thruster, switchable between bipropellant and cold-gas modes for fine impulses in rendezvous and proximity operations." },
    "ep-thrustme-npt30": { desc: "Gridded ion thruster using solid-stored iodine propellant, fitting in a 1U envelope — results were published in Nature." },
    "cgs-thrustme-i2t5": { desc: "Unpressurized solid-iodine cold-gas thruster. No high-pressure tank needed, excelling in safety and ease of integration." }
  };

  // ===== 変換関数 =====
  function t(s) { if (lang !== "en") return s; const k = String(s); return UI[k] !== undefined ? UI[k] : k; }
  function tType(s) { return lang === "en" ? (TYPES[s] || s) : s; }
  function tSubLabel(k) { const e = SUBS[k]; return e ? (lang === "en" ? e[1] : e[0].replace(/ \(ADCS\)$/, "")) : k; }
  function tSubDesc(k, jaDesc) { const e = SUBS[k]; return lang === "en" && e ? e[2] : jaDesc; }
  function tRegion(s) { return lang === "en" ? (REGION[s] || s) : s; }
  function tPrice(s) { return lang === "en" ? (PRICE[s] || s) : s; }
  function tHeritage(c) { return lang === "en" ? (DESC[c.id] && DESC[c.id].heritage) || HERITAGE[c.heritage] || c.heritage : c.heritage; }
  function tDesc(c) { return lang === "en" ? (DESC[c.id] && DESC[c.id].desc) || c.desc : c.desc; }
  function tName(c) {
    if (lang !== "en") return c.name;
    if (DESC[c.id] && DESC[c.id].name) return DESC[c.id].name;
    let n = c.name;
    // 和文字を含む辞書キーのみ置換(CMG等のラテン略語は製品型番と衝突するため除外)
    const keys = Object.keys(NAMEW).concat(Object.keys(TYPES))
      .filter(k => /[぀-ヿ一-鿿]/.test(k))
      .sort((a, b) => b.length - a.length);
    for (const k of keys) {
      if (n.includes(k)) n = n.split(k).join(NAMEW[k] || TYPES[k]);
    }
    return n.replace(/\s{2,}/g, " ").trim();
  }
  function tSpec(row) {
    if (lang !== "en") return row;
    return [SPECL[row[0]] || row[0], SPECV[row[1]] || row[1]];
  }
  function unit(n, u) {
    if (lang !== "en") return n + " " + u;
    const U = { "件": ["item", "items"], "社": ["vendor", "vendors"], "系": ["category", "categories"], "点": ["item", "items"] };
    const e = U[u];
    return n + " " + (e ? (n === 1 ? e[0] : e[1]) : u);
  }

  // ===== 静的テキストの置換 =====
  const origText = new Map();     // TextNode -> 元の日本語
  const origAttr = new Map();     // Element -> {attr: 元の日本語}
  function applyStatic() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    const nodes = [];
    while ((node = walker.nextNode())) nodes.push(node);
    nodes.forEach(nd => {
      const p = nd.parentElement;
      if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE" || p.tagName === "TEXTAREA") return;
      const key = origText.has(nd) ? origText.get(nd) : nd.textContent.trim();
      if (!key || UI[key] === undefined) return;
      if (!origText.has(nd)) origText.set(nd, key);
      nd.textContent = lang === "en" ? UI[key] : key;
    });
    document.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el => {
      ["placeholder", "aria-label", "title"].forEach(a => {
        const cur = el.getAttribute(a);
        if (cur == null) return;
        const store = origAttr.get(el) || {};
        const key = store[a] !== undefined ? store[a] : cur;
        if (UI[key] === undefined) return;
        store[a] = key; origAttr.set(el, store);
        el.setAttribute(a, lang === "en" ? UI[key] : key);
      });
    });
    document.documentElement.lang = lang === "en" ? "en" : "ja";
  }

  // ===== 言語トグル =====
  function injectToggle() {
    const nav = document.querySelector(".nav");
    if (!nav || document.getElementById("lang-toggle")) return;
    const b = document.createElement("button");
    b.id = "lang-toggle";
    b.className = "lang-toggle";
    b.type = "button";
    b.setAttribute("aria-label", "Switch language / 言語切替");
    b.textContent = lang === "en" ? "日本語" : "EN";
    b.addEventListener("click", () => setLang(lang === "en" ? "ja" : "en"));
    nav.appendChild(b);
  }
  function setLang(l) {
    lang = l === "en" ? "en" : "ja";
    try { localStorage.setItem("satcat-lang", lang); } catch (_) {}
    const b = document.getElementById("lang-toggle");
    if (b) b.textContent = lang === "en" ? "日本語" : "EN";
    applyStatic();
    (window.__satcatHooks || []).forEach(fn => { try { fn(); } catch (_) {} });
  }

  // 検索用: 言語設定に関係なく英語形を返す(日英どちらのキーワードでもヒットさせる)
  function hayExtra(c) {
    return [
      TYPES[c.type] || "",
      (DESC[c.id] && DESC[c.id].desc) || "",
      SUBS[c.sub] ? SUBS[c.sub][1] : "",
      HERITAGE[c.heritage] || ""
    ].join(" ");
  }

  window.__satcatHooks = window.__satcatHooks || [];
  window.I18N = {
    get lang() { return lang; },
    t, tType, tSubLabel, tSubDesc, tRegion, tPrice, tHeritage, tDesc, tName, tSpec, unit, hayExtra,
    setLang, applyStatic
  };

  injectToggle();
  applyStatic();
})();
