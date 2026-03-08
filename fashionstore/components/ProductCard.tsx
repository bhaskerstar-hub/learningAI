"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const imageSrc = product.images?.[0] || "https://placehold.co/600x800/f5e6dc/b4532a?text=Product";

  function handleAddToBag(e: React.MouseEvent) {
    e.preventDefault();
    addItem({
      _id: product._id,
      name: product.name,
      slug: product.slug,
      price: product.price,
      image: product.images?.[0],
    });
    openCart();
  }

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm transition hover:border-neutral-300 hover:shadow-md focus-ring"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-cover transition group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-heading font-medium text-neutral-850 group-hover:text-accent">{product.name}</h3>
        <p className="mt-1 text-lg font-semibold text-neutral-700">₹{product.price.toLocaleString("en-IN")}</p>
        <button
          type="button"
          onClick={handleAddToBag}
          className="mt-3 w-full rounded-md border border-accent bg-white py-2 text-sm font-medium text-accent transition hover:bg-accent hover:text-white focus-ring"
        >
          Add to bag
        </button>
      </div>
    </Link>
  );
}
