import { errorResponse, json, withHandler } from "@/lib/api";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { resolveCart, toCartView } from "@/lib/cart";
import { cartItemInputSchema, updateCartItemSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = withHandler(async (request: Request) => {
  const body = await request.json().catch(() => null);
  const parsed = cartItemInputSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid cart item.", 422);

  const { productId, quantity } = parsed.data;
  const user = await getSessionUser();

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product || !product.isActive) return errorResponse("Product not found.", 404);
  if (product.stock <= 0) return errorResponse("This product is out of stock.", 409);

  const cartId = await resolveCart(user?.id ?? null);
  const existing = await prisma.cartItem.findUnique({
    where: { cartId_productId: { cartId, productId } },
    select: { id: true, quantity: true },
  });

  const existingQuantity = existing?.quantity ?? 0;
  const nextQuantity = existingQuantity + quantity;
  if (nextQuantity > product.stock) {
    return errorResponse(`Only ${product.stock} available in stock.`, 409);
  }

  if (existing) {
    await prisma.cartItem.update({ where: { id: existing.id }, data: { quantity: nextQuantity } });
  } else {
    await prisma.cartItem.create({ data: { cartId, productId, quantity } });
  }

  return json(await toCartView(cartId));
});

export const PATCH = withHandler(async (request: Request) => {
  const body = await request.json().catch(() => null);
  const parsed = updateCartItemSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid quantity.", 422);

  const { productId, quantity } = parsed.data;
  const user = await getSessionUser();
  const cartId = await resolveCart(user?.id ?? null);

  const existing = await prisma.cartItem.findUnique({
    where: { cartId_productId: { cartId, productId } },
    include: { product: { select: { stock: true, isActive: true } } },
  });
  if (!existing) return errorResponse("Item is not in your cart.", 404);

  if (quantity <= 0) {
    await prisma.cartItem.delete({ where: { id: existing.id } });
    return json(await toCartView(cartId));
  }

  if (!existing.product.isActive) return errorResponse("This product is no longer available.", 409);
  if (quantity > existing.product.stock) {
    return errorResponse(`Only ${existing.product.stock} available in stock.`, 409);
  }

  await prisma.cartItem.update({ where: { id: existing.id }, data: { quantity } });
  return json(await toCartView(cartId));
});

export const DELETE = withHandler(async (request: Request) => {
  const body = (await request.json().catch(() => null)) ?? null;
  const productId = body?.productId ?? new URL(request.url).searchParams.get("productId");
  if (typeof productId !== "string" || productId.length === 0) {
    return errorResponse("A productId is required.", 422);
  }

  const user = await getSessionUser();
  const cartId = await resolveCart(user?.id ?? null);
  await prisma.cartItem.deleteMany({ where: { cartId, productId } });
  return json(await toCartView(cartId));
});
