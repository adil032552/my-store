import "server-only";

import { AuthError, getSessionUser, requireAdmin } from "@/lib/auth";
import { ValidationError } from "@/lib/api";
import { prisma } from "@/lib/db";
import { z } from "zod";

const productListQuerySchema = z.object({
  q: z.string().trim().max(120).optional(),
  category: z.string().trim().max(80).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  sort: z.enum(["featured", "newest", "price-asc", "price-desc", "rating", "best-seller"]).default("featured"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(48).default(12),
});

export function parseListQuery(url: URL) {
  const raw: Record<string, string | undefined> = {};
  url.searchParams.forEach((value, key) => {
    if (key.startsWith("search:")) return;
    if (raw[key] === undefined) raw[key] = value;
  });
  const parsed = productListQuerySchema.safeParse(raw);
  if (!parsed.success) {
    throw new ValidationError(parsed.error.issues[0]?.message ?? "Invalid query parameters.", 400);
  }
  return parsed.data;
}

export type StoreProduct = {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string | null;
  price: number;
  originalPrice: number | null;
  discountPercent: number;
  category: string;
  image: string;
  images: { url: string; altText: string | null; position: number }[];
  rating: number;
  reviewCount: number;
  stock: number;
  isFeatured: boolean;
  isBestSeller: boolean;
};

export function serializeProduct(product: {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string | null;
  price: { toString(): string };
  originalPrice: { toString(): string } | null;
  stock: number;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  images: { url: string; altText: string | null; position: number }[];
  category: { slug: string; name: string };
}): StoreProduct {
  const price = Number(product.price);
  const original = product.originalPrice ? Number(product.originalPrice) : null;
  const discountPercent = original && original > price ? Math.round(((original - price) / original) * 100) : 0;
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    shortDescription: product.shortDescription,
    price,
    originalPrice: original,
    discountPercent,
    stock: product.stock,
    rating: product.rating,
    reviewCount: product.reviewCount,
    isFeatured: product.isFeatured,
    isBestSeller: product.isBestSeller,
    image: product.images[0]?.url ?? "/images/products/placeholder.jpg",
    images: product.images.map((image) => ({ url: image.url, altText: image.altText, position: image.position })),
    category: product.category.name,
  };
}

export { AuthError, getSessionUser, requireAdmin };