import Link from "next/link";
import { Company } from "@/data/types";
import { getSubsystem } from "@/data/subsystems";

export default function VendorCard({ company }: { company: Company }) {
  return (
    <Link
      href={`/vendors/${company.slug}`}
      className="group flex flex-col rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-slate-400 hover:shadow-sm"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-slate-950">{company.name}</h3>
        {company.serviceOnly && (
          <span className="shrink-0 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
            サービス
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-slate-500">
        {company.country} ・ {company.hq}
      </p>
      <p className="mt-3 text-sm leading-6 text-slate-600 line-clamp-3">{company.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {company.subsystems.map((slug) => {
          const s = getSubsystem(slug);
          if (!s) return null;
          return (
            <span key={slug} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
              {s.shortName}
            </span>
          );
        })}
      </div>
    </Link>
  );
}
