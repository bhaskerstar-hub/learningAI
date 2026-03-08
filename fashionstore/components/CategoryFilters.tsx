"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { Category } from "@/lib/types";

export function CategoryFilters({
  categories,
  currentSlug,
}: {
  categories: Category[];
  currentSlug: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function updateSort(sort: string) {
    const u = new URLSearchParams(searchParams.toString());
    u.set("sort", sort);
    router.push(`/category/${currentSlug}?${u.toString()}`);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Categories</h2>
        <ul className="mt-2 space-y-1">
          <li>
            <Link
              href="/category/all"
              className={`block rounded py-1.5 px-2 text-sm focus-ring ${currentSlug === "all" ? "font-medium text-accent" : "text-neutral-600 hover:text-accent"}`}
            >
              All
            </Link>
          </li>
          {categories.map((cat) => (
            <li key={cat._id}>
              <Link
                href={`/category/${cat.slug}`}
                className={`block rounded py-1.5 px-2 text-sm focus-ring ${currentSlug === cat.slug ? "font-medium text-accent" : "text-neutral-600 hover:text-accent"}`}
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Sort</h2>
        <select
          defaultValue={searchParams.get("sort") ?? "new"}
          onChange={(e) => updateSort(e.target.value)}
          className="mt-2 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-accent focus:ring-1 focus:ring-accent focus-ring"
          aria-label="Sort by"
        >
          <option value="new">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}
