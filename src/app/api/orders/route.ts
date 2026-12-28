import { getSessionUser, requireAdmin } from "@/lib/auth";
import { errorResponse, json, withHandler } from "@/lib/api";
import { prisma } from "@/lib/db";
import { createOrderRecord, serializeOrder, ORDER_SELECT } from "@/lib/orders";
import { resolveCart, toCartView } from "@/lib/cart";
import { checkoutSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/orders — creates an order from the caller's cart.
 *
 * Prices and stock are read from the database; the client only sends product
 * ids and quantities, never prices. Cash on Delivery and Bank Transfer both
 * start as PENDING — an order is never marked paid without a provider confirmation.
 */
export const POST = withHandler(async (request: Request) => {
  const body = await request.json().catch(() => null);
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid checkout data.", 422);

  const input = parsed.data;
  const user = await getSessionUser();
  if (!user) return errorResponse("Authentication required.", 401);

  const cartId = await resolveCart(user?.id ?? null);
  const cart = await toCartView(cartId);
  if (cart.items.length === 0) return errorResponse("Your cart is empty.", 422);

  const requested = new Map<string, number>();
  for (const line of input.items) {
    requested.set(line.productId, (requested.get(line.productId) ?? 0) + line.quantity);
  }

  // If the client sent items, compare them with the cart so stale payloads fail.
  if (input.items.length > 0) {
    const cartMap = new Map(cart.items.map((item) => [item.productId, item.quantity]));
    for (const [productId, quantity] of requested) {
      if ((cartMap.get(productId) ?? 0) !== quantity) {
        return errorResponse("Your cart changed. Please review it before checkout.", 409);
      }
    }
  } else {
    input.items = cart.items.map((item) => ({ productId: item.productId, quantity: item.quantity }));
  }

  const created = await createOrderRecord({
    userId: user?.id ?? null,
    email: input.email.toLowerCase(),
    phone: input.phone,
    fullName: input.name,
    address1: input.address1,
    address2: input.address2,
    city: input.city,
    province: input.province,
    postalCode: input.postalCode,
    country: input.country,
    notes: input.notes,
    paymentMethod: input.paymentMethod,
    items: [...requested.entries()].map(([productId, quantity]) => ({ productId, quantity })),
  });

  const order = await prisma.order.findUniqueOrThrow({
    where: { id: created.id },
    select: ORDER_SELECT,
  });

  // The order is paid for: drop the cart for this user/session.
  await prisma.cartItem.deleteMany({ where: { cartId } });

  return json({ order: serializeOrder(order) }, 201);
});

/** GET /api/orders — the current user's order history (admins see all). */
export const GET = withHandler(async () => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Authentication required.", 401);
  if (user.role !== "ADMIN") {
    const orders = await prisma.order.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 50,
      select: ORDER_SELECT,
    });
    return json({ orders: orders.map(serializeOrder) });
  }

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    select: ORDER_SELECT,
  });
  return json({ orders: orders.map(serializeOrder) });
});

export { requireAdmin };