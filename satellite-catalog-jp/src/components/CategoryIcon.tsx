const PATHS: Record<string, string[]> = {
  crate: ["M3 8l9-4 9 4-9 4-9-4Z", "M3 8v8l9 4 9-4V8", "M12 12v8"],
  gauge: ["M4 15a8 8 0 1 1 16 0", "M12 15l4-5", "M4 15h2M18 15h2M12 5v2"],
  sensor: ["M12 5a7 7 0 0 1 7 7", "M12 5a7 7 0 0 0-7 7", "M2 12h2M20 12h2", "M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"],
  star: ["M12 3l2.4 5.4L20 9.3l-4.2 3.7L17 19l-5-3.2L7 19l1.2-6-4.2-3.7 5.6-.9L12 3Z"],
  target: ["M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z", "M12 3v3M12 18v3M3 12h3M18 12h3"],
  magnet: ["M6 4h4v9a2 2 0 1 1-4 0V4Z", "M14 4h4v9a2 2 0 1 1-4 0V4Z", "M6 4v3M10 4v3M14 4v3M18 4v3"],
  wheel: ["M12 19a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z", "M12 12v-5M12 12l4 2M12 12l-3 3"],
  cube: ["M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z", "M4 7.5 12 12l8-4.5", "M12 12v9"],
  signal: ["M5 19V13M10 19V9M15 19V6M20 19V3"],
  dish: ["M4 15a10 10 0 0 1 16-8", "M20 7l-9 9-3-1 1-3 9-9 2 2Z", "M11 16l-3 3", "M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"],
  beam: ["M4 12h6", "M14 12h6", "M10 9l4 3-4 3V9Z"],
  chip: ["M7 7h10v10H7z", "M9 4v3M12 4v3M15 4v3", "M9 17v3M12 17v3M15 17v3", "M4 9h3M4 12h3M4 15h3", "M17 9h3M17 12h3M17 15h3"],
  clock: ["M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z", "M12 8v4l3 2"],
  memory: ["M5 7h14v4H5zM5 13h14v4H5z", "M8 7V5M12 7V5M16 7V5", "M8 19v-2M12 19v-2M16 19v-2"],
  "antenna-wire": ["M12 21V9", "M12 9l-5-6M12 9l5-6M12 9l-8-2M12 9l8-2"],
  "cube-frame": ["M4 7l8-3 8 3-8 3-8-3Z", "M4 7v10l8 3 8-3V7", "M4 7l8 3 8-3", "M12 10v10"],
  drawer: ["M4 4h16v7H4z", "M4 13h16l-2 7H6l-2-7Z", "M9 8h6"],
  hinge: ["M6 18l6-12", "M12 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z", "M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z", "M18 10l-6 8"],
  ring: ["M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z", "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"],
  camera: ["M4 8h3l2-2h6l2 2h3v11H4V8Z", "M12 18a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"],
  spark: ["M12 3v6M12 15v6M4.2 6.2l4.2 4.2M15.6 13.6l4.2 4.2M3 12h6M15 12h6M4.2 17.8l4.2-4.2M15.6 10.4l4.2-4.2"],
  circuit: ["M4 12h4M16 12h4M8 12a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z", "M8 6v2M16 6v2M8 16v2M16 16v2"],
  battery: ["M3 8h14v9H3z", "M17 11h2v3h-2z", "M6 8V6a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3v2"],
  panel: ["M3 6h8v12H3zM13 6h8v12h-8z", "M3 10h8M3 14h8M13 10h21M13 14h8"],
  cell: ["M4 8h16v8H4z", "M8 8v8M12 8v8M16 8v8"],
  atom: ["M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z", "M12 3c4 2 4 16 0 18", "M4 8c4-4 12-4 16 0", "M4 16c4 4 12 4 16 0"],
  thruster: ["M9 3h6v6l3 10H6l3-10V3Z", "M9 3h6", "M8 21h8"],
  gimbal: ["M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z", "M4 12h4M16 12h4M12 4v4M12 16v4", "M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"],
  tank: ["M8 4h8v3a4 4 0 0 1-8 0V4Z", "M8 21h8v-3a4 4 0 0 0-8 0v3Z", "M8 7h8v10H8z"],
  valve: ["M2 12h6M16 12h6", "M8 12a4 4 0 1 1 8 0 4 4 0 0 1-8 0Z", "M12 4v4M12 16v4"],
  "sat-small": ["M9 9h6v6H9z", "M2 10v4M22 10v4", "M4 12H9M15 12h5"],
  "sat-medium": ["M8 8h8v8H8z", "M1 9v6M23 9v6", "M3 12H8M16 12h5"],
  "sat-large": ["M7 7h10v10H7z", "M0 8v8M24 8v8", "M2 12H7M17 12h5", "M9 9v6M15 9v6"],
  "sat-special": ["M9 9h6v6H9z", "M2 10v4M22 10v4", "M4 12H9M15 12h5", "M18 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z"],
};

