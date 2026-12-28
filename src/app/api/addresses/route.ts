import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { addressSchema } from "@/lib/validation";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const querySchema = z.object({ includeDefaults: z.coerce.boolean().optional() });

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
} as const;

function serializeAddress(address: any) {
  return { ...address, createdAt: address.createdAt.toISOString() };
}

/** GET /api/addresses — the signed-in user's saved addresses. */
export const GET = withAuth(async () => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Authentication required.", 401);

  const addresses = await prisma.address.findMany({
    where: { userId: user.id },
    orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
    select: addressSelect,
  });

  return json({ addresses: addresses.map(serializeAddress) });
});

/** POST /api/addresses — save an address. */
export const POST = withAuth(async (request: Request) => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Authentication required.", 401);

  const body = await request.json().catch(() => null);
  const parsed = addressSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid address data.", 422);

  const data = parsed.data;

  if (data.isDefault) {
    await prisma.address.updateMany({ where: { userId: user.id }, data: { isDefault: false } });
  }

  const created = await prisma.address.create({
    data: {
      userId: user.id,
      type: data.type ?? "HOME",
      fullName: data.fullName,
      phone: data.phone,
      address1: data.address1,
      address2: data.address2 ?? null,
      city: data.city,
      province: data.province,
      postalCode: data.postalCode ?? null,
      country: data.country,
      isDefault: data.isDefault ?? false,
    },
    select: addressSelect,
  });

  return json({ address: serializeAddress(created) }, 201);
});

export { querySchema };