import { NextResponse } from "next/server";

import { AuthError } from "@/lib/auth";

export class ValidationError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.name = "ValidationError";
    this.status = status;
  }
}

export function json(data: unknown, status = 200): NextResponse {
  return NextResponse.json(data, { status });
}

export function errorResponse(message: string, status = 400): NextResponse {
  return NextResponse.json({ error: message }, { status });
}

type HandlerContext = { params: Promise<Record<string, string>> };

export function withHandler(
  handler: (request: Request, context: HandlerContext) => Promise<Response>
) {
  return async (request: Request, context: HandlerContext) => {
    try {
      return await handler(request, context);
    } catch (error) {
      if (error instanceof AuthError) return errorResponse(error.message, error.status);
      if (error instanceof ValidationError) return errorResponse(error.message, error.status);
      if (error instanceof Error && error.name === "ZodError") {
        const issues = (error as Error & { issues?: { message?: string }[] }).issues;
        return errorResponse(issues?.[0]?.message ?? "Invalid input.", 422);
      }
      console.error("API error:", error);
      return errorResponse("Something went wrong. Please try again.", 500);
    }
  };
}