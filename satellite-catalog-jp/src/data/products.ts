import { Product } from "./types";

export const products: Product[] = [
  // Blue Canyon Technologies
  {
    slug: "bct-xact-50",
    name: "XACT-50",
    companySlug: "blue-canyon-technologies",
    subsystem: "adcs",
    category: "統合ADCSユニット",
    summary:
      "スタートラッカー・リアクションホイール・IMU・サンセンサーを一体化した高精度姿勢制御ユニット。",
    description:
      "XACTシリーズはスタートラッカー、3軸低ジッタ・リアクションホイール、複数のサンセンサー、IMU、統合電子基板をコンパクトな筐体に収めた統合型ADCSユニット。CubeSatからマイクロサットまで幅広いプラットフォームに採用され、高精度な指向安定度を必要とする観測・通信ミッションで実績を持つ。",
    specs: [
      { label: "筐体サイズ", value: "約10 × 10 × 5 cm" },
      { label: "質量", value: "約0.9 kg" },
      { label: "指向精度", value: "arcsecオーダー（構成による）" },
      { label: "対応バス", value: "3U〜16U CubeSat、マイクロサット" },
    ],
    applications: ["地球観測", "科学観測", "通信コンステレーション"],
    tags: ["スタートラッカー", "リアクションホイール", "統合ADCS"],
  },
  {
    slug: "bct-rwa",
    name: "BCTリアクションホイール（RWAシリーズ）",
    companySlug: "blue-canyon-technologies",
    subsystem: "adcs",
    category: "リアクションホイール",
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

  // Rocket Lab / Sinclair Interplanetary
  {
    slug: "sinclair-st-16rt2",
    name: "ST-16RT2",
    companySlug: "rocket-lab-sinclair",
    subsystem: "adcs",
    category: "スタートラッカー",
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
    category: "リアクションホイール",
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

  // Jena-Optronik
  {
    slug: "jena-astro-aps",
    name: "ASTRO APS",
    companySlug: "jena-optronik",
    subsystem: "adcs",
    category: "スタートラッカー",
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
    category: "スタートラッカー",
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

  // Septentrio
  {
    slug: "septentrio-gnss-space",
    name: "宇宙グレードGNSS受信機モジュール",
    companySlug: "septentrio",
    subsystem: "adcs",
    category: "GNSS受信機",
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

  // AAC Clyde Space
  {
    slug: "aac-starbuck-nano",
    name: "STARBUCK-Nano",
    companySlug: "aac-clyde-space",
    subsystem: "power",
    category: "EPS/PCDU",
    summary: "3U〜16U CubeSat向けに世界で最も多く飛行実績を持つ電源システムの一つ。",
    description:
      "3Uから16UクラスのCubeSatミッション向けに設計された電源システム（EPS）基板シリーズ。太陽電池からの入力管理とバッテリー充放電、負荷への安定した電力分配を行う。",
    specs: [
      { label: "対応バス", value: "3U〜16U CubeSat" },
      { label: "構成", value: "MPPT型太陽電池入力 + バッテリー充放電管理" },
    ],
    applications: ["CubeSat電源管理"],
    tags: ["EPS", "PCDU"],
  },
  {
    slug: "aac-optimus-battery",
    name: "OPTIMUSバッテリー",
    companySlug: "aac-clyde-space",
    subsystem: "power",
    category: "バッテリー",
    summary: "約20年・100機以上の軌道上実績を持つ、低軌道ミッション最適化型バッテリー。",
    description:
      "低軌道（LEO）ミッション向けに最適化された高容量・軽量・省スペースのバッテリー製品群。長年にわたる豊富な軌道上実績を持つ。",
    specs: [
      { label: "軌道上実績", value: "約20年・100機以上のミッション" },
      { label: "最適用途", value: "低軌道（LEO）ミッション" },
    ],
    applications: ["CubeSat", "小型衛星"],
    tags: ["バッテリー"],
  },

  // GomSpace
  {
    slug: "gomspace-nanopower-p60",
    name: "NanoPower P60",
    companySlug: "gomspace",
    subsystem: "power",
    category: "EPS/PCDU",
    summary: "小型衛星向け電源システムの標準的な選択肢の一つ。高出力太陽電池アレイに対応。",
    description:
      "GomSpaceのNanoPowerシリーズの中核をなす電源システム。高出力太陽電池アレイの電力管理と、負荷への安定した電力分配を実現する。",
    specs: [
      { label: "対応バス", value: "CubeSat〜マイクロサット" },
      { label: "機能", value: "太陽電池電力管理・バッテリー充放電・配電" },
    ],
    applications: ["電力管理"],
    tags: ["EPS", "PCDU"],
  },
  {
    slug: "gomspace-nanopower-p80",
    name: "NanoPower P80",
    companySlug: "gomspace",
    subsystem: "power",
    category: "EPS/PCDU",
    summary: "6Uからマイクロサットクラスまでを支える、より高出力な電源バックボーン。",
    description:
      "6Uクラス以上のミッションを想定した、より高出力に対応する電源システム。マイクロサットクラスの電力需要に応える設計。",
    specs: [
      { label: "対応バス", value: "6U〜マイクロサット" },
    ],
    applications: ["電力管理", "マイクロサット"],
    tags: ["EPS", "PCDU"],
  },
  {
    slug: "gomspace-deployable-solar-array",
    name: "展開型太陽電池パネル",
    companySlug: "gomspace",
    subsystem: "power",
    category: "太陽電池パネル",
    summary: "打上げ時は折りたたみ、軌道上で展開して発電面積を拡大する太陽電池パネル。",
    description:
      "限られた衛星筐体サイズの制約の中で発電量を最大化するための展開機構付き太陽電池パネル。CubeSat・小型衛星の電力需要増大に対応する。",
    specs: [
      { label: "方式", value: "軌道上展開型" },
    ],
    applications: ["電力拡張"],
    tags: ["太陽電池パネル"],
  },

  // Spectrolab
  {
    slug: "spectrolab-xtj",
    name: "NeXt Triple Junction（XTJ）",
    companySlug: "spectrolab",
    subsystem: "power",
    category: "太陽電池セル",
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
    category: "太陽電池セル",
    summary: "変換効率28.3%クラスの実績豊富なトリプルジャンクション太陽電池セル。",
    description:
      "長年の宇宙実績を持つトリプルジャンクション太陽電池セル。信頼性の高さから多数の商用・政府衛星プログラムで採用されてきた定番製品。",
    specs: [
      { label: "平均変換効率", value: "28.3%クラス" },
    ],
    applications: ["衛星電力"],
    tags: ["太陽電池セル", "多接合"],
  },

  // Busek
  {
    slug: "busek-bht-1500",
    name: "BHT-1500",
    companySlug: "busek",
    subsystem: "propulsion",
    category: "電気推進（ホールスラスタ）",
    summary: "1.5kWクラスのホール効果スラスタ。商用・政府ミッションで採用実績を持つ。",
    description:
      "Busekが開発するホール効果推進機（ホールスラスタ）のミドルパワークラス製品。軌道遷移や軌道維持など幅広い用途に対応する。",
    specs: [
      { label: "電力クラス", value: "約1.5 kW" },
      { label: "推進方式", value: "ホール効果推進" },
    ],
    applications: ["軌道遷移", "軌道保持"],
    tags: ["電気推進", "ホールスラスタ"],
  },
  {
    slug: "busek-bht-6000",
    name: "BHT-6000",
    companySlug: "busek",
    subsystem: "propulsion",
    category: "電気推進（ホールスラスタ）",
    summary: "6kWクラスの大電力ホールスラスタ。より大型の衛星バス向け。",
    description:
      "より大きな電力クラスに対応するホール効果スラスタ。大型静止衛星や深宇宙ミッションなど、高い推力・比推力を要する用途を想定している。",
    specs: [
      { label: "電力クラス", value: "約6 kW" },
      { label: "推進方式", value: "ホール効果推進" },
    ],
    applications: ["静止衛星", "軌道遷移"],
    tags: ["電気推進", "ホールスラスタ"],
  },

  // Enpulsion
  {
    slug: "enpulsion-nano",
    name: "ENPULSION NANO",
    companySlug: "enpulsion",
    subsystem: "propulsion",
    category: "電気推進（FEEP）",
    summary: "190基以上の軌道上実績を持つ、ナノサット向けFEEP電気推進システム。",
    description:
      "液体金属イオン源を用いたFEEP方式の完全統合型電気推進システム。推進剤にインジウムを用い、高い比推力を小型パッケージで実現する。2018年の初飛行以来、豊富な軌道上実績を積み重ねている。",
    specs: [
      { label: "推進方式", value: "FEEP（液体金属電界放出）" },
      { label: "推進剤", value: "インジウム" },
      { label: "軌道上実績", value: "190基以上" },
    ],
    applications: ["軌道保持", "軌道離脱", "編隊飛行"],
    tags: ["電気推進", "FEEP"],
  },
  {
    slug: "enpulsion-micro",
    name: "ENPULSION MICRO",
    companySlug: "enpulsion",
    subsystem: "propulsion",
    category: "電気推進（FEEP）",
    summary: "NANOシリーズより高出力なマイクロサット向けFEEP電気推進システム。",
    description:
      "ENPULSION NANOの技術を継承しつつ、より大きな推力・電力クラスに対応させたFEEP電気推進システム。マイクロサットクラスの軌道制御用途に適する。",
    specs: [
      { label: "推進方式", value: "FEEP（液体金属電界放出）" },
      { label: "対応クラス", value: "マイクロサット" },
    ],
    applications: ["軌道制御"],
    tags: ["電気推進", "FEEP"],
  },

  // VACCO
  {
    slug: "vacco-mips",
    name: "MiPS（マイクロ推進システム）",
    companySlug: "vacco-industries",
    subsystem: "propulsion",
    category: "マイクロ推進システム",
    summary: "コールドガス・ウォームガス・グリーン推進に対応するCubeSat用推進システム。",
    description:
      "推進剤の貯蔵・加圧・分配・スラスタ・コントローラまでを一体化したCubeSat向け完全一体型推進システム。AFRL・NRO・NASAおよび商用ミッション向けに14機のフライト実績を持つ。",
    specs: [
      { label: "推進方式", value: "コールドガス／ウォームガス／グリーン推進" },
      { label: "フライト実績", value: "14機" },
    ],
    applications: ["CubeSat軌道制御", "姿勢制御"],
    tags: ["マイクロ推進", "コールドガス"],
  },
  {
    slug: "vacco-chems",
    name: "ChEMS統合推進モジュール",
    companySlug: "vacco-industries",
    subsystem: "propulsion",
    category: "マイクロ推進システム",
    summary: "チタン製マイクロマニホールドを用いた特許技術による統合流体制御推進システム。",
    description:
      "Chemically Etched Micro Systems（ChEMS）と呼ばれる特許技術を用い、推進剤の貯蔵から分配、スラスタ制御までを高度に集積した推進モジュール。史上初の惑星間CubeSatミッションJPL MarCOにも採用された。",
    specs: [
      { label: "採用実績", value: "JPL MarCO（初の惑星間CubeSatミッション）" },
    ],
    applications: ["深宇宙CubeSat", "軌道制御"],
    tags: ["マイクロ推進", "統合流体制御"],
  },

  // Moog
  {
    slug: "moog-bipropellant-valve",
    name: "二液スラスタバルブ",
    companySlug: "moog",
    subsystem: "propulsion",
    category: "推進コンポーネント（バルブ）",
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
    category: "推進コンポーネント（スラスタ）",
    summary: "10mNから4Nクラスまで幅広いラインナップを持つコールドガススラスタ。",
    description:
      "精密な微小推力制御を必要とするミッション向けのコールドガススラスタ。Psyche、SAFER、スピッツァー宇宙望遠鏡、CHAMP、GRACE、Pluto Fast Flybyなど幅広いミッションで採用されている。",
    specs: [
      { label: "推力レンジ", value: "約10 mN〜4 N" },
    ],
    applications: ["精密軌道・姿勢制御", "科学ミッション"],
    tags: ["コールドガス", "スラスタ"],
  },

  // SatixFy
  {
    slug: "satixfy-esma",
    name: "ESMA Kuバンドフェーズドアレイアンテナ",
    companySlug: "satixfy",
    subsystem: "comms",
    category: "フェーズドアレイアンテナ",
    summary: "世界初のシリコンベース電子走査型マルチビームアレイアンテナ。",
    description:
      "自社開発のデジタルビームフォーマASIC「Prime」とKuバンドRFIC「Beat」を用いた電子走査型マルチビームアレイアンテナ。256素子構成から、最大100万素子規模までスケーラブルなアーキテクチャを持ち、送受信合わせて最大32ビームに対応する。",
    specs: [
      { label: "周波数帯", value: "Kuバンド" },
      { label: "ビーム数", value: "送受信あわせて最大32ビーム" },
      { label: "対応偏波", value: "直線・円偏波（同時対応）" },
    ],
    applications: ["移動体通信", "IFC（機内通信）", "衛星通信ペイロード"],
    tags: ["フェーズドアレイアンテナ", "電子走査"],
  },
  {
    slug: "satixfy-prime-asic",
    name: "Prime デジタルビームフォーマASIC",
    companySlug: "satixfy",
    subsystem: "comms",
    category: "通信用チップセット",
    summary: "業界初の商用デジタルビームフォーマASIC。True Time Delay方式で32素子を処理。",
    description:
      "衛星通信端末・ペイロード向けに開発された、業界初の商用デジタルビームフォーマASIC。True Time Delay技術を用いて32アンテナ素子分の信号処理を行い、2Tbps超のデータレートに対応する。",
    specs: [
      { label: "対応素子数", value: "32素子" },
      { label: "処理能力", value: "2Tbps超" },
    ],
    applications: ["フェーズドアレイアンテナ制御"],
    tags: ["ASIC", "デジタルビームフォーミング"],
  },

  // Meisei Electric
  {
    slug: "meisei-mtx-540x",
    name: "MTX-540X Xバンド送信機",
    companySlug: "meisei-electric",
    subsystem: "comms",
    category: "Xバンド送信機",
    summary: "マイクロサット向けに開発された高速Xバンドデータ送信機。",
    description:
      "地球観測データなど大容量データの高速ダウンリンクに対応するXバンド送信機。マイクロサットクラスの衛星に搭載され、日本の観測衛星プログラムで採用実績を持つ。",
    specs: [
      { label: "周波数帯", value: "Xバンド" },
      { label: "対応衛星規模", value: "マイクロサット" },
    ],
    applications: ["地球観測データ伝送"],
    tags: ["Xバンド", "送信機"],
  },
  {
    slug: "meisei-magnetic-torquer",
    name: "磁気トルカ",
    companySlug: "meisei-electric",
    subsystem: "adcs",
    category: "磁気トルカ",
    summary: "ピコ・ナノ・マイクロ・小型衛星まで幅広く対応する磁気トルカ製品群。",
    description:
      "地磁気とのやり取りによってトルクを発生させ、姿勢制御やデサチュレーション（角運動量アンローディング）に用いる磁気トルカ。衛星規模に応じた複数のバリエーションを展開する。",
    specs: [
      { label: "対応衛星規模", value: "ピコサット〜小型衛星" },
    ],
    applications: ["姿勢制御", "デサチュレーション"],
    tags: ["磁気トルカ"],
  },

  // NEC
  {
    slug: "nec-nextar-nx300l",
    name: "NEXTAR NX-300L",
    companySlug: "nec-space",
    subsystem: "bus",
    category: "地球観測衛星バス",
    summary: "950mm立方級・最大600W電力の小型地球観測衛星プラットフォーム。",
    description:
      "低軌道地球観測ミッション向けに開発された小型衛星バス。標準化された設計により開発期間の短縮とコスト低減を図りつつ、光学・レーダーなど多様な観測ペイロードに対応する。",
    specs: [
      { label: "バスサイズ", value: "約950 × 950 × 950 mm" },
      { label: "最大電力", value: "約600 W" },
    ],
    applications: ["地球観測"],
    tags: ["衛星バス", "地球観測"],
  },

  // NanoAvionics
  {
    slug: "nanoavionics-m6p",
    name: "M6P 衛星バス",
    companySlug: "nanoavionics",
    subsystem: "bus",
    category: "CubeSatバス",
    summary: "6Uクラス標準に対応する多目的CubeSatバス。標準化により短納期を実現。",
    description:
      "通信・データ処理・姿勢制御・太陽電池パネルなど主要サブシステムをあらかじめ統合した標準化CubeSatバス。標準化により最短4か月からの製造リードタイムを実現している。",
    specs: [
      { label: "規格", value: "6U CubeSat" },
      { label: "最短製造リードタイム", value: "約4か月" },
    ],
    applications: ["地球観測", "通信", "技術実証"],
    tags: ["衛星バス", "CubeSat"],
  },
  {
    slug: "nanoavionics-mp42",
    name: "MP42 マイクロサットバス",
    companySlug: "nanoavionics",
    subsystem: "bus",
    category: "マイクロサットバス",
    summary: "最大115kg級に対応するモジュール式マイクロサットプラットフォーム。",
    description:
      "CubeSat規格の枠を超え、より大型のペイロードに対応するために開発されたモジュール式マイクロサットバス。コンステレーション向けの量産性も考慮した設計。",
    specs: [
      { label: "対応質量", value: "〜115 kg" },
    ],
    applications: ["コンステレーション", "地球観測", "通信"],
    tags: ["衛星バス", "マイクロサット"],
  },

  // EnduroSat
  {
    slug: "endurosat-frame-l",
    name: "FRAME L 衛星バス",
    companySlug: "endurosat",
    subsystem: "bus",
    category: "ESPAクラス衛星バス",
    summary: "ESPAクラスに対応するモジュール式衛星バス。FRAMEシリーズの中核モデル。",
    description:
      "ライドシェア打上げに適したESPAクラス規格に対応するモジュール式衛星バス。標準化されたOBC・EPS・ADCS・通信モジュールと組み合わせて短期間でミッション構築が可能。",
    specs: [
      { label: "クラス", value: "ESPAクラス" },
    ],
    applications: ["コンステレーション", "技術実証"],
    tags: ["衛星バス", "ESPA"],
  },
  {
    slug: "endurosat-obc",
    name: "EnduroSat OBC",
    companySlug: "endurosat",
    subsystem: "cdh",
    category: "オンボードコンピュータ",
    summary: "モジュール式CubeSatプラットフォーム向けに設計されたオンボードコンピュータ。",
    description:
      "衛星全体のコマンド・データ処理を担うオンボードコンピュータ。EnduroSatのモジュール式プラットフォームの他のサブシステムとシームレスに統合できるよう設計されている。",
    specs: [
      { label: "対応規格", value: "1U〜16U CubeSat" },
    ],
    applications: ["衛星制御", "データ処理"],
    tags: ["OBC", "C&DH"],
  },
  {
    slug: "endurosat-eps",
    name: "EnduroSat EPS",
    companySlug: "endurosat",
    subsystem: "power",
    category: "EPS/PCDU",
    summary: "モジュール式CubeSatプラットフォーム向けの電源システムモジュール。",
    description:
      "太陽電池からの電力管理、バッテリー充放電制御、各サブシステムへの安定した電力分配を担うEPSモジュール。",
    specs: [
      { label: "対応規格", value: "1U〜16U CubeSat" },
    ],
    applications: ["電力管理"],
    tags: ["EPS"],
  },
  {
    slug: "endurosat-xband",
    name: "EnduroSat Xバンド送信機モジュール",
    companySlug: "endurosat",
    subsystem: "comms",
    category: "Xバンド送信機",
    summary: "大容量観測データの高速ダウンリンクに対応するXバンド通信モジュール。",
    description:
      "地球観測などデータ量の多いミッション向けに設計されたXバンド送信機モジュール。モジュール式プラットフォームに組み込んで利用する。",
    specs: [
      { label: "周波数帯", value: "Xバンド" },
    ],
    applications: ["高速データダウンリンク"],
    tags: ["Xバンド", "送信機"],
  },

  // ISISPACE
  {
    slug: "isispace-isipod-3u",
    name: "3-Unit ISIPOD",
    companySlug: "isispace",
    subsystem: "structures",
    category: "CubeSatデプロイヤー",
    summary: "世界で最も多く飛行実績を持つCubeSatデプロイヤーの3Uモデル。",
    description:
      "打上げロケットに搭載し、軌道上でCubeSatを放出するためのデプロイヤー（放出機構）。3Uサイズまでの CubeSatに対応し、多数のライドシェアミッションで採用されている。",
    specs: [
      { label: "対応サイズ", value: "3U CubeSat" },
    ],
    applications: ["CubeSat放出"],
    tags: ["デプロイヤー", "3U"],
  },
  {
    slug: "isispace-quadpack-16u",
    name: "16-Unit QuadPack",
    companySlug: "isispace",
    subsystem: "structures",
    category: "CubeSatデプロイヤー",
    summary: "大型CubeSat・複数機同時搭載に対応する大容量デプロイヤー。",
    description:
      "複数のCubeSatや大型CubeSatを一括で軌道上へ放出できる大容量デプロイヤー。多様な打上げロケットへのインターフェースに対応する。",
    specs: [
      { label: "対応サイズ", value: "最大16U相当" },
    ],
    applications: ["CubeSat放出", "コンステレーション一括放出"],
    tags: ["デプロイヤー", "16U"],
  },

  // Pumpkin Space Systems
  {
    slug: "pumpkin-cubesat-kit-3u",
    name: "CubeSat Kit 3U構造体",
    companySlug: "pumpkin-space-systems",
    subsystem: "structures",
    category: "CubeSat構造体",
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
  {
    slug: "pumpkin-mbm2",
    name: "MBM2フライトコンピュータ",
    companySlug: "pumpkin-space-systems",
    subsystem: "cdh",
    category: "オンボードコンピュータ",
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

  // SSTL
  {
    slug: "sstl-150",
    name: "SSTL-150 衛星バス",
    companySlug: "surrey-satellite-technology",
    subsystem: "bus",
    category: "小型衛星バス",
    summary: "COTS部品を活用した小型衛星バスの系譜を継ぐ、150kg級プラットフォーム。",
    description:
      "SSTLが長年培ってきた小型衛星設計思想を受け継ぐ150kg級の衛星バス。地球観測や技術実証など多様なミッションに対応する。",
    specs: [
      { label: "質量クラス", value: "150kg級" },
    ],
    applications: ["地球観測", "技術実証"],
    tags: ["衛星バス", "小型衛星"],
  },
  {
    slug: "sstl-300",
    name: "SSTL-300 衛星バス",
    companySlug: "surrey-satellite-technology",
    subsystem: "bus",
    category: "小型衛星バス",
    summary: "より大型のペイロードに対応する300kg級の小型衛星プラットフォーム。",
    description:
      "光学・レーダー地球観測など、より大きな電力・質量を要するペイロードに対応する300kg級の衛星バス。",
    specs: [
      { label: "質量クラス", value: "300kg級" },
    ],
    applications: ["地球観測"],
    tags: ["衛星バス", "小型衛星"],
  },

  // Berlin Space Technologies
  {
    slug: "bst-leos-100",
    name: "LEOS-100 衛星バス",
    companySlug: "berlin-space-technologies",
    subsystem: "bus",
    category: "小型衛星バス",
    summary: "TUBSATミッションの実績を継承するモジュール式小型衛星バス。",
    description:
      "40年以上のTUBSATミッションの実績を基盤に開発されたモジュール式衛星バス。光学・レーダー地球観測や通信など多様なミッションに対応する。",
    specs: [
      { label: "設計思想", value: "モジュール式・多用途" },
    ],
    applications: ["地球観測", "通信"],
    tags: ["衛星バス", "小型衛星"],
  },
  {
    slug: "bst-leos-400",
    name: "LEOS-400 衛星バス",
    companySlug: "berlin-space-technologies",
    subsystem: "bus",
    category: "小型衛星バス",
    summary: "より大型のペイロードに対応するLEOSシリーズの上位モデル。",
    description:
      "LEOSシリーズの中でもより大きな電力・搭載能力を持つモデル。高分解能の光学・レーダー観測ペイロードなどに対応する。",
    specs: [
      { label: "設計思想", value: "モジュール式・大型ペイロード対応" },
    ],
    applications: ["地球観測"],
    tags: ["衛星バス", "小型衛星"],
  },

  // Tyvak
  {
    slug: "tyvak-6u-platform",
    name: "Tyvak 6Uナノサットプラットフォーム",
    companySlug: "tyvak",
    subsystem: "bus",
    category: "CubeSatバス",
    summary: "CubeSat共同考案者の知見を反映した6Uクラスのナノサットプラットフォーム。",
    description:
      "CubeSat規格の共同考案者Jordi Puig-Suari氏の知見を反映して開発された、6Uクラスのナノサットプラットフォーム。技術実証から商用ミッションまで幅広く採用されている。",
    specs: [
      { label: "規格", value: "6U CubeSat" },
    ],
    applications: ["技術実証", "地球観測"],
    tags: ["衛星バス", "CubeSat"],
  },
  {
    slug: "tyvak-microsat-platform",
    name: "Tyvakマイクロサットプラットフォーム",
    companySlug: "tyvak",
    subsystem: "bus",
    category: "マイクロサットバス",
    summary: "CubeSatより大型のミッション向けに展開するマイクロサットプラットフォーム。",
    description:
      "ナノサットで培った設計思想を発展させ、より大きなペイロード・電力要求に対応するマイクロサットプラットフォーム。",
    specs: [
      { label: "対応クラス", value: "マイクロサット" },
    ],
    applications: ["地球観測", "通信"],
    tags: ["衛星バス", "マイクロサット"],
  },

  // Leaf Space
  {
    slug: "leafspace-leafkey",
    name: "LeafKey 地上局ネットワークサービス",
    companySlug: "leaf-space",
    subsystem: "ground",
    category: "地上局サービス（GSaaS）",
    summary: "19拠点・40局超のRF地上局網をサブスクリプション形式で提供するサービス。",
    description:
      "衛星運用者が自前の地上局を持たずに、世界に分散したRF地上局ネットワークを利用してTT&C・データダウンリンクを行えるGround-Segment-as-a-Serviceサービス。",
    specs: [
      { label: "拠点数", value: "19拠点・40局以上" },
      { label: "提供形態", value: "サブスクリプション型GSaaS" },
    ],
    applications: ["衛星運用", "データダウンリンク"],
    tags: ["地上局", "GSaaS"],
  },
  {
    slug: "leafspace-optical-ground",
    name: "光通信地上局サービス",
    companySlug: "leaf-space",
    subsystem: "ground",
    category: "光地上局サービス",
    summary: "レーザー通信（光通信）に対応した地上局サービス。",
    description:
      "従来のRF通信に加え、より大容量なデータダウンリンクを可能にする光（レーザー）通信に対応した地上局サービス。低軌道衛星から地上への高速データ伝送を支援する。",
    specs: [
      { label: "通信方式", value: "光（レーザー）通信" },
    ],
    applications: ["高速データダウンリンク"],
    tags: ["地上局", "光通信"],
  },

  // KSAT
  {
    slug: "ksat-global-network",
    name: "KSATグローバル地上局ネットワーク",
    companySlug: "ksat",
    subsystem: "ground",
    category: "地上局サービス",
    summary: "26拠点・280基超のアンテナを擁する世界最大級の地上局ネットワーク。",
    description:
      "トロムソ、スバールバル諸島SvalSat、南極TrollSatを中心とした極軌道地上局網を含む、世界26拠点・280基以上のアンテナで構成される地上局ネットワーク。TT&C、高速ダウンリンク、低遅延データ配信を提供する。",
    specs: [
      { label: "拠点数", value: "26拠点" },
      { label: "アンテナ数", value: "280基以上" },
    ],
    applications: ["衛星運用", "極軌道ミッション", "地球観測データ配信"],
    tags: ["地上局", "極軌道"],
  },
  {
    slug: "ksat-lite",
    name: "小型衛星向け地上局サービス",
    companySlug: "ksat",
    subsystem: "ground",
    category: "地上局サービス",
    summary: "小型衛星・スタートアップ向けに簡易に利用できる地上局サービスプラン。",
    description:
      "小型衛星運用者や新興宇宙企業が低コスト・短期間で地上局サービスを利用できるよう設計されたサービスプラン。",
    specs: [
      { label: "対象", value: "小型衛星・スタートアップ" },
    ],
    applications: ["衛星運用"],
    tags: ["地上局", "小型衛星向け"],
  },

  // Axelspace
  {
    slug: "axelspace-grus",
    name: "GRUS 地球観測マイクロ衛星",
    companySlug: "axelspace",
    subsystem: "bus",
    category: "地球観測マイクロ衛星バス",
    summary: "地球観測コンステレーション「AxelGlobe」を構成するマイクロ衛星プラットフォーム。",
    description:
      "光学地球観測を目的として開発されたマイクロ衛星プラットフォーム。複数機によるコンステレーションを構成し、高頻度な地球観測データの取得を可能にする。",
    specs: [
      { label: "用途", value: "光学地球観測" },
      { label: "運用形態", value: "コンステレーション" },
    ],
    applications: ["地球観測"],
    tags: ["衛星バス", "地球観測", "国内メーカー"],
  },
  {
    slug: "axelspace-axelliner",
    name: "AxelLiner ミッションサービス",
    companySlug: "axelspace",
    subsystem: "bus",
    category: "衛星ミッションサービス",
    summary: "超小型衛星の設計・製造から打上げ・軌道上運用までをワンストップで提供。",
    description:
      "顧客のペイロードに合わせた超小型衛星の設計・製造から、打上げ手配、軌道上運用までを一括して提供するミッションサービス。政府・企業双方のミッションに活用されている。",
    specs: [
      { label: "提供範囲", value: "設計・製造・打上げ・運用" },
    ],
    applications: ["技術実証", "地球観測", "通信実証"],
    tags: ["ミッションサービス", "国内メーカー"],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCompany(companySlug: string): Product[] {
  return products.filter((p) => p.companySlug === companySlug);
}
