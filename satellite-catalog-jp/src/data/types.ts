export type SubsystemSlug =
  | "gse"
  | "adcs"
  | "cdh"
  | "comms"
  | "mechanical"
  | "payload"
  | "power"
  | "propulsion"
  | "bus";

export interface Subsystem {
  code: string;
  slug: SubsystemSlug;
  name: string;
  nameEn: string;
  shortName: string;
  description: string;
}

export interface Category {
  slug: string;
  subsystem: SubsystemSlug;
  nameEn: string;
  nameJa: string;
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
  serviceOnly?: boolean;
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
