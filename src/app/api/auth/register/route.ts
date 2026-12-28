import { NextResponse } from "next/server";

import { hashPassword } from "@/lib/auth";
import { errorResponse, json, withHandler } from "@/lib/api";
import { prisma } from "@/lib/db";
import { registerSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = withHandler(async (request: Request) => {
  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(parsed.error.issues[0]?.message ?? "Invalid registration data.", 422);
  }
  const { name, email, password, phone } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return errorResponse("An account with this email already exists.", 409);

  const passwordHash = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      phone: phone ?? null,
      passwordHash,
      role: "CUSTOMER",
    },
  });

  // New accounts start with an empty cart and wishlist.
  await prisma.cart.create({ data: { userId: user.id } });
  await prisma.wishlist.create({ data: { userId: user.id } });

  return json(
    {
      user: { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone },
    },
    201
  );
});