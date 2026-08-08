import { Subsystem } from "./types";

export const subsystems: Subsystem[] = [
  {
    slug: "adcs",
    name: "姿勢制御系（ADCS）",
    shortName: "姿勢制御系",
    description:
      "スタートラッカー、リアクションホイール、GNSS受信機など、衛星の姿勢と位置を決定・制御するための機器。",
    icon: "🧭",
  },
  {
    slug: "cdh",
    name: "指令・データ処理系（C&DH）",
    shortName: "C&DH",
    description:
      "オンボードコンピュータ（OBC）やフライトコンピュータなど、衛星全体の頭脳となる電子機器。",
    icon: "💾",
  },
  {
    slug: "comms",
    name: "通信系",
    shortName: "通信系",
    description:
      "地上局と衛星間、または衛星間のデータ送受信を担うアンテナ・送受信機・通信チップセット。",
    icon: "📡",
  },
  {
    slug: "power",
    name: "電源系",
    shortName: "電源系",
    description:
      "太陽電池パネル・セル、バッテリー、電源制御分配ユニット（EPS/PCDU）など衛星の電力を賄う機器。",
    icon: "🔋",
  },
  {
    slug: "propulsion",
    name: "推進系",
    shortName: "推進系",
    description:
      "電気推進、コールドガス推進、化学推進のスラスタやタンク・バルブなど軌道制御用コンポーネント。",
    icon: "🚀",
  },
  {
    slug: "structures",
    name: "構造・機構系",
    shortName: "構造・機構系",
    description:
      "CubeSat構造体、デプロイヤー（放出機構）、展開機構など衛星の骨格と機構部品。",
    icon: "🛠️",
  },
  {
    slug: "bus",
    name: "衛星バス・プラットフォーム",
    shortName: "衛星バス",
    description:
      "CubeSatから小型衛星まで、ミッションに応じて選べる標準化された衛星プラットフォーム（バス）。",
    icon: "🛰️",
  },
  {
    slug: "ground",
    name: "地上系サービス",
    shortName: "地上系",
    description:
      "地上局ネットワークやGround-Station-as-a-Serviceなど、衛星運用を支える地上インフラ。",
    icon: "🗼",
  },
];

export function getSubsystem(slug: string): Subsystem | undefined {
  return subsystems.find((s) => s.slug === slug);
}
