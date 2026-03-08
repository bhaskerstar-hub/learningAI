import Link from "next/link";
import Image from "next/image";
import type { Category } from "@/lib/types";

export function CategoryCard({ category }: { category: Category }) {
  const href = `/category/${category.slug}`;
  const imageSrc = category.image || `https://placehold.co/400x500/f5e6dc/b4532a?text=${encodeURIComponent(category.name)}`;

  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm transition hover:border-neutral-300 hover:shadow-md focus-ring"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-cover transition group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-heading font-semibold text-neutral-850 group-hover:text-accent">{category.name}</h3>
        {category.description && (
          <p className="mt-1 text-sm text-neutral-500 line-clamp-2">{category.description}</p>
        )}
      </div>
    </Link>
  );
}
