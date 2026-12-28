import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const productSchema = z.object({ productId: z.string().min(1) });

export type WishlistItem = {
  productId: string;
  name: string;
  price: number;
  image: string;
  stock: number;
  available: boolean;
};

async function buildWishlist(userId: string): Promise<{ items: WishlistItem[]; count: number }> {
  const wishlist = await prisma.wishlist.findUnique({
    where: { userId },
    include: {
      items: {
        orderBy: { createdAt: "desc" },
        select: {
          productId: true,
          product: {
            select: {
              id: true,
              name: true,
              price: true,
              stock: true,
              isActive: true,
              images: { orderBy: { position: "asc" }, take: 1, select: { url: true } },
            },
          },
        },
      },
    },
  });

  const items: WishlistItem[] = (wishlist?.items ?? [])
    .filter((item) => item.product.isActive)
    .map((item) => ({
      productId: item.productId,
      name: item.product.name,
      price: Number(item.product.price),
      image: item.product.images[0]?.url ?? "/images/products/placeholder.jpg",
      stock: item.product.stock,
      available: item.product.stock > 0,
    }));

  return { items, count: items.length };
}

/** GET /api/wishlist — the signed-in user's wishlist. */
export const GET = withAuth(async () => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Authentication required.", 401);
  return json(await buildWishlist(user.id));
});

/** POST /api/wishlist — add a product to the wishlist. */
export const POST = withAuth(async (request: Request) => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Authentication required.", 401);

  const body = await request.json().catch(() => null);
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "A productId is required.", 422);

  const product = await prisma.product.findUnique({ where: { id: parsed.data.productId } });
  if (!product || !product.isActive) return errorResponse("Product not found.", 404);

  let wishlist = await prisma.wishlist.findUnique({ where: { userId: user.id } });
  if (!wishlist) wishlist = await prisma.wishlist.create({ data: { userId: user.id } });

  try {
    await prisma.wishlistItem.create({ data: { wishlistId: wishlist.id, productId: product.id } });
  } catch (error) {
    if ((error as { code?: string })?.code !== "P2002") throw error;
  }

  return json(await buildWishlist(user.id));
});

/** DELETE /api/wishlist — remove a product from the wishlist. */
export const DELETE = withAuth(async (request: Request) => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Authentication required.", 401);

  const body = (await request.json().catch(() => null)) ?? null;
  const productId = body?.productId ?? new URL(request.url).searchParams.get("productId");
  if (typeof productId !== "string" || !productId) return errorResponse("A productId is required.", 422);

  const wishlist = await prisma.wishlist.findUnique({ where: { userId: user.id } });
  if (wishlist) {
    await prisma.wishlistItem.deleteMany({ where: { wishlistId: wishlist.id, productId } });
  }

  return json(await buildWishlist(user.id));
});