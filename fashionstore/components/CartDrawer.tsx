"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export function CartDrawer() {
  const { state, closeCart, removeItem } = useCart();
  const { isOpen, items } = state;

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/40"
        aria-hidden
        onClick={closeCart}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-xl sm:w-[400px]"
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-4">
          <h2 className="font-heading text-lg font-semibold">Your bag</h2>
          <button
            type="button"
            onClick={closeCart}
            className="rounded p-2 text-neutral-500 hover:bg-neutral-100 focus-ring"
            aria-label="Close cart"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {items.length === 0 ? (
            <p className="text-neutral-500">Your bag is empty.</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={`${item._id}-${item.size ?? "default"}`} className="flex gap-4 border-b border-neutral-100 pb-4">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded bg-neutral-100">
                    {item.image ? (
                      <Image src={item.image} alt="" fill className="object-cover" />
                    ) : (
                      <span className="flex h-full items-center justify-center text-xs text-neutral-400">No image</span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeCart}
                      className="font-medium text-neutral-850 hover:text-accent focus-ring rounded"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm text-neutral-600">₹{item.price.toLocaleString("en-IN")} × {item.quantity}</p>
                    <button
                      type="button"
                      onClick={() => removeItem(item._id)}
                      className="mt-1 text-sm text-red-600 hover:underline focus-ring rounded"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t border-neutral-200 px-4 py-4">
          <div className="rounded-lg bg-neutral-50 px-4 py-3 text-sm text-neutral-600">
            <strong>Checkout coming soon.</strong> We’re preparing payments. Your bag is saved here.
          </div>
          {items.length > 0 && (
            <p className="mt-2 text-center text-sm text-neutral-500">
              Subtotal: ₹{items.reduce((acc, i) => acc + i.price * i.quantity, 0).toLocaleString("en-IN")}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
