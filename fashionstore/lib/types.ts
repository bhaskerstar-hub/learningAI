export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  featured?: boolean;
}

export interface ProductVariant {
  _id: string;
  name: string;
  sku?: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  images: string[];
  description?: string;
  category?: Category;
  categoryRef?: string;
  variants?: ProductVariant[];
  featured?: boolean;
}

export type SortOption = "new" | "price-asc" | "price-desc";
