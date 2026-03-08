import Link from "next/link";
import { getFeaturedCategories, getFeaturedProducts } from "@/lib/sanity";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    getFeaturedCategories(),
    getFeaturedProducts(),
  ]);

  return (
    <>
      <section className="relative bg-neutral-850 text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            The Great Desi Fashion Takeover
          </h1>
          <p className="mt-4 max-w-xl text-lg text-neutral-300">
            Indian ethnic wear for every occasion. Kurtas, lehengas, sarees &mdash; all in one place.
          </p>
          <Link
            href="/category/kurtas"
            className="mt-8 inline-block rounded-md bg-accent px-6 py-3 font-medium text-white transition hover:bg-accent-dark focus-ring"
          >
            Shop now
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
          Shop by category
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => (
            <CategoryCard key={cat._id} category={cat} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            Featured products
          </h2>
          <Link
            href="/category/all"
            className="text-accent hover:underline focus-ring rounded"
          >
            View all
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
