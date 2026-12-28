import { NextResponse } from "next/server";

import { AuthError, getSessionUser } from "@/lib/auth";
import type { CurrentUser } from "@/lib/auth";

type Handler = (request: Request, user: CurrentUser, context: any) => Promise<Response>;

export function withAuth(handler: Handler, options: { admin?: boolean } = {}) {
  return async (request: Request, context?: any) => {
    try {
      const user = await getSessionUser();
      if (!user) return NextResponse.json({ error: "Authentication required." }, { status: 401 });
      if (options.admin && user.role !== "ADMIN") {
        return NextResponse.json({ error: "Admin access required." }, { status: 403 });
      }
      return await handler(request, user, context);
    } catch (error) {
      if (error instanceof AuthError) {
        return NextResponse.json({ error: error.message }, { status: error.status });
      }
      console.error("API error:", error);
      return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
    }
  };
}