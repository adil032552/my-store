import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { adminOrderStatusSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

/** GET /api/admin/orders/[id] — detail view for admins. */
export const GET = withAuth(
  async (_request: Request, _user, context: Context) => {
    const { id } = await context.params;

    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: {
              select: { id: true, name: true, images: { take: 1, select: { url: true }, orderBy: { position: "asc" } } }
            }
          }
        }
      }
    });

    if (!order) return errorResponse("Order not found.", 404);

    return json({
      order: {
        ...order,
        subtotal: Number(order.subtotal),
        shippingFee: Number(order.shippingFee),
        discount: Number(order.discountTotal),
        total: Number(order.total),
        items: order.items.map(item => ({
          ...item,
          price: Number(item.unitPrice),
          total: Number(item.lineTotal),
        }))
      }
    });
  }
);

/** PATCH /api/admin/orders/[id] — update status; cancelling restores stock. */
export const PATCH = withAuth(
  async (request: Request, _user, context: Context) => {
    const { id } = await context.params;

    const body = await request.json().catch(() => null);
    const parsed = adminOrderStatusSchema.safeParse(body);
    if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid status.", 422);

    const existing = await prisma.order.findUnique({
      where: { id },
      select: { id: true, status: true, items: { select: { productId: true, quantity: true } } },
    });
    if (!existing) return errorResponse("Order not found.", 404);

    // If status changes to CANCELLED, restore stock
    if (parsed.data.status === "CANCELLED" && existing.status !== "CANCELLED") {
      for (const item of existing.items) {
        if (item.productId) {
          await prisma.product.update({
            where: { id: item.productId },
            data: { stock: { increment: item.quantity } }
          });
        }
      }
    }

    const updated = await prisma.order.update({
      where: { id },
      data: { status: parsed.data.status }
    });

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
