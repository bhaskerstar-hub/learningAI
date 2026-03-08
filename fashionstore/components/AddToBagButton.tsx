"use client";

import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/types";

export function AddToBagButton({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();

  function handleClick() {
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
    <button
      type="button"
      onClick={handleClick}
      className="mt-6 w-full rounded-md bg-accent py-3 font-medium text-white hover:bg-accent-dark focus-ring sm:w-auto sm:px-8"
    >
      Add to bag
    </button>
  );
}
