import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/track-order — track an order by order number + email + phone. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderNumber = searchParams.get("orderNumber");
  const email = searchParams.get("email");
  const phone = searchParams.get("phone");

  if (!orderNumber || !email || !phone) {
    return NextResponse.json(
      { error: "Order number, email, and phone are required." },
      { status: 422 },
    );
  }

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    select: {
      orderNumber: true,
      status: true,
      paymentStatus: true,
      subtotal: true,
      shippingFee: true,
      total: true,
      createdAt: true,
      email: true,
      phone: true,
      items: {
        select: {
          productName: true,
          quantity: true,
          unitPrice: true,
          lineTotal: true,
        },
      },
    },
  });

  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  // Verify email and phone match for security
  if (order.email.toLowerCase() !== email.toLowerCase().trim()) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }
  if (order.phone !== phone.trim()) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  return NextResponse.json({
    orderNumber: order.orderNumber,
    status: order.status,
    paymentStatus: order.paymentStatus,
    subtotal: Number(order.subtotal),
    shippingFee: Number(order.shippingFee),
    total: Number(order.total),
    createdAt: order.createdAt,
    items: order.items,
  });
}
