import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const patchSchema = z.object({
  role: z.enum(["CUSTOMER", "ADMIN"]).optional(),
  isActive: z.boolean().optional(),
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