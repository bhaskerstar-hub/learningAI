import type { Category, Product } from "./types";

const SANITY_PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const SANITY_DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

// Mock data when Sanity is not configured
const MOCK_CATEGORIES: Category[] = [
  { _id: "1", name: "Kurtas", slug: "kurtas", featured: true },
  { _id: "2", name: "Lehengas", slug: "lehengas", featured: true },
  { _id: "3", name: "Sarees", slug: "sarees", featured: true },
  { _id: "4", name: "Indo Western", slug: "indo-western", featured: true },
  { _id: "5", name: "Men", slug: "men", featured: true },
  { _id: "6", name: "Kids", slug: "kids", featured: true },
];

const MOCK_PRODUCTS: Product[] = [
  {
    _id: "p1",
    name: "Embroidered A-Line Kurta",
    slug: "embroidered-a-line-kurta",
    price: 2499,
    images: ["https://placehold.co/600x800/f5e6dc/b4532a?text=Kurta+1"],
    categoryRef: "1",
    featured: true,
  },
  {
    _id: "p2",
    name: "Floral Printed Lehenga",
    slug: "floral-printed-lehenga",
    price: 4999,
    images: ["https://placehold.co/600x800/f5e6dc/b4532a?text=Lehenga+1"],
    categoryRef: "2",
    featured: true,
  },
  {
    _id: "p3",
    name: "Silk Pre-Draped Saree",
    slug: "silk-pre-draped-saree",
    price: 3599,
    images: ["https://placehold.co/600x800/f5e6dc/b4532a?text=Saree+1"],
    categoryRef: "3",
    featured: true,
  },
  {
    _id: "p4",
    name: "Cape Style Indo Western Set",
    slug: "cape-style-indo-western-set",
    price: 3299,
    images: ["https://placehold.co/600x800/f5e6dc/b4532a?text=Indo+1"],
    categoryRef: "4",
    featured: true,
  },
  {
    _id: "p5",
    name: "Men's Cotton Kurta",
    slug: "mens-cotton-kurta",
    price: 1899,
    images: ["https://placehold.co/600x800/f5e6dc/b4532a?text=Men+1"],
    categoryRef: "5",
    featured: true,
  },
  {
    _id: "p6",
    name: "Girls Sharara Set",
    slug: "girls-sharara-set",
    price: 1599,
    images: ["https://placehold.co/600x800/f5e6dc/b4532a?text=Kids+1"],
    categoryRef: "6",
    featured: true,
  },
];

async function fetchFromSanity<T>(query: string, params?: Record<string, string | number>): Promise<T> {
  if (!SANITY_PROJECT_ID) return [] as T;
  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${SANITY_DATASET}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) return [] as T;
  const json = await res.json();
  return json?.result ?? ([] as T);
}

export async function getFeaturedCategories(): Promise<Category[]> {
  if (!SANITY_PROJECT_ID) return MOCK_CATEGORIES;
  const result = await fetchFromSanity<Category[]>(
    `*[_type == "category" && featured == true]{ _id, name, "slug": slug.current, description, "image": image.asset->url, featured }`
  );
  return result.length ? result : MOCK_CATEGORIES;
}

export async function getAllCategories(): Promise<Category[]> {
  if (!SANITY_PROJECT_ID) return MOCK_CATEGORIES;
  const result = await fetchFromSanity<Category[]>(
    `*[_type == "category"]{ _id, name, "slug": slug.current, description, "image": image.asset->url, featured }`
  );
  return result.length ? result : MOCK_CATEGORIES;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const all = await getAllCategories();
  return all.find((c) => c.slug === slug) ?? null;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  if (!SANITY_PROJECT_ID) return MOCK_PRODUCTS;
  const result = await fetchFromSanity<Product[]>(
    `*[_type == "product" && featured == true]{ _id, name, "slug": slug.current, price, "images": images[].asset->url, description, "categoryRef": category->_id, featured }`
  );
  return result.length ? result : MOCK_PRODUCTS;
}

export async function getProductsByCategory(
  categorySlug: string,
  options?: { minPrice?: number; maxPrice?: number; sort?: string }
): Promise<Product[]> {
  if (!SANITY_PROJECT_ID) {
    const bySlug = MOCK_PRODUCTS.filter((p) => {
      const cat = MOCK_CATEGORIES.find((c) => c._id === p.categoryRef);
      return cat?.slug === categorySlug || categorySlug === "all";
    });
    let out = [...bySlug];
    if (options?.minPrice != null) out = out.filter((p) => p.price >= options.minPrice!);
    if (options?.maxPrice != null) out = out.filter((p) => p.price <= options.maxPrice!);
    if (options?.sort === "price-asc") out.sort((a, b) => a.price - b.price);
    if (options?.sort === "price-desc") out.sort((a, b) => b.price - a.price);
    return out;
  }
  const catFilter = categorySlug === "all" ? "" : `&& category->slug.current == $slug`;
  const sortClause =
    options?.sort === "price-asc"
      ? "| order(price asc)"
      : options?.sort === "price-desc"
        ? "| order(price desc)"
        : "| order(_createdAt desc)";
  const query = `*[_type == "product" ${catFilter}]${sortClause}{ _id, name, "slug": slug.current, price, "images": images[].asset->url, description, "categoryRef": category->_id }`;
  return fetchFromSanity<Product[]>(query, { slug: categorySlug });
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!SANITY_PROJECT_ID) {
    const p = MOCK_PRODUCTS.find((x) => x.slug === slug);
    if (!p) return null;
    const category = MOCK_CATEGORIES.find((c) => c._id === p.categoryRef);
    return { ...p, category };
  }
  const result = await fetchFromSanity<Product | Product[]>(
    `*[_type == "product" && slug.current == $slug][0]{ _id, name, "slug": slug.current, price, "images": images[].asset->url, description, "category": category->{ _id, name, "slug": slug.current }, "categoryRef": category->_id }`,
    { slug }
  );
  const product = Array.isArray(result) ? result[0] : result;
  return product ?? null;
}
