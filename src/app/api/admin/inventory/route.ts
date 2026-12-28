import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/admin/inventory?productId=... — inventory overview for admins. */
export const GET = withAuth(async (request: Request) => {
  const url = new URL(request.url);
  const productId = url.searchParams.get("productId");

  const where = productId ? { productId } : {};
  const variants = await prisma.productVariant.findMany({
    where,
    orderBy: { sku: "asc" },
    select: {
      id: true,
      sku: true,
      size: true,
      color: true,
      priceDelta: true,
      stock: true,
      product: { select: { id: true, name: true, slug: true, price: true } },
    },
  });

  const products = await prisma.product.findMany({
    where: productId ? { id: productId } : {},
    orderBy: { name: "asc" },
    select: {
      id: true,
      slug: true,
      name: true,
      price: true,
      stock: true,
      isActive: true,
      _count: { select: { variants: true } },
    },
  });

  return json({
    products: products.map((product) => ({
      ...product,
      price: Number(product.price),
      variants: variants.filter((variant) => variant.product.id === product.id).map((variant) => ({
        id: variant.id,
        sku: variant.sku,
        size: variant.size,
        color: variant.color,
        priceDelta: Number(variant.priceDelta),
        stock: variant.stock,
      })),
    })),
  });
});