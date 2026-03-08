import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug } from "@/lib/sanity";
import { ProductGallery } from "@/components/ProductGallery";
import { AddToBagButton } from "@/components/AddToBagButton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product" };
  return { title: `${product.name} | Indya` };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-neutral-500" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1">
          <li><Link href="/" className="hover:text-accent focus-ring rounded">Home</Link></li>
          <li aria-hidden>/</li>
          {product.category && (
            <>
              <li><Link href={`/category/${product.category.slug}`} className="hover:text-accent focus-ring rounded">{product.category.name}</Link></li>
              <li aria-hidden>/</li>
            </>
          )}
          <li className="text-neutral-850">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            {product.name}
          </h1>
          <p className="mt-2 text-2xl font-semibold text-neutral-700">
            ₹{product.price.toLocaleString("en-IN")}
          </p>
          {product.description && (
            <p className="mt-4 text-neutral-600">{product.description}</p>
          )}
          <AddToBagButton product={product} />
          <p className="mt-4 text-sm text-neutral-500">
            Checkout is coming soon. Add to bag to save items.
          </p>
        </div>
      </div>
    </div>
  );
}
