import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { adminProductSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const patchSchema = adminProductSchema.partial().extend({
  slug: adminProductSchema.shape.slug.optional(),
});

type Context = { params: Promise<{ id: string }> };

/** GET /api/admin/products/[id] — single product with images and variants. */
export const GET = withAuth(async (_request: Request, _user, context: Context) => {
  const { id } = await context.params;

  const product = await prisma.product.findUnique({
    where: { id },
    select: {
      id: true,
      slug: true,
      name: true,
      description: true,
      shortDescription: true,
      brand: true,
      price: true,
      originalPrice: true,
      stock: true,
      rating: true,
      reviewCount: true,
      isFeatured: true,
      isBestSeller: true,
      isActive: true,
      categoryId: true,
      createdAt: true,
      images: { orderBy: { position: "asc" }, select: { id: true, url: true, altText: true, position: true } },
      variants: { orderBy: { sku: "asc" }, select: { id: true, sku: true, size: true, color: true, priceDelta: true, stock: true } },
    },
  });
  if (!product) return errorResponse("Product not found.", 404);

  return json({ product: { ...product, price: Number(product.price), originalPrice: product.originalPrice ? Number(product.originalPrice) : null } });
});

/** PATCH /api/admin/products/[id] — update a product (images/variants replaced wholesale). */
export const PATCH = withAuth(async (request: Request, _user, context: Context) => {
  const { id } = await context.params;

  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid product data.", 422);

  const data = parsed.data;
  if (data.slug) {
    const taken = await prisma.product.findFirst({ where: { slug: data.slug, id: { not: id } }, select: { id: true } });
    if (taken) return errorResponse("A product with this slug already exists.", 409);
  }

  if (data.categoryId) {
    const category = await prisma.category.findUnique({ where: { id: data.categoryId } });
    if (!category) return errorResponse("Category not found.", 422);
  }

  // Images and variants are replaced wholesale so the admin UI stays simple.
  const product = await prisma.product.update({
    where: { id },
    data: {
      ...(data.name !== undefined ? { name: data.name } : {}),
      ...(data.slug !== undefined ? { slug: data.slug } : {}),
      ...(data.description !== undefined ? { description: data.description } : {}),
      ...(data.shortDescription !== undefined ? { shortDescription: data.shortDescription } : {}),
      ...(data.brand !== undefined ? { brand: data.brand } : {}),
      ...(data.price !== undefined ? { price: data.price } : {}),
      ...(data.originalPrice !== undefined ? { originalPrice: data.originalPrice } : {}),
      ...(data.stock !== undefined ? { stock: data.stock } : {}),
      ...(data.rating !== undefined ? { rating: data.rating } : {}),
      ...(data.reviewCount !== undefined ? { reviewCount: data.reviewCount } : {}),
      ...(data.isFeatured !== undefined ? { isFeatured: data.isFeatured } : {}),
      ...(data.isBestSeller !== undefined ? { isBestSeller: data.isBestSeller } : {}),
      ...(data.isActive !== undefined ? { isActive: data.isActive } : {}),
      ...(data.categoryId !== undefined ? { categoryId: data.categoryId } : {}),
      ...(data.images !== undefined
        ? {
            deleteMany: {},
            create: data.images.map((image, index) => ({ url: image.url, altText: image.altText ?? null, position: image.position ?? index })),
          }
        : {}),
      ...(data.variants !== undefined
        ? {
            deleteMany: {},
            create: data.variants.map((variant) => ({
              sku: variant.sku,
              size: variant.size ?? null,
              color: variant.color ?? null,
              priceDelta: variant.priceDelta ?? 0,
              stock: variant.stock ?? data.stock ?? 0,
            })),
          }
        : {}),
    },
  });

  return json({
    product: {
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: Number(product.price),
      stock: product.stock,
      isActive: product.isActive,
    },
  });
});

/** DELETE /api/admin/products/[id] — hard delete only when never ordered; otherwise deactivate. */
export const DELETE = withAuth(async (_request: Request, _user, context: Context) => {
  const { id } = await context.params;

  const orderItems = await prisma.orderItem.count({ where: { productId: id } });
  if (orderItems > 0) {
    await prisma.product.update({ where: { id }, data: { isActive: false } });
    return json({ ok: true, deactivated: true, message: "Product appears in past orders, so it was deactivated instead of deleted." });
  }

  await prisma.product.delete({ where: { id } });
  return json({ ok: true, deactivated: false });
});