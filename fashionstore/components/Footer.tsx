import Link from "next/link";

const FOOTER_LINKS = [
  { label: "About Us", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Size Guide", href: "#" },
  { label: "Shipping & Returns", href: "#" },
  { label: "FAQs", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-heading text-lg font-semibold text-neutral-850 focus-ring rounded">
              Indya
            </Link>
            <p className="mt-2 text-sm text-neutral-600">
              Indian ethnic wear for every occasion. Easy to browse, easy to order.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Shop</h3>
            <ul className="mt-4 flex flex-col gap-2">
              <li><Link href="/category/kurtas" className="text-sm text-neutral-600 hover:text-accent focus-ring rounded">Kurtas</Link></li>
              <li><Link href="/category/lehengas" className="text-sm text-neutral-600 hover:text-accent focus-ring rounded">Lehengas</Link></li>
              <li><Link href="/category/sarees" className="text-sm text-neutral-600 hover:text-accent focus-ring rounded">Sarees</Link></li>
              <li><Link href="/category/all" className="text-sm text-neutral-600 hover:text-accent focus-ring rounded">View All</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Help</h3>
            <ul className="mt-4 flex flex-col gap-2">
              {FOOTER_LINKS.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-neutral-600 hover:text-accent focus-ring rounded">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">Newsletter</h3>
            <p className="mt-2 text-sm text-neutral-600">Get updates on new arrivals and offers.</p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                aria-label="Email for newsletter"
                className="flex-1 rounded border border-neutral-300 px-3 py-2 text-sm focus:border-accent focus:ring-1 focus:ring-accent focus-ring"
              />
              <button
                type="submit"
                className="rounded bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-dark focus-ring"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="mt-12 border-t border-neutral-200 pt-8 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} Indya. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
