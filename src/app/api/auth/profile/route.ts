import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z
  .object({
    name: z.string().trim().min(3, "Name must be at least 3 characters.").max(120).optional(),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9]{10,15}$/, "Phone must be 10-15 digits.")
      .optional()
      .nullable(),
  })
  .refine((value) => value.name !== undefined || value.phone !== undefined, {
    message: "Provide a name or phone number to update.",
  });

/** GET /api/auth/profile — current user profile (no password fields). */
export const GET = withAuth(async (_request: Request, user) => {
  const profile = await prisma.user.findUnique({
    where: { id: user.id },
    select: { id: true, name: true, email: true, role: true, phone: true, emailVerifiedAt: true, createdAt: true },
  });
  if (!profile) return errorResponse("User not found.", 404);

  return json({
    user: {
      id: profile.id,
      name: profile.name,
      email: profile.email,
      role: profile.role,
      phone: profile.phone,
      emailVerifiedAt: profile.emailVerifiedAt ? profile.emailVerifiedAt.toISOString() : null,
      createdAt: profile.createdAt.toISOString(),
    },
  });
});

/** PATCH /api/auth/profile — update name/phone for the signed-in user. */
export const PATCH = withAuth(async (request: Request, user) => {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid profile data.", 422);

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      ...(parsed.data.name !== undefined ? { name: parsed.data.name } : {}),
      ...(parsed.data.phone !== undefined ? { phone: parsed.data.phone } : {}),
    },
    select: { id: true, name: true, email: true, role: true, phone: true },
  });

  return json({ user: updated });
});