const CATEGORY_ICON: Record<string, keyof typeof PATHS> = {
  "mechanical-gse": "crate",
  "storage-handling-gse": "crate",
  "electrical-gse": "gauge",
  "test-solutions": "gauge",
  "sun-sensor": "sensor",
  "earth-horizon-sensor": "sensor",
  "star-tracker": "star",
  "acs-acds-system": "target",
  magnetometer: "magnet",
  magnetorquer: "magnet",
  "reaction-wheel": "wheel",
  cmg: "wheel",
  "imu-iru": "cube",
  "gnss-gps-receiver": "signal",
  "on-board-computer": "chip",
  "avionics-package": "chip",
  processor: "chip",
  "atomic-clock": "clock",
  memory: "memory",
  "wire-antenna": "antenna-wire",
  "microstrip-antenna": "dish",
  "aperture-antenna": "dish",
  "reflector-antenna": "dish",
  "optical-comm": "beam",
  sdr: "signal",
  transceiver: "signal",
  transmitter: "signal",
  transponder: "signal",
  receiver: "signal",
  "cubesat-structure": "cube-frame",
  "cubesat-dispenser": "drawer",
  mechanism: "hinge",
  "launch-adapter": "ring",
  "camera-imager": "camera",
  "special-payload": "spark",
  "eps-pcdu": "circuit",
  "secondary-battery": "battery",
  "primary-battery": "battery",
  "solar-panel": "panel",
  "solar-cell": "cell",
  rps: "atom",
  "cold-gas-thruster": "thruster",
  "cold-gas-system": "thruster",
  "monopropellant-thruster": "thruster",
  "monopropellant-system": "thruster",
  "bipropellant-thruster": "thruster",
  "bipropellant-system": "thruster",
  "electric-propulsion-thruster": "thruster",
  "electric-propulsion-system": "thruster",
  "thruster-gimbal": "gimbal",
  tank: "tank",
  valve: "valve",
  "cubesat-platform": "sat-small",
  "smallsat-platform": "sat-small",
  "mediumsat-platform": "sat-medium",
  "largesat-platform": "sat-large",
  "special-platform": "sat-special",
};

const SUBSYSTEM_ICON: Record<string, keyof typeof PATHS> = {
  gse: "crate",
  adcs: "target",
  cdh: "chip",
  comms: "signal",
  mechanical: "cube-frame",
  payload: "camera",
  power: "circuit",
  propulsion: "thruster",
  bus: "sat-medium",
};

function Icon({ iconKey, className }: { iconKey: keyof typeof PATHS; className?: string }) {
  const paths = PATHS[iconKey];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export default function CategoryIcon({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  return <Icon iconKey={CATEGORY_ICON[category] ?? "target"} className={className} />;
}

export function SubsystemIcon({
  subsystem,
  className,
}: {
  subsystem: string;
  className?: string;
}) {
  return <Icon iconKey={SUBSYSTEM_ICON[subsystem] ?? "target"} className={className} />;
}
