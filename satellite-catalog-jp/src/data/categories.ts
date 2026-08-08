import { Category, SubsystemSlug } from "./types";

export const categories: Category[] = [
  // C-01 GSE
  { slug: "mechanical-gse", subsystem: "gse", nameEn: "Mechanical GSE", nameJa: "メカニカルGSE" },
  { slug: "electrical-gse", subsystem: "gse", nameEn: "Electrical GSE", nameJa: "エレクトリカルGSE" },
  { slug: "storage-handling-gse", subsystem: "gse", nameEn: "Storage and Handling GSE", nameJa: "保管・輸送用GSE" },
  { slug: "test-solutions", subsystem: "gse", nameEn: "Test Solutions", nameJa: "試験ソリューション" },

  // C-02 ADCS
  { slug: "sun-sensor", subsystem: "adcs", nameEn: "Sun Sensor", nameJa: "サンセンサー" },
  { slug: "star-tracker", subsystem: "adcs", nameEn: "Star Tracker", nameJa: "スタートラッカー" },
  { slug: "earth-horizon-sensor", subsystem: "adcs", nameEn: "Earth/Horizon Sensor", nameJa: "地球・地平線センサー" },
  { slug: "acs-acds-system", subsystem: "adcs", nameEn: "ACS/ACDS System", nameJa: "ACS・ACDSシステム" },
  { slug: "magnetometer", subsystem: "adcs", nameEn: "Magnetometer", nameJa: "磁力計" },
  { slug: "magnetorquer", subsystem: "adcs", nameEn: "Magnetorquer", nameJa: "磁気トルカ" },
  { slug: "reaction-wheel", subsystem: "adcs", nameEn: "Reaction Wheel", nameJa: "リアクションホイール" },
  { slug: "cmg", subsystem: "adcs", nameEn: "CMG", nameJa: "CMG（コントロールモーメントジャイロ）" },
  { slug: "imu-iru", subsystem: "adcs", nameEn: "IMU/IRU", nameJa: "IMU・IRU" },
  { slug: "gnss-gps-receiver", subsystem: "adcs", nameEn: "GNSS/GPS Receiver", nameJa: "GNSS・GPS受信機" },

  // C-03 C&DH
  { slug: "on-board-computer", subsystem: "cdh", nameEn: "On-Board Computer", nameJa: "オンボードコンピュータ" },
  { slug: "avionics-package", subsystem: "cdh", nameEn: "Avionics Package", nameJa: "アビオニクスパッケージ" },
  { slug: "atomic-clock", subsystem: "cdh", nameEn: "Atomic Clock", nameJa: "原子時計" },
  { slug: "processor", subsystem: "cdh", nameEn: "Processor", nameJa: "プロセッサ" },
  { slug: "memory", subsystem: "cdh", nameEn: "Memory", nameJa: "メモリ" },

  // C-04 Communications
  { slug: "wire-antenna", subsystem: "comms", nameEn: "Wire Antenna", nameJa: "ワイヤアンテナ" },
  { slug: "microstrip-antenna", subsystem: "comms", nameEn: "Microstrip Antenna", nameJa: "マイクロストリップアンテナ" },
  { slug: "aperture-antenna", subsystem: "comms", nameEn: "Aperture Antenna", nameJa: "開口面アンテナ" },
  { slug: "reflector-antenna", subsystem: "comms", nameEn: "Reflector Antenna", nameJa: "反射鏡アンテナ" },
  { slug: "optical-comm", subsystem: "comms", nameEn: "Optical Comm", nameJa: "光通信" },
  { slug: "sdr", subsystem: "comms", nameEn: "SDR", nameJa: "ソフトウェア無線（SDR）" },
  { slug: "transceiver", subsystem: "comms", nameEn: "Transceiver", nameJa: "トランシーバー" },
  { slug: "transmitter", subsystem: "comms", nameEn: "Transmitter", nameJa: "送信機" },
  { slug: "transponder", subsystem: "comms", nameEn: "Transponder", nameJa: "トランスポンダ" },
  { slug: "receiver", subsystem: "comms", nameEn: "Receiver", nameJa: "受信機" },

  // C-05 Mechanical
  { slug: "cubesat-structure", subsystem: "mechanical", nameEn: "CubeSat Structure", nameJa: "CubeSat構造体" },
  { slug: "cubesat-dispenser", subsystem: "mechanical", nameEn: "CubeSat Dispenser", nameJa: "CubeSatディスペンサー" },
  { slug: "mechanism", subsystem: "mechanical", nameEn: "Mechanism", nameJa: "展開・可動機構" },
  { slug: "launch-adapter", subsystem: "mechanical", nameEn: "Launch Adapter", nameJa: "ローンチアダプタ" },

  // C-06 Payload
  { slug: "camera-imager", subsystem: "payload", nameEn: "Camera/Imager", nameJa: "カメラ・イメージャー" },
  { slug: "special-payload", subsystem: "payload", nameEn: "Special", nameJa: "特殊ペイロード" },

  // C-07 Power
  { slug: "eps-pcdu", subsystem: "power", nameEn: "EPS/PCDU", nameJa: "EPS・PCDU" },
  { slug: "secondary-battery", subsystem: "power", nameEn: "Secondary Battery", nameJa: "二次電池" },
  { slug: "primary-battery", subsystem: "power", nameEn: "Primary Battery", nameJa: "一次電池" },
  { slug: "solar-panel", subsystem: "power", nameEn: "Solar Panel", nameJa: "太陽電池パネル" },
  { slug: "solar-cell", subsystem: "power", nameEn: "Solar Cell", nameJa: "太陽電池セル" },
  { slug: "rps", subsystem: "power", nameEn: "RPS", nameJa: "原子力電池（RPS）" },

  // C-08 Propulsion
  { slug: "cold-gas-thruster", subsystem: "propulsion", nameEn: "Cold Gas Thruster", nameJa: "コールドガススラスタ" },
  { slug: "cold-gas-system", subsystem: "propulsion", nameEn: "Cold Gas System", nameJa: "コールドガスシステム" },
  { slug: "monopropellant-thruster", subsystem: "propulsion", nameEn: "Monopropellant Thruster", nameJa: "単元推進スラスタ" },
  { slug: "monopropellant-system", subsystem: "propulsion", nameEn: "Monopropellant System", nameJa: "単元推進システム" },
  { slug: "bipropellant-thruster", subsystem: "propulsion", nameEn: "Bipropellant Thruster", nameJa: "二液推進スラスタ" },
  { slug: "bipropellant-system", subsystem: "propulsion", nameEn: "Bipropellant System", nameJa: "二液推進システム" },
  { slug: "electric-propulsion-thruster", subsystem: "propulsion", nameEn: "Electric Propulsion Thruster", nameJa: "電気推進スラスタ" },
  { slug: "electric-propulsion-system", subsystem: "propulsion", nameEn: "Electric Propulsion System", nameJa: "電気推進システム" },
  { slug: "thruster-gimbal", subsystem: "propulsion", nameEn: "Thruster Gimbal", nameJa: "スラスタジンバル" },
  { slug: "tank", subsystem: "propulsion", nameEn: "Tank", nameJa: "タンク" },
  { slug: "valve", subsystem: "propulsion", nameEn: "Valve", nameJa: "バルブ" },

  // C-09 Bus and Platforms
  { slug: "cubesat-platform", subsystem: "bus", nameEn: "CubeSat Platform", nameJa: "CubeSatプラットフォーム" },
  { slug: "smallsat-platform", subsystem: "bus", nameEn: "SmallSat Platform", nameJa: "スモールサットプラットフォーム" },
  { slug: "mediumsat-platform", subsystem: "bus", nameEn: "MediumSat Platform", nameJa: "ミディアムサットプラットフォーム" },
  { slug: "largesat-platform", subsystem: "bus", nameEn: "LargeSat Platform", nameJa: "ラージサットプラットフォーム" },
  { slug: "special-platform", subsystem: "bus", nameEn: "Special Platform", nameJa: "特殊プラットフォーム" },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoriesBySubsystem(subsystem: SubsystemSlug): Category[] {
  return categories.filter((c) => c.subsystem === subsystem);
}
