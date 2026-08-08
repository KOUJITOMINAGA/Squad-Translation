import Link from "next/link";
import { Product } from "@/data/types";
import { getCompany } from "@/data/companies";
import { getSubsystem } from "@/data/subsystems";

export default function ProductCard({ product }: { product: Product }) {
  const company = getCompany(product.companySlug);
  const subsystem = getSubsystem(product.subsystem);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col rounded-lg border border-slate-800 bg-slate-900/60 p-5 transition-colors hover:border-sky-600 hover:bg-slate-900"
    >
      <div className="flex items-center gap-2 text-xs font-medium text-sky-400">
        <span aria-hidden>{subsystem?.icon}</span>
        <span>{product.category}</span>
      </div>
      <h3 className="mt-2 text-lg font-semibold text-white group-hover:text-sky-300">
        {product.name}
      </h3>
      <p className="mt-1 text-sm text-slate-400">{company?.name}</p>
      <p className="mt-3 text-sm leading-6 text-slate-300 line-clamp-3">{product.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {product.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-300">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
