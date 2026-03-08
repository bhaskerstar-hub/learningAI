import { notFound } from "next/navigation";
import Link from "next/link";
import { getCategoryBySlug, getProductsByCategory, getAllCategories } from "@/lib/sanity";
import { ProductGrid } from "@/components/ProductGrid";
import { CategoryFilters } from "@/components/CategoryFilters";

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return [{ slug: "all" }, ...categories.map((c) => ({ slug: c.slug }))];
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string; min?: string; max?: string }>;
}) {
  const { slug } = await params;
  const { sort, min, max } = await searchParams;

  const [category, allCategories] = await Promise.all([
    slug === "all" ? Promise.resolve(null) : getCategoryBySlug(slug),
    getAllCategories(),
  ]);

  if (slug !== "all" && !category) notFound();

  const products = await getProductsByCategory(slug, {
    sort: sort ?? "new",
    minPrice: min ? Number(min) : undefined,
    maxPrice: max ? Number(max) : undefined,
  });

  const title = slug === "all" ? "All products" : category?.name ?? "Category";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-neutral-500" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1">
          <li><Link href="/" className="hover:text-accent focus-ring rounded">Home</Link></li>
          <li aria-hidden>/</li>
          <li className="text-neutral-850">{title}</li>
        </ol>
      </nav>

      <h1 className="font-heading text-3xl font-semibold tracking-tight">{title}</h1>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row">
        <aside className="lg:w-56 shrink-0">
          <CategoryFilters categories={allCategories} currentSlug={slug} />
        </aside>
        <div className="min-w-0 flex-1">
          <ProductGrid products={products} slug={slug} sort={sort} />
        </div>
      </div>
    </div>
  );
}
