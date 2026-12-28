import { getSessionUser } from "@/lib/auth";
import { errorResponse, json, withHandler } from "@/lib/api";
import { prisma } from "@/lib/db";
import { resolveCart, toCartView } from "@/lib/cart";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/cart — current cart with server-side prices and stock. */
export const GET = withHandler(async () => {
  const user = await getSessionUser();
  const cartId = await resolveCart(user?.id ?? null);
  return json(await toCartView(cartId));
});

/** DELETE /api/cart — clears the current cart. */
export const DELETE = withHandler(async () => {
  const user = await getSessionUser();
  const cartId = await resolveCart(user?.id ?? null);
  await prisma.cartItem.deleteMany({ where: { cartId } });
  return json(await toCartView(cartId));
});