import { NextResponse } from "next/server";

import { getSessionUser } from "@/lib/auth";
import { errorResponse, json, withHandler } from "@/lib/api";
import { parseListQuery, serializeProduct } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { getSessionUser as session } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = withHandler(async (request: Request) => {
  const url = new URL(request.url);
  const filters = parseListQuery(url);

  const where = {
    isActive: true,
    ...(filters.category ? { category: { slug: filters.category } } : {}),
    ...(filters.q
      ? {
          OR: [
            { name: { contains: filters.q, mode: "insensitive" as any } },
            { description: { contains: filters.q, mode: "insensitive" as any } },
            { shortDescription: { contains: filters.q, mode: "insensitive" as any } },
            { brand: { contains: filters.q, mode: "insensitive" as any } },
          ],
        }
      : {}),
    ...(filters.minPrice !== undefined ? { price: { gte: filters.minPrice } } : {}),
    ...(filters.maxPrice !== undefined ? { price: { lte: filters.maxPrice } } : {}),
  };

  const orderBy: Record<string, "asc" | "desc"> =
    filters.sort === "featured"
      ? { isFeatured: "desc" }
      : filters.sort === "newest"
      ? { createdAt: "desc" }
      : filters.sort === "price-asc"
      ? { price: "asc" }
      : filters.sort === "price-desc"
      ? { price: "desc" }
      : filters.sort === "rating"
      ? { rating: "desc" }
      : filters.sort === "best-seller"
      ? { isBestSeller: "desc" }
      : { createdAt: "desc" };

  const [items, total] = await prisma.$transaction([
    prisma.product.findMany({
      where,
      orderBy,
      skip: (filters.page - 1) * filters.limit,
      take: filters.limit,
      select: {
        id: true,
        slug: true,
        name: true,
        description: true,
        shortDescription: true,
        price: true,
        originalPrice: true,
        stock: true,
        rating: true,
        reviewCount: true,
        isFeatured: true,
        isBestSeller: true,
        images: { orderBy: { position: "asc" }, take: 1, select: { url: true, altText: true, position: true } },
        category: { select: { slug: true, name: true } },
      },
    }),
    prisma.product.count({ where }),
  ]);

  return json({
    items: items.map((item) => serializeProduct(item as any)),
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / filters.limit)),
    },
  });
});

// Kept for compatibility with the previous client code that reads /api/products.
export const GET_ALL = GET;

export const POST = withHandler(async (request: Request) => {
  // Product creation is admin-only; the admin API handles it.
  return errorResponse("Use /api/admin/products for product creation.", 405);
});
