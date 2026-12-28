import { prisma } from "@/lib/db";

export type PaymentMethod = "CASH_ON_DELIVERY" | "BANK_TRANSFER";

/** Generates a human readable, unique order number like MS-20261227-A1B2C3. */
export function generateOrderNumber(): string {
  const now = new Date();
  const stamp = now.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `MS-${stamp}-${random}`;
}

/** Prisma Decimal values are decimal objects; serialise them to plain numbers. */
export function number(value: unknown): number {
  if (value === null || value === undefined) return 0;
  if (typeof value === "number") return value;
  return Number((value as { toString(): string }).toString());
}

export const ORDER_SELECT = {
  id: true,
  orderNumber: true,
  userId: true,
  email: true,
  phone: true,
  status: true,
  paymentMethod: true,
  paymentStatus: true,
  subtotal: true,
  shippingFee: true,
  discountTotal: true,
  total: true,
  currency: true,
  fullName: true,
  address1: true,
  address2: true,
  city: true,
  province: true,
  postalCode: true,
  country: true,
  notes: true,
  createdAt: true,
  items: {
    orderBy: { id: "asc" },
    select: {
      id: true,
      productId: true,
      productName: true,
      unitPrice: true,
      quantity: true,
      lineTotal: true,
      variantId: true,
    },
  },
  payment: {
    select: {
      id: true,
      method: true,
      status: true,
      amount: true,
      provider: true,
      providerRef: true,
      paidAt: true,
    },
  },
} as const;

export function serializeOrder(order: any) {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    userId: order.userId ?? null,
    status: order.status,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    subtotal: number(order.subtotal),
    shippingFee: number(order.shippingFee),
    discountTotal: number(order.discountTotal),
    total: number(order.total),
    currency: order.currency,
    email: order.email,
    phone: order.phone,
    fullName: order.fullName,
    address1: order.address1,
    address2: order.address2 ?? null,
    city: order.city,
    province: order.province ?? null,
    postalCode: order.postalCode ?? null,
    country: order.country,
    notes: order.notes ?? null,
    createdAt: order.createdAt instanceof Date ? order.createdAt.toISOString() : order.createdAt,
    items: (order.items ?? []).map((item: any) => ({
      id: item.id,
      productId: item.productId ?? null,
      productName: item.productName,
      unitPrice: number(item.unitPrice),
      quantity: item.quantity,
      lineTotal: number(item.lineTotal),
      variantId: item.variantId ?? null,
    })),
    payment: order.payment
      ? {
          id: order.payment.id,
          method: order.payment.method,
          status: order.payment.status,
          amount: number(order.payment.amount),
          provider: order.payment.provider ?? null,
          providerRef: order.payment.providerRef ?? null,
          paidAt: order.payment.paidAt instanceof Date ? order.payment.paidAt.toISOString() : null,
        }
      : null,
  };
}

type OrderLine = { productId: string; quantity: number };

/**
 * Creates an order inside a single transaction: validates prices/stock from the
 * database, snapshots unit prices and line totals, decrements stock and writes a
 * Payment row that stays PENDING (Cash on Delivery is never marked paid).
 */
export async function createOrderRecord(
  data: {
    userId: string | null;
    email: string;
    phone: string;
    fullName: string;
    address1: string;
    address2?: string | null;
    city: string;
    province?: string | null;
    postalCode?: string | null;
    country: string;
    notes?: string | null;
    paymentMethod: PaymentMethod;
    items: OrderLine[];
  }
) {
  const productIds = [...new Set(data.items.map((item) => item.productId))];

  const products = await prisma.product.findMany({
    where: { id: { in: productIds } },
    select: { id: true, name: true, price: true, stock: true, isActive: true },
  });
  const byId = new Map(products.map((product) => [product.id, product]));

  const lines = data.items.map((item) => {
    const product = byId.get(item.productId);
    if (!product || !product.isActive) throw new Error(`Product ${item.productId} is no longer available.`);
    const unitPrice = Number(product.price);
    return {
      productId: item.productId,
      productName: product.name,
      quantity: item.quantity,
      unitPrice,
      lineTotal: Math.round(unitPrice * item.quantity * 100) / 100,
    };
  });

  const subtotal = Math.round(lines.reduce((sum, line) => sum + line.lineTotal, 0) * 100) / 100;
  const shippingFee = subtotal >= 5000 ? 0 : 250;
  const total = Math.round((subtotal + shippingFee) * 100) / 100;

  return prisma.$transaction(async (trx) => {
    // Re-check stock inside the transaction to close the race window.
    const fresh = await trx.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, stock: true },
    });
    const stockMap = new Map(fresh.map((product) => [product.id, product.stock]));
    for (const line of lines) {
      if ((stockMap.get(line.productId) ?? 0) < line.quantity) {
        throw new Error(`Only ${stockMap.get(line.productId) ?? 0} of "${line.productName}" available.`);
      }
    }

    let orderNumber = "";
    for (let attempt = 0; attempt < 8 && !orderNumber; attempt++) {
      const candidate = generateOrderNumber();
      const existing = await trx.order.findUnique({ where: { orderNumber: candidate }, select: { id: true } });
      if (!existing) orderNumber = candidate;
    }
    if (!orderNumber) throw new Error("Could not generate an order number.");

    const order = await trx.order.create({
      data: {
        orderNumber,
        userId: data.userId as string,
        email: data.email,
        phone: data.phone,
        fullName: data.fullName,
        address1: data.address1,
        address2: data.address2 ?? null,
        city: data.city,
        province: data.province ?? "Punjab",
        postalCode: data.postalCode ?? null,
        country: data.country,
        notes: data.notes ?? null,
        paymentMethod: data.paymentMethod,
        paymentStatus: "PENDING",
        status: "PENDING",
        subtotal,
        shippingFee,
        discountTotal: 0,
        total,
        currency: "PKR",
        items: {
          create: lines.map((line) => ({
            productId: line.productId,
            productName: line.productName,
            unitPrice: line.unitPrice,
            quantity: line.quantity,
            lineTotal: line.lineTotal,
          })),
        },
        payment: {
          create: {
            method: data.paymentMethod,
            status: "PENDING",
            amount: total,
          },
        },
      },
    });

    for (const line of lines) {
      const result = await trx.product.updateMany({
        where: { id: line.productId, stock: { gte: line.quantity } },
        data: { stock: { decrement: line.quantity } },
      });
      if (result.count === 0) {
        throw new Error(`Only ${stockMap.get(line.productId) ?? 0} of "${line.productName}" available.`);
      }
    }

    return order;
  });
}