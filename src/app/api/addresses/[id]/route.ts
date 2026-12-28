import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { addressSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

const addressSelect = {
  id: true,
  type: true,
  fullName: true,
  phone: true,
  address1: true,
  address2: true,
  city: true,
  province: true,
  postalCode: true,
  country: true,
  isDefault: true,
  createdAt: true,
  userId: true,
} as const;

function serializeAddress(address: any) {
  return { ...address, createdAt: address.createdAt.toISOString() };
}

/** GET /api/addresses/[id] — the owner (or an admin) may read one address. */
export const GET = withAuth(async (_request: Request, user, context: Context) => {
  const { id } = await context.params;
  const address = await prisma.address.findUnique({ where: { id }, select: addressSelect });
  if (!address) return errorResponse("Address not found.", 404);
  if (user.role !== "ADMIN" && address.userId !== user.id) return errorResponse("Address not found.", 404);
  return json({ address: serializeAddress(address) });
});

/** PATCH /api/addresses/[id] — update an own address (admin may edit any). */
export const PATCH = withAuth(async (request: Request, user, context: Context) => {
  const { id } = await context.params;

  const existing = await prisma.address.findUnique({ where: { id }, select: { id: true, userId: true, isDefault: true } });
  if (!existing) return errorResponse("Address not found.", 404);
  if (user.role !== "ADMIN" && existing.userId !== user.id) return errorResponse("Address not found.", 404);

  const body = await request.json().catch(() => null);
  const parsed = addressSchema.partial().safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid address data.", 422);

  const data = parsed.data;
  if (data.isDefault) {
    await prisma.address.updateMany({
      where: { userId: existing.userId, id: { not: id } },
      data: { isDefault: false },
    });
  }

  const updated = await prisma.address.update({
    where: { id },
    data: {
      ...(data.type !== undefined ? { type: data.type } : {}),
      ...(data.fullName !== undefined ? { fullName: data.fullName } : {}),
      ...(data.phone !== undefined ? { phone: data.phone } : {}),
      ...(data.address1 !== undefined ? { address1: data.address1 } : {}),
      ...(data.address2 !== undefined ? { address2: data.address2 } : {}),
      ...(data.city !== undefined ? { city: data.city } : {}),
      ...(data.province !== undefined ? { province: data.province } : {}),
      ...(data.postalCode !== undefined ? { postalCode: data.postalCode } : {}),
      ...(data.country !== undefined ? { country: data.country } : {}),
      ...(data.isDefault !== undefined ? { isDefault: data.isDefault } : {}),
    },
    select: addressSelect,
  });

  return json({ address: serializeAddress(updated) });
});

/** DELETE /api/addresses/[id] — delete an own address (admin may delete any). */
export const DELETE = withAuth(async (_request: Request, user, context: Context) => {
  const { id } = await context.params;

  const existing = await prisma.address.findUnique({ where: { id }, select: { id: true, userId: true } });
  if (!existing) return errorResponse("Address not found.", 404);
  if (user.role !== "ADMIN" && existing.userId !== user.id) return errorResponse("Address not found.", 404);

  await prisma.address.delete({ where: { id } });
  return json({ ok: true });
});