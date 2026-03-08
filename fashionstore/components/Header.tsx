"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

const NAV = [
  { label: "Women", href: "/category/kurtas", children: [
    { label: "Kurtas", href: "/category/kurtas" },
    { label: "Lehengas", href: "/category/lehengas" },
    { label: "Sarees", href: "/category/sarees" },
    { label: "Indo Western", href: "/category/indo-western" },
  ]},
  { label: "Men", href: "/category/men" },
  { label: "Kids", href: "/category/kids" },
  { label: "All", href: "/category/all" },
];

export function Header() {
  const pathname = usePathname();
  const { state, toggleCart, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const count = state.items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="font-heading text-xl font-semibold text-neutral-850 focus-ring rounded">
          Indya
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => "children" in item && item.children && setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              {"children" in item && item.children ? (
                <>
                  <button
                    type="button"
                    className="rounded px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 focus-ring"
                    aria-expanded={openDropdown === item.label}
                    aria-haspopup="true"
                  >
                    {item.label}
                  </button>
                  {openDropdown === item.label && (
                    <div
                      className="absolute left-0 top-full mt-0 min-w-[180px] rounded-md border border-neutral-200 bg-white py-2 shadow-lg"
                      role="menu"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 focus-ring rounded mx-1"
                          role="menuitem"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={item.href}
                  className={`rounded px-3 py-2 text-sm font-medium focus-ring ${
                    pathname === item.href ? "text-accent" : "text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="rounded p-2 text-neutral-600 hover:bg-neutral-100 focus-ring"
            aria-label="Search"
          >
            <SearchIcon />
          </Link>
          <button
            type="button"
            onClick={toggleCart}
            className="relative rounded p-2 text-neutral-600 hover:bg-neutral-100 focus-ring"
            aria-label={`Cart, ${count} items`}
          >
            <CartIcon />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-white">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded p-2 text-neutral-600 hover:bg-neutral-100 focus-ring md:hidden"
            aria-expanded={mobileOpen}
            aria-label="Menu"
          >
            <MenuIcon open={mobileOpen} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden" role="dialog" aria-label="Mobile menu">
          <div className="flex flex-col gap-1">
            {NAV.map((item) =>
              "children" in item && item.children ? (
                <div key={item.label}>
                  <span className="px-3 py-2 text-xs font-semibold uppercase text-neutral-500">{item.label}</span>
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded py-2 pl-6 text-neutral-700 focus-ring"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded py-2 px-3 text-neutral-700 focus-ring"
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  ) : (
    <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}
