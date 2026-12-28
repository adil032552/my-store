import { createHash, randomBytes } from "node:crypto";

import { errorResponse, json, withHandler } from "@/lib/api";
import { prisma } from "@/lib/db";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESET_TTL_MS = 1000 * 60 * 60; // 1 hour
const TOKEN_BYTES = 32;

const requestSchema = z.object({ email: z.string().trim().email("Enter a valid email address.") });

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

/**
 * POST /api/auth/password/reset — always returns the same generic response so the
 * endpoint cannot be used to enumerate accounts. Tokens are stored hashed and
 * expire after one hour.
 *
 * NOTE: no email provider is configured in this deployment. The reset link is
 * printed to the server console in non-production only; delivery to a real inbox
 * requires an SMTP/API provider (see the final notes).
 */
export const POST = withHandler(async (request: Request) => {
  const body = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid email.", 422);

  const email = parsed.data.email.toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });

  if (user) {
    const token = randomBytes(TOKEN_BYTES).toString("base64url");
    await prisma.passwordReset.deleteMany({ where: { userId: user.id } });
    await prisma.passwordReset.create({
      data: {
        userId: user.id,
        tokenHash: hashToken(token),
        expiresAt: new Date(Date.now() + RESET_TTL_MS),
      },
    });

    if (process.env.NODE_ENV !== "production") {
      console.info(`[password-reset] ${email}: /auth/reset?token=${token}`);
    }
  }

  return json({
    ok: true,
    message: "If an account exists for that email, reset instructions have been generated.",
  });
});