import { Product } from "./types";

export const products: Product[] = [
  // ---- C-01 GSE ----
  {
    slug: "beyondgravity-spacecraft-container",
    name: "衛星輸送コンテナ",
    companySlug: "beyond-gravity",
    subsystem: "gse",
    category: "mechanical-gse",
    summary: "打上げ前の輸送・保管時に衛星を保護する専用コンテナ。",
    description:
      "衛星の輸送・保管工程で振動や衝撃、環境変化から機体を保護するために設計された専用コンテナ。インテグレーション施設から射場までの一連の物流工程で使用される。",
    specs: [{ label: "用途", value: "輸送・保管" }],
    applications: ["衛星輸送", "保管"],
    tags: ["メカニカルGSE", "輸送"],
  },
  {
    slug: "beyondgravity-clampband-trolley",
    name: "GSEクランプバンド／マルチパーパストローリー",
    companySlug: "beyond-gravity",
    subsystem: "gse",
    category: "storage-handling-gse",
    summary: "衛星をテストアダプタへ接続するクランプバンドと、インテグレーション時に機体を支持する多目的トローリー。",
    description:
      "衛星のインターフェースリングを試験用アダプタに接続するクランプバンドと、組立・試験工程で衛星を安全に支持・移動させる多目的トローリー「MPT-G」。インテグレーション施設内でのハンドリング作業を支える。",
    specs: [{ label: "用途", value: "組立・試験時のハンドリング" }],
    applications: ["インテグレーション", "ハンドリング"],
    tags: ["保管・輸送用GSE", "ハンドリング"],
  },
  {
    slug: "celestia-egse-platform",
    name: "EGSEプラットフォーム",
    companySlug: "celestia-sts",
    subsystem: "gse",
    category: "electrical-gse",
    summary: "打上げ前に衛星の電気的機能を検証する試験・シミュレーションツール群。ESAミッションの8割以上で採用。",
    description:
      "衛星・サブシステムの電気的インターフェースを模擬し、打上げ前に機能検証を行うためのEGSE（Electrical Ground Support Equipment）。標準化されたツールからフルカスタム構成まで対応し、開発・試験工程全体を通じて利用される。",
    specs: [{ label: "採用実績", value: "ESAミッションの80%以上" }],
    applications: ["衛星電気試験", "打上げ前検証"],
    tags: ["エレクトリカルGSE", "EGSE"],
  },
  {
    slug: "celestia-test-tt-c",
    name: "衛星試験・TT&Cモデムシステム",
    companySlug: "celestia-sts",
    subsystem: "gse",
    category: "test-solutions",
    summary: "標準ツールからフルカスタムまで対応する衛星試験システムと、TT&C通信用の地上モデム。",
    description:
      "衛星の打上げ前試験に用いる試験システムと、テレメトリ・追跡・コマンド（TT&C）通信を担う地上モデムのソリューション。Airbus Defence & Space、Thales Alenia Space、OHB、SSTLなど欧州主要インテグレーターに供給されている。",
    specs: [{ label: "対応範囲", value: "衛星試験＋TT&C地上モデム" }],
    applications: ["衛星試験", "TT&C通信"],
    tags: ["試験ソリューション", "TT&C"],
  },

  // ---- C-02 ADCS ----
  {
    slug: "bct-xact-50",
    name: "XACT-50",
    companySlug: "blue-canyon-technologies",
    subsystem: "adcs",
    category: "acs-acds-system",
    summary: "スタートラッカー・リアクションホイール・IMU・サンセンサーを一体化した高精度姿勢制御ユニット。",
    description:
      "XACTシリーズはスタートラッカー、3軸低ジッタ・リアクションホイール、複数のサンセンサー、IMU、統合電子基板をコンパクトな筐体に収めた統合型ADCSユニット。CubeSatからマイクロサットまで幅広いプラットフォームに採用され、高精度な指向安定度を必要とする観測・通信ミッションで実績を持つ。",
    specs: [
      { label: "筐体サイズ", value: "約10 × 10 × 5 cm" },
      { label: "質量", value: "約0.9 kg" },
      { label: "指向精度", value: "arcsecオーダー（構成による）" },
      { label: "対応バス", value: "3U〜16U CubeSat、マイクロサット" },
    ],
    applications: ["地球観測", "科学観測", "通信コンステレーション"],
    tags: ["ACS/ACDSシステム", "統合ADCS"],
  },
  {
    slug: "bct-rwa",
    name: "BCTリアクションホイール（RWAシリーズ）",
    companySlug: "blue-canyon-technologies",
    subsystem: "adcs",
    category: "reaction-wheel",
    summary: "小型衛星向けに設計された低ジッタ・高信頼性のリアクションホイール単体製品。",
    description:
      "XACTの構成要素としても採用される低ジッタ設計のリアクションホイール。小型衛星の高精度な姿勢制御・指向安定化に用いられ、単体コンポーネントとしても提供される。",
    specs: [
      { label: "角運動量容量", value: "クラスにより 0.06〜数十 Nms" },
      { label: "駆動方式", value: "ブラシレスDCモータ" },
      { label: "インターフェース", value: "CAN / RS-422" },
    ],
    applications: ["姿勢制御", "指向安定化"],
    tags: ["リアクションホイール"],
  },
  {
    slug: "sinclair-st-16rt2",
    name: "ST-16RT2",
    companySlug: "rocket-lab-sinclair",
    subsystem: "adcs",
    category: "star-tracker",
    summary: "小型衛星向けに軌道上実績を積み重ねてきたコンパクトなスタートラッカー。",
    description:
      "Sinclair Interplanetary（現Rocket Lab）が開発したスタートラッカー製品群の代表機種。低消費電力と高い信頼性を両立し、CubeSatからマイクロサットまで幅広く採用されている。",
    specs: [
      { label: "質量", value: "約180 g" },
      { label: "消費電力", value: "約1.5 W" },
      { label: "指向精度", value: "arcsecオーダー" },
    ],
    applications: ["姿勢決定", "精密指向"],
    tags: ["スタートラッカー"],
  },
  {
    slug: "sinclair-reaction-wheel",
    name: "Sinclairリアクションホイール",
    companySlug: "rocket-lab-sinclair",
    subsystem: "adcs",
    category: "reaction-wheel",
    summary: "軌道上実績200基近くを誇る、小型衛星向け高信頼性リアクションホイール。",
    description:
      "小型・中型衛星向けにラインナップされたリアクションホイール製品群。カナダ宇宙庁の支援のもと、500〜1,000kg級衛星向けの中型モデルの開発も進んでいる。",
    specs: [
      { label: "角運動量容量", value: "0.007〜数Nmsクラス" },
      { label: "対応衛星規模", value: "CubeSat〜中型衛星" },
    ],
    applications: ["姿勢制御"],
    tags: ["リアクションホイール"],
  },
  {
    slug: "jena-astro-aps",
    name: "ASTRO APS",
    companySlug: "jena-optronik",
    subsystem: "adcs",
    category: "star-tracker",
    summary: "放射線耐性CMOS APSセンサーを用いた自律型スタートラッカー。400基以上を受注。",
    description:
      "ESAとの開発契約のもとで実用化された、放射線耐性を持つCMOS Active Pixel Sensor検出器を採用する自律型スタートラッカー。Alphasat、Artemis-1 Orion、ナンシー・グレース・ローマン宇宙望遠鏡など多くのミッションに搭載されている。",
    specs: [
      { label: "検出器方式", value: "放射線耐性CMOS APS" },
      { label: "採用実績", value: "400基以上を受注" },
      { label: "主な採用例", value: "Alphasat、Orion(Artemis-1)、Roman宇宙望遠鏡" },
    ],
    applications: ["静止衛星", "地球観測", "深宇宙探査"],
    tags: ["スタートラッカー", "静止衛星向け"],
  },
  {
    slug: "jena-astro-aps3",
    name: "ASTRO APS3",
    companySlug: "jena-optronik",
    subsystem: "adcs",
    category: "star-tracker",
    summary: "ASTRO APSの後継機種。さらなる小型化・高性能化を実現した最新スタートラッカー。",
    description:
      "ASTRO APSシリーズの発展型として開発された最新世代のスタートラッカー。長年の飛行実績に裏打ちされた設計を継承しつつ、性能と搭載性を向上させている。",
    specs: [
      { label: "検出器方式", value: "次世代CMOS APS" },
      { label: "世代", value: "ASTRO APS後継機" },
    ],
    applications: ["静止衛星", "地球観測"],
    tags: ["スタートラッカー"],
  },
  {
    slug: "septentrio-gnss-space",
    name: "宇宙グレードGNSS受信機モジュール",
    companySlug: "septentrio",
    subsystem: "adcs",
    category: "gnss-gps-receiver",
    summary: "マルチ周波数・マルチコンステレーション対応の高精度GNSS受信技術。",
    description:
      "GPS・Galileoなど複数のGNSSコンステレーション・複数周波数に対応する高精度受信機技術。アンチジャミング・アンチスプーフィング機能を備え、地上の測量・農業・UAV用途に加え、精密な軌道決定を必要とする宇宙用途にも応用されている。",
    specs: [
      { label: "対応コンステレーション", value: "GPS / Galileo / GLONASS / BeiDou 等" },
      { label: "測位精度", value: "センチメートル級（RTK時）" },
    ],
    applications: ["精密軌道決定", "測位・航法"],
    tags: ["GNSS受信機"],
  },
  {
    slug: "meisei-magnetic-torquer",
    name: "磁気トルカ",
    companySlug: "meisei-electric",
    subsystem: "adcs",
    category: "magnetorquer",
    summary: "ピコ・ナノ・マイクロ・小型衛星まで幅広く対応する磁気トルカ製品群。",
    description:
      "地磁気とのやり取りによってトルクを発生させ、姿勢制御やデサチュレーション（角運動量アンローディング）に用いる磁気トルカ。衛星規模に応じた複数のバリエーションを展開する。",
    specs: [{ label: "対応衛星規模", value: "ピコサット〜小型衛星" }],
    applications: ["姿勢制御", "デサチュレーション"],
    tags: ["磁気トルカ"],
  },

  // ---- C-03 C&DH ----
  {
    slug: "endurosat-obc",
    name: "EnduroSat OBC",
    companySlug: "endurosat",
    subsystem: "cdh",
    category: "on-board-computer",
    summary: "モジュール式CubeSatプラットフォーム向けに設計されたオンボードコンピュータ。",
    description:
      "衛星全体のコマンド・データ処理を担うオンボードコンピュータ。EnduroSatのモジュール式プラットフォームの他のサブシステムとシームレスに統合できるよう設計されている。",
    specs: [{ label: "対応規格", value: "1U〜16U CubeSat" }],
    applications: ["衛星制御", "データ処理"],
    tags: ["OBC", "C&DH"],
  },
  {
    slug: "pumpkin-mbm2",
    name: "MBM2フライトコンピュータ",
    companySlug: "pumpkin-space-systems",
    subsystem: "cdh",
    category: "on-board-computer",
    summary: "ウォッチドッグタイマー・RTC・SDカードインターフェースを備えたフライトコンピュータ。",
    description:
      "104ピンCubeSat Kitバスにアクセスするための回路を備えたフライトコンピュータモジュール。多数のナノサットミッションで採用されている定番のOBC。",
    specs: [
      { label: "バスインターフェース", value: "104ピン CubeSat Kitバス" },
      { label: "主な機能", value: "ウォッチドッグタイマー／RTC／SDカードI/F" },
    ],
    applications: ["衛星制御"],
    tags: ["OBC", "フライトコンピュータ"],
  },

  // ---- C-04 Communications ----
  {
    slug: "satixfy-esma",
    name: "ESMA Kuバンドフェーズドアレイアンテナ",
    companySlug: "satixfy",
    subsystem: "comms",
    category: "microstrip-antenna",
    summary: "世界初のシリコンベース電子走査型マルチビームアレイアンテナ。",
    description:
      "自社開発のデジタルビームフォーマASIC「Prime」とKuバンドRFIC「Beat」を用いた電子走査型マルチビームアレイアンテナ。256素子構成から、最大100万素子規模までスケーラブルなアーキテクチャを持ち、送受信合わせて最大32ビームに対応する。",
    specs: [
      { label: "周波数帯", value: "Kuバンド" },
      { label: "ビーム数", value: "送受信あわせて最大32ビーム" },
      { label: "対応偏波", value: "直線・円偏波（同時対応）" },
    ],
    applications: ["移動体通信", "IFC（機内通信）", "衛星通信ペイロード"],
    tags: ["マイクロストリップアンテナ", "電子走査"],
  },
  {
    slug: "satixfy-prime-asic",
    name: "Prime デジタルビームフォーマASIC",
    companySlug: "satixfy",
    subsystem: "comms",
    category: "sdr",
    summary: "業界初の商用デジタルビームフォーマASIC。True Time Delay方式で32素子を処理。",
    description:
      "衛星通信端末・ペイロード向けに開発された、業界初の商用デジタルビームフォーマASIC。True Time Delay技術を用いて32アンテナ素子分の信号処理を行い、2Tbps超のデータレートに対応する。",
    specs: [
      { label: "対応素子数", value: "32素子" },
      { label: "処理能力", value: "2Tbps超" },
    ],
    applications: ["フェーズドアレイアンテナ制御"],
    tags: ["SDR", "デジタルビームフォーミング"],
  },
  {
    slug: "meisei-mtx-540x",
    name: "MTX-540X Xバンド送信機",
    companySlug: "meisei-electric",
    subsystem: "comms",
    category: "transmitter",
    summary: "マイクロサット向けに開発された高速Xバンドデータ送信機。",
    description:
      "地球観測データなど大容量データの高速ダウンリンクに対応するXバンド送信機。マイクロサットクラスの衛星に搭載され、日本の観測衛星プログラムで採用実績を持つ。",
    specs: [
      { label: "周波数帯", value: "Xバンド" },
      { label: "対応衛星規模", value: "マイクロサット" },
    ],
    applications: ["地球観測データ伝送"],
    tags: ["送信機", "Xバンド"],
  },
  {
    slug: "endurosat-xband",
    name: "EnduroSat Xバンド送信機モジュール",
    companySlug: "endurosat",
    subsystem: "comms",
    category: "transmitter",
    summary: "大容量観測データの高速ダウンリンクに対応するXバンド通信モジュール。",
    description:
      "地球観測などデータ量の多いミッション向けに設計されたXバンド送信機モジュール。モジュール式プラットフォームに組み込んで利用する。",
    specs: [{ label: "周波数帯", value: "Xバンド" }],
    applications: ["高速データダウンリンク"],
    tags: ["送信機", "Xバンド"],
  },

  // ---- C-05 Mechanical ----
  {
    slug: "isispace-isipod-3u",
    name: "3-Unit ISIPOD",
    companySlug: "isispace",
    subsystem: "mechanical",
    category: "cubesat-dispenser",
    summary: "世界で最も多く飛行実績を持つCubeSatデプロイヤーの3Uモデル。",
    description:
      "打上げロケットに搭載し、軌道上でCubeSatを放出するためのデプロイヤー（放出機構）。3Uサイズまでの CubeSatに対応し、多数のライドシェアミッションで採用されている。",
    specs: [{ label: "対応サイズ", value: "3U CubeSat" }],
    applications: ["CubeSat放出"],
    tags: ["デプロイヤー", "3U"],
  },
  {
    slug: "isispace-quadpack-16u",
    name: "16-Unit QuadPack",
    companySlug: "isispace",
    subsystem: "mechanical",
    category: "cubesat-dispenser",
    summary: "大型CubeSat・複数機同時搭載に対応する大容量デプロイヤー。",
    description:
      "複数のCubeSatや大型CubeSatを一括で軌道上へ放出できる大容量デプロイヤー。多様な打上げロケットへのインターフェースに対応する。",
    specs: [{ label: "対応サイズ", value: "最大16U相当" }],
    applications: ["CubeSat放出", "コンステレーション一括放出"],
    tags: ["デプロイヤー", "16U"],
  },
  {
    slug: "pumpkin-cubesat-kit-3u",
    name: "CubeSat Kit 3U構造体",
    companySlug: "pumpkin-space-systems",
    subsystem: "mechanical",
    category: "cubesat-structure",
    summary: "2003年以来150機以上に採用された、CubeSat業界標準ともいえる構造体。",
    description:
      "104ピンのCubeSat Kitバス規格に準拠した構造体。豊富な軌道上実績と拡張性の高さから、CubeSat黎明期から現在まで広く使われ続けている。",
    specs: [
      { label: "規格", value: "3U CubeSat" },
      { label: "累計提供数", value: "150機以上" },
    ],
    applications: ["CubeSat構体"],
    tags: ["構造体", "CubeSat Kit"],
  },

  // ---- C-06 Payload ----
  {
    slug: "dragonfly-mantis",
    name: "Mantis",
    companySlug: "dragonfly-aerospace",
    subsystem: "payload",
    category: "camera-imager",
    summary: "スモールサット・CubeSat向けの高性能電気光学（EO）イメージャー。",
    description:
      "50〜150kg級のスモールサットや1〜6U CubeSatに搭載できるよう設計された、Dragonfly Aerospaceの電気光学イメージャー製品ラインの一つ。低軌道からの地球観測ミッション向けに、コンパクトな筐体で高い撮像性能を提供する。",
    specs: [{ label: "対応バス", value: "スモールサット／1〜6U CubeSat" }],
    applications: ["地球観測"],
    tags: ["光学イメージャー", "地球観測"],
  },
  {
    slug: "dragonfly-raptor",
    name: "Raptor",
    companySlug: "dragonfly-aerospace",
    subsystem: "payload",
    category: "camera-imager",
    summary: "Dragonfly Aerospaceの製品ラインの中でも上位クラスに位置づけられる電気光学イメージャー。",
    description:
      "高分解能・高性能を志向したDragonfly Aerospaceの電気光学イメージャー。商用・科学双方の地球観測ミッションでの活用を想定している。",
    specs: [{ label: "対応バス", value: "スモールサットクラス" }],
    applications: ["地球観測", "商用イメージング"],
    tags: ["光学イメージャー", "地球観測"],
  },
  {
    slug: "simera-xscape100",
    name: "xScape100",
    companySlug: "simera-sense",
    subsystem: "payload",
    category: "camera-imager",
    summary: "1U〜12U CubeSat向けに設計された小型地球観測カメラシリーズの中核モデル。",
    description:
      "限られた衛星リソースの中で高い地上分解能を実現するよう設計された、Simera Senseの地球観測カメラ「xScape」シリーズの一機種。多くの新興衛星コンステレーション事業者に採用されている。",
    specs: [{ label: "対応フォームファクタ", value: "1U・1.5U・12U CubeSat" }],
    applications: ["地球観測", "コンステレーション"],
    tags: ["CubeSatカメラ", "地球観測"],
  },
  {
    slug: "simera-xscape200",
    name: "xScape200",
    companySlug: "simera-sense",
    subsystem: "payload",
    category: "camera-imager",
    summary: "xScapeシリーズの上位モデル。より高い分解能を求めるミッション向け。",
    description:
      "xScapeシリーズの中でもより高い性能を志向したモデル。CubeSatの限られたリソースの中で、より高分解能な地球観測データの取得を目指すミッションに向く。",
    specs: [{ label: "対応フォームファクタ", value: "CubeSatフォームファクタ" }],
    applications: ["地球観測"],
    tags: ["CubeSatカメラ", "地球観測"],
  },

  // ---- C-07 Power ----
  {
    slug: "aac-starbuck-nano",
    name: "STARBUCK-Nano",
    companySlug: "aac-clyde-space",
    subsystem: "power",
    category: "eps-pcdu",
    summary: "3U〜16U CubeSat向けに世界で最も多く飛行実績を持つ電源システムの一つ。",
    description:
      "3Uから16UクラスのCubeSatミッション向けに設計された電源システム（EPS）基板シリーズ。太陽電池からの入力管理とバッテリー充放電、負荷への安定した電力分配を行う。",
    specs: [
      { label: "対応バス", value: "3U〜16U CubeSat" },
      { label: "構成", value: "MPPT型太陽電池入力 + バッテリー充放電管理" },
    ],
    applications: ["CubeSat電源管理"],
    tags: ["EPS/PCDU"],
  },
  {
    slug: "aac-optimus-battery",
    name: "OPTIMUSバッテリー",
    companySlug: "aac-clyde-space",
    subsystem: "power",
    category: "secondary-battery",
    summary: "約20年・100機以上の軌道上実績を持つ、低軌道ミッション最適化型バッテリー。",
    description:
      "低軌道（LEO）ミッション向けに最適化された高容量・軽量・省スペースのバッテリー製品群。長年にわたる豊富な軌道上実績を持つ。",
    specs: [
      { label: "軌道上実績", value: "約20年・100機以上のミッション" },
      { label: "最適用途", value: "低軌道（LEO）ミッション" },
    ],
    applications: ["CubeSat", "小型衛星"],
    tags: ["二次電池"],
  },
  {
    slug: "gomspace-nanopower-p60",
    name: "NanoPower P60",
    companySlug: "gomspace",
    subsystem: "power",
    category: "eps-pcdu",
    summary: "小型衛星向け電源システムの標準的な選択肢の一つ。高出力太陽電池アレイに対応。",
    description:
      "GomSpaceのNanoPowerシリーズの中核をなす電源システム。高出力太陽電池アレイの電力管理と、負荷への安定した電力分配を実現する。",
    specs: [
      { label: "対応バス", value: "CubeSat〜マイクロサット" },
      { label: "機能", value: "太陽電池電力管理・バッテリー充放電・配電" },
    ],
    applications: ["電力管理"],
    tags: ["EPS/PCDU"],
  },
  {
    slug: "gomspace-nanopower-p80",
    name: "NanoPower P80",
    companySlug: "gomspace",
    subsystem: "power",
    category: "eps-pcdu",
    summary: "6Uからマイクロサットクラスまでを支える、より高出力な電源バックボーン。",
    description:
      "6Uクラス以上のミッションを想定した、より高出力に対応する電源システム。マイクロサットクラスの電力需要に応える設計。",
    specs: [{ label: "対応バス", value: "6U〜マイクロサット" }],
    applications: ["電力管理", "マイクロサット"],
    tags: ["EPS/PCDU"],
  },
  {
    slug: "gomspace-deployable-solar-array",
    name: "展開型太陽電池パネル",
    companySlug: "gomspace",
    subsystem: "power",
    category: "solar-panel",
    summary: "打上げ時は折りたたみ、軌道上で展開して発電面積を拡大する太陽電池パネル。",
    description:
      "限られた衛星筐体サイズの制約の中で発電量を最大化するための展開機構付き太陽電池パネル。CubeSat・小型衛星の電力需要増大に対応する。",
    specs: [{ label: "方式", value: "軌道上展開型" }],
    applications: ["電力拡張"],
    tags: ["太陽電池パネル"],
  },
  {
    slug: "spectrolab-xtj",
    name: "NeXt Triple Junction（XTJ）",
    companySlug: "spectrolab",
    subsystem: "power",
    category: "solar-cell",
    summary: "平均変換効率29.5%以上を実現する、宇宙用トリプルジャンクション太陽電池セル。",
    description:
      "Spectrolabの主力製品である多接合太陽電池セル。III-V族化合物半導体を用いたトリプルジャンクション構造により高い変換効率を実現し、幅広い衛星プログラムに採用されている。",
    specs: [
      { label: "平均変換効率", value: "29.5%以上" },
      { label: "構造", value: "III-V族トリプルジャンクション" },
    ],
    applications: ["衛星電力"],
    tags: ["太陽電池セル", "多接合"],
  },
  {
    slug: "spectrolab-utj",
    name: "Ultra Triple Junction（UTJ）",
    companySlug: "spectrolab",
    subsystem: "power",
    category: "solar-cell",
    summary: "変換効率28.3%クラスの実績豊富なトリプルジャンクション太陽電池セル。",
    description:
      "長年の宇宙実績を持つトリプルジャンクション太陽電池セル。信頼性の高さから多数の商用・政府衛星プログラムで採用されてきた定番製品。",
    specs: [{ label: "平均変換効率", value: "28.3%クラス" }],
    applications: ["衛星電力"],
    tags: ["太陽電池セル", "多接合"],
  },
  {
    slug: "endurosat-eps",
    name: "EnduroSat EPS",
    companySlug: "endurosat",
    subsystem: "power",
    category: "eps-pcdu",
    summary: "モジュール式CubeSatプラットフォーム向けの電源システムモジュール。",
    description:
      "太陽電池からの電力管理、バッテリー充放電制御、各サブシステムへの安定した電力分配を担うEPSモジュール。",
    specs: [{ label: "対応規格", value: "1U〜16U CubeSat" }],
    applications: ["電力管理"],
    tags: ["EPS/PCDU"],
  },

  // ---- C-08 Propulsion ----
  {
    slug: "busek-bht-1500",
    name: "BHT-1500",
    companySlug: "busek",
    subsystem: "propulsion",
    category: "electric-propulsion-thruster",
    summary: "1.5kWクラスのホール効果スラスタ。商用・政府ミッションで採用実績を持つ。",
    description:
      "Busekが開発するホール効果推進機（ホールスラスタ）のミドルパワークラス製品。軌道遷移や軌道維持など幅広い用途に対応する。",
    specs: [
      { label: "電力クラス", value: "約1.5 kW" },
      { label: "推進方式", value: "ホール効果推進" },
    ],
    applications: ["軌道遷移", "軌道保持"],
    tags: ["電気推進スラスタ", "ホールスラスタ"],
  },
  {
    slug: "busek-bht-6000",
    name: "BHT-6000",
    companySlug: "busek",
    subsystem: "propulsion",
    category: "electric-propulsion-thruster",
    summary: "6kWクラスの大電力ホールスラスタ。より大型の衛星バス向け。",
    description:
      "より大きな電力クラスに対応するホール効果スラスタ。大型静止衛星や深宇宙ミッションなど、高い推力・比推力を要する用途を想定している。",
    specs: [
      { label: "電力クラス", value: "約6 kW" },
      { label: "推進方式", value: "ホール効果推進" },
    ],
    applications: ["静止衛星", "軌道遷移"],
    tags: ["電気推進スラスタ", "ホールスラスタ"],
  },
  {
    slug: "enpulsion-nano",
    name: "ENPULSION NANO",
    companySlug: "enpulsion",
    subsystem: "propulsion",
    category: "electric-propulsion-system",
    summary: "190基以上の軌道上実績を持つ、ナノサット向けFEEP電気推進システム。",
    description:
      "液体金属イオン源を用いたFEEP方式の完全統合型電気推進システム。推進剤にインジウムを用い、高い比推力を小型パッケージで実現する。2018年の初飛行以来、豊富な軌道上実績を積み重ねている。",
    specs: [
      { label: "推進方式", value: "FEEP（液体金属電界放出）" },
      { label: "推進剤", value: "インジウム" },
      { label: "軌道上実績", value: "190基以上" },
    ],
    applications: ["軌道保持", "軌道離脱", "編隊飛行"],
    tags: ["電気推進システム", "FEEP"],
  },
  {
    slug: "enpulsion-micro",
    name: "ENPULSION MICRO",
    companySlug: "enpulsion",
    subsystem: "propulsion",
    category: "electric-propulsion-system",
    summary: "NANOシリーズより高出力なマイクロサット向けFEEP電気推進システム。",
    description:
      "ENPULSION NANOの技術を継承しつつ、より大きな推力・電力クラスに対応させたFEEP電気推進システム。マイクロサットクラスの軌道制御用途に適する。",
    specs: [
      { label: "推進方式", value: "FEEP（液体金属電界放出）" },
      { label: "対応クラス", value: "マイクロサット" },
    ],
    applications: ["軌道制御"],
    tags: ["電気推進システム", "FEEP"],
  },
  {
    slug: "vacco-mips",
    name: "MiPS（マイクロ推進システム）",
    companySlug: "vacco-industries",
    subsystem: "propulsion",
    category: "cold-gas-system",
    summary: "コールドガス・ウォームガス・グリーン推進に対応するCubeSat用推進システム。",
    description:
      "推進剤の貯蔵・加圧・分配・スラスタ・コントローラまでを一体化したCubeSat向け完全一体型推進システム。AFRL・NRO・NASAおよび商用ミッション向けに14機のフライト実績を持つ。",
    specs: [
      { label: "推進方式", value: "コールドガス／ウォームガス／グリーン推進" },
      { label: "フライト実績", value: "14機" },
    ],
    applications: ["CubeSat軌道制御", "姿勢制御"],
    tags: ["コールドガスシステム"],
  },
  {
    slug: "vacco-chems",
    name: "ChEMS統合流体制御モジュール",
    companySlug: "vacco-industries",
    subsystem: "propulsion",
    category: "valve",
    summary: "チタン製マイクロマニホールドを用いた特許技術による統合流体制御バルブシステム。",
    description:
      "Chemically Etched Micro Systems（ChEMS）と呼ばれる特許技術を用い、推進剤の貯蔵から分配、スラスタ制御までを高度に集積した流体制御モジュール。史上初の惑星間CubeSatミッションJPL MarCOにも採用された。",
    specs: [{ label: "採用実績", value: "JPL MarCO（初の惑星間CubeSatミッション）" }],
    applications: ["深宇宙CubeSat", "軌道制御"],
    tags: ["バルブ", "統合流体制御"],
  },
  {
    slug: "moog-bipropellant-valve",
    name: "二液スラスタバルブ",
    companySlug: "moog",
    subsystem: "propulsion",
    category: "valve",
    summary: "商用・防衛衛星の二液推進系で広く採用される高信頼性ソレノイドバルブ。",
    description:
      "常閉型・単座または冗長シート構成のソレノイド式スラスタバルブ。最大120Nクラスのスラスタまで対応し、静止衛星を中心に長年の実績を持つ。",
    specs: [
      { label: "対応スラスタ", value: "〜120Nクラス" },
      { label: "構成", value: "単座／冗長シート" },
    ],
    applications: ["二液推進系"],
    tags: ["バルブ", "二液推進"],
  },
  {
    slug: "moog-cold-gas-thruster",
    name: "コールドガススラスタ",
    companySlug: "moog",
    subsystem: "propulsion",
    category: "cold-gas-thruster",
    summary: "10mNから4Nクラスまで幅広いラインナップを持つコールドガススラスタ。",
    description:
      "精密な微小推力制御を必要とするミッション向けのコールドガススラスタ。Psyche、SAFER、スピッツァー宇宙望遠鏡、CHAMP、GRACE、Pluto Fast Flybyなど幅広いミッションで採用されている。",
    specs: [{ label: "推力レンジ", value: "約10 mN〜4 N" }],
    applications: ["精密軌道・姿勢制御", "科学ミッション"],
    tags: ["コールドガススラスタ"],
  },

  // ---- C-09 Bus and Platforms ----
  {
    slug: "nec-nextar-nx300l",
    name: "NEXTAR NX-300L",
    companySlug: "nec-space",
    subsystem: "bus",
    category: "smallsat-platform",
    summary: "950mm立方級・最大600W電力の小型地球観測衛星プラットフォーム。",
    description:
      "低軌道地球観測ミッション向けに開発された小型衛星バス。標準化された設計により開発期間の短縮とコスト低減を図りつつ、光学・レーダーなど多様な観測ペイロードに対応する。",
    specs: [
      { label: "バスサイズ", value: "約950 × 950 × 950 mm" },
      { label: "最大電力", value: "約600 W" },
    ],
    applications: ["地球観測"],
    tags: ["スモールサットプラットフォーム", "地球観測"],
  },
  {
    slug: "nanoavionics-m6p",
    name: "M6P 衛星バス",
    companySlug: "nanoavionics",
    subsystem: "bus",
    category: "cubesat-platform",
    summary: "6Uクラス標準に対応する多目的CubeSatバス。標準化により短納期を実現。",
    description:
      "通信・データ処理・姿勢制御・太陽電池パネルなど主要サブシステムをあらかじめ統合した標準化CubeSatバス。標準化により最短4か月からの製造リードタイムを実現している。",
    specs: [
      { label: "規格", value: "6U CubeSat" },
      { label: "最短製造リードタイム", value: "約4か月" },
    ],
    applications: ["地球観測", "通信", "技術実証"],
    tags: ["CubeSatプラットフォーム"],
  },
  {
    slug: "nanoavionics-mp42",
    name: "MP42 マイクロサットバス",
    companySlug: "nanoavionics",
    subsystem: "bus",
    category: "smallsat-platform",
    summary: "最大115kg級に対応するモジュール式マイクロサットプラットフォーム。",
    description:
      "CubeSat規格の枠を超え、より大型のペイロードに対応するために開発されたモジュール式マイクロサットバス。コンステレーション向けの量産性も考慮した設計。",
    specs: [{ label: "対応質量", value: "〜115 kg" }],
    applications: ["コンステレーション", "地球観測", "通信"],
    tags: ["スモールサットプラットフォーム"],
  },
  {
    slug: "endurosat-frame-l",
    name: "FRAME L 衛星バス",
    companySlug: "endurosat",
    subsystem: "bus",
    category: "smallsat-platform",
    summary: "ESPAクラスに対応するモジュール式衛星バス。FRAMEシリーズの中核モデル。",
    description:
      "ライドシェア打上げに適したESPAクラス規格に対応するモジュール式衛星バス。標準化されたOBC・EPS・ADCS・通信モジュールと組み合わせて短期間でミッション構築が可能。",
    specs: [{ label: "クラス", value: "ESPAクラス" }],
    applications: ["コンステレーション", "技術実証"],
    tags: ["スモールサットプラットフォーム", "ESPA"],
  },
  {
    slug: "sstl-150",
    name: "SSTL-150 衛星バス",
    companySlug: "surrey-satellite-technology",
    subsystem: "bus",
    category: "smallsat-platform",
    summary: "COTS部品を活用した小型衛星バスの系譜を継ぐ、150kg級プラットフォーム。",
    description:
      "SSTLが長年培ってきた小型衛星設計思想を受け継ぐ150kg級の衛星バス。地球観測や技術実証など多様なミッションに対応する。",
    specs: [{ label: "質量クラス", value: "150kg級" }],
    applications: ["地球観測", "技術実証"],
    tags: ["スモールサットプラットフォーム"],
  },
  {
    slug: "sstl-300",
    name: "SSTL-300 衛星バス",
    companySlug: "surrey-satellite-technology",
    subsystem: "bus",
    category: "smallsat-platform",
    summary: "より大型のペイロードに対応する300kg級の小型衛星プラットフォーム。",
    description:
      "光学・レーダー地球観測など、より大きな電力・質量を要するペイロードに対応する300kg級の衛星バス。",
    specs: [{ label: "質量クラス", value: "300kg級" }],
    applications: ["地球観測"],
    tags: ["スモールサットプラットフォーム"],
  },
  {
    slug: "bst-leos-100",
    name: "LEOS-100 衛星バス",
    companySlug: "berlin-space-technologies",
    subsystem: "bus",
    category: "smallsat-platform",
    summary: "TUBSATミッションの実績を継承するモジュール式小型衛星バス。",
    description:
      "40年以上のTUBSATミッションの実績を基盤に開発されたモジュール式衛星バス。光学・レーダー地球観測や通信など多様なミッションに対応する。",
    specs: [{ label: "設計思想", value: "モジュール式・多用途" }],
    applications: ["地球観測", "通信"],
    tags: ["スモールサットプラットフォーム"],
  },
  {
    slug: "bst-leos-400",
    name: "LEOS-400 衛星バス",
    companySlug: "berlin-space-technologies",
    subsystem: "bus",
    category: "mediumsat-platform",
    summary: "より大型のペイロードに対応するLEOSシリーズの上位モデル。",
    description:
      "LEOSシリーズの中でもより大きな電力・搭載能力を持つモデル。高分解能の光学・レーダー観測ペイロードなどに対応する。",
    specs: [{ label: "設計思想", value: "モジュール式・大型ペイロード対応" }],
    applications: ["地球観測"],
    tags: ["ミディアムサットプラットフォーム"],
  },
  {
    slug: "tyvak-6u-platform",
    name: "Tyvak 6Uナノサットプラットフォーム",
    companySlug: "tyvak",
    subsystem: "bus",
    category: "cubesat-platform",
    summary: "CubeSat共同考案者の知見を反映した6Uクラスのナノサットプラットフォーム。",
    description:
      "CubeSat規格の共同考案者Jordi Puig-Suari氏の知見を反映して開発された、6Uクラスのナノサットプラットフォーム。技術実証から商用ミッションまで幅広く採用されている。",
    specs: [{ label: "規格", value: "6U CubeSat" }],
    applications: ["技術実証", "地球観測"],
    tags: ["CubeSatプラットフォーム"],
  },
  {
    slug: "tyvak-microsat-platform",
    name: "Tyvakマイクロサットプラットフォーム",
    companySlug: "tyvak",
    subsystem: "bus",
    category: "smallsat-platform",
    summary: "CubeSatより大型のミッション向けに展開するマイクロサットプラットフォーム。",
    description:
      "ナノサットで培った設計思想を発展させ、より大きなペイロード・電力要求に対応するマイクロサットプラットフォーム。",
    specs: [{ label: "対応クラス", value: "マイクロサット" }],
    applications: ["地球観測", "通信"],
    tags: ["スモールサットプラットフォーム"],
  },
  {
    slug: "axelspace-grus",
    name: "GRUS 地球観測マイクロ衛星",
    companySlug: "axelspace",
    subsystem: "bus",
    category: "smallsat-platform",
    summary: "地球観測コンステレーション「AxelGlobe」を構成するマイクロ衛星プラットフォーム。",
    description:
      "光学地球観測を目的として開発されたマイクロ衛星プラットフォーム。複数機によるコンステレーションを構成し、高頻度な地球観測データの取得を可能にする。",
    specs: [
      { label: "用途", value: "光学地球観測" },
      { label: "運用形態", value: "コンステレーション" },
    ],
    applications: ["地球観測"],
    tags: ["スモールサットプラットフォーム", "地球観測", "国内メーカー"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCompany(companySlug: string): Product[] {
  return products.filter((p) => p.companySlug === companySlug);
}

export function getProductsByCategory(subsystem: string, category: string): Product[] {
  return products.filter((p) => p.subsystem === subsystem && p.category === category);
}

export function getProductsBySubsystem(subsystem: string): Product[] {
  return products.filter((p) => p.subsystem === subsystem);
}
