import { NextResponse } from "next/server";

import {
  createSessionRecord,
  createSessionToken,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";
import { errorResponse, json, withHandler } from "@/lib/api";
import { prisma } from "@/lib/db";
import { loginSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = withHandler(async (request: Request) => {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid credentials.", 422);

  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.passwordHash) {
    return errorResponse("Email or password is incorrect.", 401);
  }

  const passwordOk = await verifyPassword(password, user.passwordHash);
  if (!passwordOk) return errorResponse("Email or password is incorrect.", 401);

  const token = await createSessionToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
  const userAgent = request.headers.get("user-agent")?.slice(0, 255) ?? null;

  await createSessionRecord(
    { id: user.id },
    token,
    { ipAddress: forwarded, userAgent }
  );

  await setSessionCookie(token);

  return json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
    },
  });
});