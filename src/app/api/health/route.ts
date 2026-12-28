import { getSessionUser } from "@/lib/auth";
import { json, errorResponse, withHandler } from "@/lib/api";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = withHandler(async () => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Authentication required.", 401);

  const result = await prisma.$queryRaw<Array<{ "?column?": number }>>`SELECT 1`;
  if (!Array.isArray(result) || result.length !== 1) {
    return errorResponse("Database unavailable.", 503);
  }

  return json({
    ok: true,
    user,
    database: "postgresql",
    schemaVersion: process.env.NODE_ENV === "production" ? "deployed" : "migration-pending",
  });
});