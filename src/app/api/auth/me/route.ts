import { getSessionUser } from "@/lib/auth";
import { errorResponse, json, withHandler } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = withHandler(async () => {
  const user = await getSessionUser();
  if (!user) return errorResponse("Not authenticated.", 401);
  return json({ user });
});