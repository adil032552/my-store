import { getSessionUser } from "@/lib/auth";
import { errorResponse, json, withHandler } from "@/lib/api";
import { prisma } from "@/lib/db";
import { ORDER_SELECT, serializeOrder } from "@/lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/orders/[id] — owner (or admin) only; other users get 404. */
export const GET = withHandler(async (_request: Request, context: any) => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Authentication required.", 401);
  const orderId = context.params?.id;
  if (typeof orderId !== "string" || orderId.length === 0) return errorResponse("Order id is required.", 422);

  const order = await prisma.order.findUnique({ where: { id: orderId }, select: ORDER_SELECT });
  if (!order) return errorResponse("Order not found.", 404);

  if (user.role !== "ADMIN" && order.userId !== user.id) return errorResponse("Order not found.", 404);

  return json({ order: serializeOrder(order) });
});

/** PATCH /api/orders/[id]/cancel — owner may cancel while pending/confirmed. */
export const PATCH = withHandler(async (request: Request, context: any) => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Authentication required.", 401);
  const orderId = context.params?.id;
  if (typeof orderId !== "string" || orderId.length === 0) return errorResponse("Order id is required.", 422);

  const body = (await request.json().catch(() => null)) ?? null;
  const action = body?.action ?? "cancel";

  const order = await prisma.order.findUnique({ where: { id: orderId }, select: { id: true, userId: true, status: true } });
  if (!order) return errorResponse("Order not found.", 404);
  if (user.role !== "ADMIN" && order.userId !== user.id) return errorResponse("Order not found.", 404);

  const cancellable = ["PENDING", "CONFIRMED"];
  if (!cancellable.includes(order.status)) return errorResponse("This order can no longer be cancelled.", 409);
  if (action === "cancel") {
    const updated = await prisma.order.update({
      where: { id: order.id },
      data: { status: "CANCELLED" },
      select: ORDER_SELECT,
    });
    // Return stock for cancelled orders.
    for (const item of updated.items) {
      if (item.productId) {
        await prisma.product.update({
          where: { id: item.productId },
          data: { stock: { increment: item.quantity } },
        });
      }
    }
    return json({ order: serializeOrder(updated) });
  }

  return errorResponse("Unsupported action.", 400);
});