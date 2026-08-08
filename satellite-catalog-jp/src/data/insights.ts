export interface Insight {
  slug: string;
  title: string;
  summary: string;
  date: string;
  body: string[];
  relatedVendorSlugs?: string[];
}

export const insights: Insight[] = [
  {
    slug: "cots-and-smallsat-design-freedom",
    title: "民生品（COTS）活用が広げる超小型衛星の設計自由度",
    summary:
      "CubeSat黎明期から続く「民生品部品（COTS）を宇宙用途に転用する」という発想は、いまや小型衛星産業の標準的な設計手法になっています。",
    date: "2026-01-15",
    body: [
      "1999年にCubeSat規格が考案されて以来、小型衛星の開発は「専用の宇宙認定部品を一から開発する」やり方から、「実績のある民生品部品（COTS: Commercial Off-The-Shelf）を宇宙用途向けに選定・検証して転用する」やり方へと大きく重心を移してきました。この発想の転換が、開発期間とコストを大幅に圧縮し、大学の学生プロジェクトから商用コンステレーションまで、幅広いプレイヤーが衛星開発に参入できる土壌を作っています。",
      "たとえばSurrey Satellite Technology（SSTL）は1981年打上げのUoSat-1で、すでに民生品部品を用いた再プログラム可能な小型衛星を実証していました。この設計思想は現在のCubeSatバスメーカー各社にも受け継がれており、標準化されたバスとモジュール化されたサブシステムを組み合わせることで、開発リードタイムを数か月単位まで短縮する事例も珍しくありません。",
      "一方で、COTS部品の宇宙環境適合性（放射線耐性・熱真空試験など）をどこまで検証するかは、ミッションの信頼性要求次第で判断が分かれるところです。本カタログのGSE（地上支援機材）カテゴリで紹介しているような電気的・機械的な地上試験機材は、まさにこの「COTSをどう宇宙品質に引き上げるか」というプロセスを支える存在といえます。",
    ],
    relatedVendorSlugs: ["surrey-satellite-technology", "nanoavionics", "endurosat"],
  },
  {
    slug: "gse-supports-pre-launch-verification",
    title: "GSE（地上支援機材）が支える打上げ前検証プロセス",
    summary:
      "衛星本体だけでなく、それを試験・輸送・保管する地上支援機材（GSE）の存在が、ミッションの信頼性を大きく左右します。",
    date: "2026-02-03",
    body: [
      "衛星の開発というと、姿勢制御や電源、推進系といった「衛星に搭載される部品」に注目が集まりがちですが、実際には打上げ前の試験・輸送・保管を支える地上支援機材（GSE: Ground Support Equipment）の存在も欠かせません。GSEは大きく、機械的なハンドリングを担うメカニカルGSE、電気的な機能検証を担うエレクトリカルGSE（EGSE）、保管・輸送用GSE、そして各種の試験ソリューションに分類されます。",
      "たとえばEGSEは、衛星やサブシステムの電気的インターフェースを模擬し、打上げ前に機能検証を行うための試験機材です。Celestia STS（旧Satellite Services B.V.）のように、1985年から欧州の衛星試験を支えてきた専業メーカーも存在し、ESAミッションの8割以上でその機材が採用されてきました。",
      "メカニカルGSEの領域では、Beyond Gravity（旧RUAG Space）のように、衛星専用コンテナやテストアダプタ用のクランプバンドを手がける企業が、輸送・保管・インテグレーションの各工程を支えています。衛星そのものだけでなく、こうした「見えない地上インフラ」まで含めて把握しておくことが、ミッション全体のリスクマネジメントには欠かせません。",
    ],
    relatedVendorSlugs: ["celestia-sts", "beyond-gravity"],
  },
];

export function getInsight(slug: string): Insight | undefined {
  return insights.find((i) => i.slug === slug);
}
