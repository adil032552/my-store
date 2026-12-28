import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const querySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  q: z.string().trim().max(120).optional(),
  isActive: z.boolean().optional(),
});

const patchSchema = z.object({
  role: z.enum(["CUSTOMER", "ADMIN"]).optional(),
  isActive: z.boolean().optional(),
});

/** GET /api/admin/customers — paginated customer list for admins. */
export const GET = withAuth(async (request: Request) => {
  const url = new URL(request.url);
  const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid query.", 422);

  const { page, limit, isActive, q } = parsed.data;
  const where: Record<string, any> = {};
  if (isActive !== undefined) where.isActive = isActive;
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
    ];
  }

  const [items, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        phone: true,
        createdAt: true,
        _count: { select: { orders: true, addresses: true } },
      },
    }),
    prisma.user.count({ where }),
  ]);

  return json({
    items: items.map((user) => ({ ...user, createdAt: user.createdAt.toISOString() })),
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  });
});

/** PATCH /api/admin/customers/[id] — update role / active status (admin only). */
export const PATCH = withAuth(async (request: Request, _user, context: { params: Promise<{ id: string }> }) => {
  const { id } = await context.params;

  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid customer update.", 422);

  const existing = await prisma.user.findUnique({ where: { id }, select: { id: true, role: true } });
  if (!existing) return errorResponse("Customer not found.", 404);

  if (existing.role === "ADMIN" && parsed.data.role && parsed.data.role !== "ADMIN") {
    return errorResponse("Admin roles cannot be changed through this endpoint.", 409);
  }

  const updated = await prisma.user.update({
    where: { id },
    data: {
      ...(parsed.data.role ? { role: parsed.data.role } : {}),
      ...(parsed.data.isActive !== undefined ? { isActive: parsed.data.isActive } : {}),
    },
    select: { id: true, name: true, email: true, role: true, isActive: true },
  });

  return json({ customer: updated });
});

export { querySchema, patchSchema };