import Link from "next/link";
import { Company } from "@/data/types";
import { getSubsystem } from "@/data/subsystems";

export default function CompanyCard({ company }: { company: Company }) {
  return (
    <Link
      href={`/companies/${company.slug}`}
      className="group flex flex-col rounded-lg border border-slate-800 bg-slate-900/60 p-5 transition-colors hover:border-sky-600 hover:bg-slate-900"
    >
      <h3 className="text-lg font-semibold text-white group-hover:text-sky-300">{company.name}</h3>
      <p className="mt-1 text-sm text-slate-400">
        {company.country} ・ {company.hq}
      </p>
      <p className="mt-3 text-sm leading-6 text-slate-300 line-clamp-3">{company.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {company.subsystems.map((slug) => {
          const s = getSubsystem(slug);
          if (!s) return null;
          return (
            <span key={slug} className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
              {s.icon} {s.shortName}
            </span>
          );
        })}
      </div>
    </Link>
  );
}
