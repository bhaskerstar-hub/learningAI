import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/lib/types";

export function ProductGrid({
  products,
  slug,
  sort,
}: {
  products: Product[];
  slug: string;
  sort?: string;
}) {
  if (products.length === 0) {
    return (
      <p className="py-12 text-center text-neutral-500">
        No products in this category yet. Check back soon.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
