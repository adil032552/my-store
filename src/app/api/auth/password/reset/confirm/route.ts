import { createHash } from "node:crypto";
import { z } from "zod";

import { hashPassword } from "@/lib/auth";
import { errorResponse, json, withHandler } from "@/lib/api";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  token: z.string().min(32, "Invalid reset token.").max(200),
  password: z.string().min(8, "Password must be at least 8 characters.").max(128),
});

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

/** POST /api/auth/password/reset/confirm — exchanges a valid token for a new password. */
export const POST = withHandler(async (request: Request) => {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid reset request.", 422);

  const reset = await prisma.passwordReset.findUnique({ where: { tokenHash: hashToken(parsed.data.token) } });
  if (!reset || reset.usedAt || reset.expiresAt.getTime() < Date.now()) {
    return errorResponse("This reset link is invalid or has expired.", 400);
  }

  const passwordHash = await hashPassword(parsed.data.password);
  await prisma.$transaction([
    prisma.user.update({ where: { id: reset.userId }, data: { passwordHash } }),
    prisma.passwordReset.update({ where: { id: reset.id }, data: { usedAt: new Date() } }),
    prisma.session.deleteMany({ where: { userId: reset.userId } }),
  ]);

  return json({ ok: true, message: "Password updated. Please log in again." });
});