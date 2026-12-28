import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { adminProductSchema } from "@/lib/validation";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const listQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  q: z.string().trim().max(120).optional(),
  category: z.string().trim().max(80).optional(),
  active: z.enum(["all", "active", "inactive"]).optional(),
});

/** GET /api/admin/products — paginated product list for admins. */
export const GET = withAuth(async (request: Request) => {
  const url = new URL(request.url);
  const parsed = listQuery.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid query.", 422);

  const { page, limit, q, category, active } = parsed.data;
  const where: Record<string, any> = {};
  if (active === "active") where.isActive = true;
  if (active === "inactive") where.isActive = false;
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
      { brand: { contains: q, mode: "insensitive" } },
    ];
  }
  if (category) where.category = { slug: category };

  const [items, total] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        slug: true,
        name: true,
        price: true,
        stock: true,
        isActive: true,
        isFeatured: true,
        isBestSeller: true,
        rating: true,
        category: { select: { id: true, slug: true, name: true } },
        _count: { select: { images: true, variants: true } },
      },
    }),
    prisma.product.count({ where }),
  ]);

  return json({
    items: items.map((product) => ({
      ...product,
      price: Number(product.price),
      category: product.category,
    })),
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  });
});

/** POST /api/admin/products — create a product with images and variants. */
export const POST = withAuth(async (request: Request) => {
  const body = await request.json().catch(() => null);
  const parsed = adminProductSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid product data.", 422);

  const data = parsed.data;

  const category = await prisma.category.findUnique({ where: { id: data.categoryId } });
  if (!category) return errorResponse("Category not found.", 422);

  const existing = await prisma.product.findUnique({ where: { slug: data.slug } });
  if (existing) return errorResponse("A product with this slug already exists.", 409);

  const created = await prisma.product.create({
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
      shortDescription: data.shortDescription ?? null,
      brand: data.brand ?? null,
      price: data.price,
      originalPrice: data.originalPrice ?? null,
      stock: data.stock,
      rating: data.rating,
      reviewCount: data.reviewCount,
      isFeatured: data.isFeatured ?? false,
      isBestSeller: data.isBestSeller ?? false,
      isActive: data.isActive ?? true,
      categoryId: category.id,
      images: data.images?.length
        ? { create: data.images.map((image, index) => ({ url: image.url, altText: image.altText ?? null, position: image.position ?? index })) }
        : undefined,
      variants: data.variants?.length
        ? {
            create: data.variants.map((variant) => ({
              sku: variant.sku,
              size: variant.size ?? null,
              color: variant.color ?? null,
              priceDelta: variant.priceDelta ?? 0,
              stock: variant.stock ?? data.stock,
            })),
          }
        : undefined,
    },
  });

  return json(
    {
      product: {
        id: created.id,
        slug: created.slug,
        name: created.name,
        price: Number(created.price),
        stock: created.stock,
        category: { id: category.id, slug: category.slug, name: category.name },
      },
    },
    201
  );
});