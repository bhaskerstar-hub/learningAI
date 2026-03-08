import Link from "next/link";

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-heading text-2xl font-semibold">Search</h1>
      <p className="mt-2 text-neutral-600">
        Search will be available in a future update. Use the category links to browse products.
      </p>
      <Link
        href="/category/all"
        className="mt-4 inline-block text-accent hover:underline focus-ring rounded"
      >
        View all products
      </Link>
    </div>
  );
}
