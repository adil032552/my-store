import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { adminOrderStatusSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * PATCH /api/orders/[id]/status — admin only.
 *
 * Cancelling restores stock. Marking DELIVERED sets paymentStatus to PAID for
 * Cash on Delivery once the parcel is delivered; Bank Transfer stays pending
 * until an explicit provider/finance confirmation records it.
 */
export const PATCH = withAuth(
  async (request: Request, user, context: { params: Promise<{ id: string }> }) => {
    if (user.role !== "ADMIN") return errorResponse("Admin access required.", 403);

    const { id } = await context.params;

    const body = await request.json().catch(() => null);
    const parsed = adminOrderStatusSchema.safeParse(body);
    if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid status.", 422);

    const existing = await prisma.order.findUnique({
      where: { id },
      select: { id: true, status: true, paymentMethod: true, items: { select: { productId: true, quantity: true } } },
    });
    if (!existing) return errorResponse("Order not found.", 404);

    if (parsed.data.status === "CANCELLED" && existing.status !== "CANCELLED") {
      for (const item of existing.items) {
        if (item.productId) {
          await prisma.product.update({ where: { id: item.productId }, data: { stock: { increment: item.quantity } } });
        }
      }
    }

    const data: { status: any; paymentStatus?: "PAID" } = { status: parsed.data.status };
    if (parsed.data.status === "DELIVERED" && existing.paymentMethod === "CASH_ON_DELIVERY") {
      data.paymentStatus = "PAID";
    }

    const updated = await prisma.order.update({ where: { id }, data });
    return json({
      order: {
        id: updated.id,
        orderNumber: updated.orderNumber,
        status: updated.status,
        paymentStatus: updated.paymentStatus,
        total: Number(updated.total),
      },
    });
  }
);