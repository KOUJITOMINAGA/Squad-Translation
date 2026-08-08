import Link from "next/link";
import { Product } from "@/data/types";
import { getCompany } from "@/data/companies";
import { getCategory } from "@/data/categories";
import CategoryIcon from "./CategoryIcon";

export default function ProductCard({ product }: { product: Product }) {
  const company = getCompany(product.companySlug);
  const category = getCategory(product.category);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-slate-400 hover:shadow-sm"
    >
      <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
        <CategoryIcon category={product.category} className="h-4 w-4 text-slate-400" />
        <span>{category?.nameJa ?? product.category}</span>
      </div>
      <h3 className="mt-2 text-lg font-semibold text-slate-900 group-hover:text-slate-950">
        {product.name}
      </h3>
      <p className="mt-1 text-sm text-slate-500">{company?.name}</p>
      <p className="mt-3 text-sm leading-6 text-slate-600 line-clamp-3">{product.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {product.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
