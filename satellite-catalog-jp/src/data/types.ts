export type SubsystemSlug =
  | "adcs"
  | "cdh"
  | "comms"
  | "power"
  | "propulsion"
  | "structures"
  | "bus"
  | "ground";

export interface Subsystem {
  slug: SubsystemSlug;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export interface Company {
  slug: string;
  name: string;
  country: string;
  hq: string;
  founded: string;
  subsystems: SubsystemSlug[];
  summary: string;
  description: string;
  website: string;
  tags: string[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  companySlug: string;
  subsystem: SubsystemSlug;
  category: string;
  summary: string;
  description: string;
  specs: ProductSpec[];
  applications: string[];
  tags: string[];
}
