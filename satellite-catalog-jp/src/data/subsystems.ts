import { Subsystem } from "./types";

export const subsystems: Subsystem[] = [
  {
    code: "C-01",
    slug: "gse",
    name: "地上支援機材（GSE）",
    nameEn: "Ground Support Equipment",
    shortName: "GSE",
    description:
      "衛星・打上げ機の地上運用を支える機械的・電気的な支援機材。試験・輸送・保管に用いる。",
  },
  {
    code: "C-02",
    slug: "adcs",
    name: "姿勢制御・決定系（ADCS）",
    nameEn: "Attitude Control and Determination Systems",
    shortName: "ADCS",
    description: "衛星の姿勢を検出・制御するための機器群。",
  },
  {
    code: "C-03",
    slug: "cdh",
    name: "指令・データ処理系（C&DH）",
    nameEn: "Command and Data Handling Systems",
    shortName: "C&DH",
    description: "衛星の頭脳となるオンボードコンピュータとデータ処理系。",
  },
  {
    code: "C-04",
    slug: "comms",
    name: "通信系",
    nameEn: "Communication Systems",
    shortName: "通信系",
    description: "地上・衛星間のアンテナ、送受信機、通信システム。",
  },
  {
    code: "C-05",
    slug: "mechanical",
    name: "機構系",
    nameEn: "Mechanical Systems",
    shortName: "機構系",
    description: "構体、デプロイヤー、可動機構などの機械要素。",
  },
  {
    code: "C-06",
    slug: "payload",
    name: "観測機器・ペイロード系",
    nameEn: "Instrument and Payload Systems",
    shortName: "ペイロード",
    description: "科学観測機器や光学ペイロードなどのミッション機器。",
  },
  {
    code: "C-07",
    slug: "power",
    name: "電源系",
    nameEn: "Power Systems",
    shortName: "電源系",
    description: "電力の発生・蓄積・制御・分配を担う機器群。",
  },
  {
    code: "C-08",
    slug: "propulsion",
    name: "推進系",
    nameEn: "Propulsion Systems",
    shortName: "推進系",
    description: "軌道制御・姿勢制御用の各種推進システム。",
  },
  {
    code: "C-09",
    slug: "bus",
    name: "バス・プラットフォーム",
    nameEn: "Bus and Platforms",
    shortName: "衛星バス",
    description: "CubeSatから大型衛星まで、サイズ級別の衛星プラットフォーム。",
  },
];

export function getSubsystem(slug: string): Subsystem | undefined {
  return subsystems.find((s) => s.slug === slug);
}
