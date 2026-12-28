import { NextResponse } from "next/server";

import { clearSessionCookie, getSessionUser } from "@/lib/auth";
import { errorResponse, json, withHandler } from "@/lib/api";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = withHandler(async (request: Request) => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Not authenticated.", 401);

  const cookie = request.headers.get("cookie") ?? "";
  // Cookies are already cleared server-side by the request handler; revoke all
  // sessions for this user so a shared device cannot keep an old session alive.
  await prisma.session.deleteMany({ where: { user: { email: user.email } } });

  await clearSessionCookie();

  return json({ ok: true });
});

export const GET = POST;