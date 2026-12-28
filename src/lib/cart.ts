import { randomUUID } from "node:crypto";

import { cookies } from "next/headers";

import { prisma } from "@/lib/db";

export const CART_SESSION_COOKIE = "marwat_cart_session";
export const CART_SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30;

export type CartView = {
  id: string;
  items: Array<{
    id: string;
    productId: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
    stock: number;
    available: boolean;
  }>;
  subtotal: number;
  shippingFee: number;
  total: number;
  count: number;
};

export const FREE_SHIPPING_THRESHOLD = 5000;
export const FLAT_SHIPPING_FEE = 250;

export function shippingFeeFor(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
}

export function toCartView(cartId: string): Promise<CartView> {
  return prisma.cartItem
    .findMany({
      where: { cartId },
      orderBy: { addedAt: "asc" },
      select: {
        id: true,
        quantity: true,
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
    })
    .then(async (rows) => {
      const items = rows
        .filter((row) => row.product.isActive)
        .map((row) => ({
          id: row.id,
          productId: row.product.id,
          name: row.product.name,
          price: Number(row.product.price),
          image: row.product.images[0]?.url ?? "/images/products/placeholder.jpg",
          quantity: row.quantity,
          stock: row.product.stock,
          available: row.product.stock > 0,
        }));

      const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      const shipping = shippingFeeFor(subtotal);
      return {
        id: cartId,
        items,
        subtotal,
        shippingFee: shipping,
        total: subtotal + shipping,
        count: items.reduce((sum, item) => sum + item.quantity, 0),
      };
    });
}

async function readSessionKey(): Promise<string | null> {
  const store = await cookies();
  return store.get(CART_SESSION_COOKIE)?.value ?? null;
}

/** Returns the id of the cart that belongs to `userId`, creating it when needed. */
export async function ensureUserCart(userId: string): Promise<string> {
  const existing = await prisma.cart.findUnique({ where: { userId } });
  if (existing) return existing.id;
  const created = await prisma.cart.create({ data: { userId } });
  return created.id;
}

/**
 * Resolves the caller's cart: authenticated users get their own cart, guests get
 * the cart attached to the anonymous session cookie (created on demand).
 */
export async function resolveCart(userId: string | null): Promise<string> {
  if (userId) return ensureUserCart(userId);

  const sessionKey = await readSessionKey();
  if (sessionKey) {
    const existing = await prisma.cart.findUnique({ where: { sessionKey } });
    if (existing) return existing.id;
  }

  const key = randomUUID();
  const cart = await prisma.cart.create({ data: { sessionKey: key } });
  const store = await cookies();
  store.set(CART_SESSION_COOKIE, key, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: Math.floor(CART_SESSION_TTL_MS / 1000),
  });
  return cart.id;
}

/** Merges a guest cart into a user's cart, capping quantities by available stock. */
export async function mergeGuestCart(userId: string, sessionKey: string | null): Promise<void> {
  if (!sessionKey) return;
  const guestCart = await prisma.cart.findUnique({ where: { sessionKey } });
  if (!guestCart || guestCart.userId) return;

  const userCartId = await ensureUserCart(userId);

  for (const row of await prisma.cartItem.findMany({ where: { cartId: guestCart.id } })) {
    const product = await prisma.product.findUnique({ where: { id: row.productId } });
    if (!product || !product.isActive) continue;

    const current = await prisma.cartItem.findUnique({
      where: { cartId_productId: { cartId: userCartId, productId: product.id } },
    });
    const already = current?.quantity ?? 0;
    const remainingStock = Math.max(0, product.stock - already);
    const quantity = Math.min(row.quantity, remainingStock);
    if (quantity <= 0) continue;

    if (current) {
      await prisma.cartItem.update({ where: { id: current.id }, data: { quantity } });
    } else {
      await prisma.cartItem.create({ data: { cartId: userCartId, productId: product.id, quantity } });
    }
  }

  await prisma.cart.delete({ where: { id: guestCart.id } });
}