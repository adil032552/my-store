import "server-only";

import { createHash } from "node:crypto";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

import { prisma } from "@/lib/db";

const SESSION_COOKIE = "marwat_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30; // 30 days
const BCRYPT_ROUNDS = 12;

type SessionPayload = {
  sub: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
};

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
  phone: string | null;
};

export class AuthError extends Error {
  constructor(message: string, readonly status = 401) {
    super(message);
  }
}

export function getSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("AUTH_SECRET is missing or too short (needs at least 32 characters).");
  }
  return new TextEncoder().encode(secret);
}

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  try {
    return await bcrypt.compare(password, hash);
  } catch {
    return false;
  }
}

export function hashToken(token: string): string {
  // SHA-256 keeps the cookie token out of the database in plaintext.
  return createHash("sha256").update(token).digest("hex");
}

export async function createSessionToken(user: {
  id: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
}): Promise<string> {
  return new SignJWT({ email: user.email, role: user.role })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(getSecret());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(), { algorithms: ["HS256"] });
    if (typeof payload.sub !== "string") return null;
    return {
      sub: payload.sub,
      email: String(payload.email ?? ""),
      role: payload.role === "ADMIN" ? "ADMIN" : "CUSTOMER",
    };
  } catch {
    return null;
  }
}

export async function createSessionRecord(
  user: { id: string },
  token: string,
  meta?: { ipAddress?: string | null; userAgent?: string | null }
): Promise<void> {
  await prisma.session.create({
    data: {
      userId: user.id,
      tokenHash: hashToken(token),
      userAgent: meta?.userAgent?.slice(0, 255) ?? null,
      ipAddress: meta?.ipAddress?.slice(0, 64) ?? null,
      expiresAt: new Date(Date.now() + SESSION_TTL_MS),
    },
  });
}

export async function destroySessionRecord(token: string): Promise<void> {
  await prisma.session.deleteMany({ where: { tokenHash: hashToken(token) } });
}

export async function getSessionUser(): Promise<CurrentUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const payload = await verifySessionToken(token);
  if (!payload) return null;

  const session = await prisma.session.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { user: true },
  });
  if (!session) return null;
  if (session.expiresAt.getTime() < Date.now()) {
    await destroySessionRecord(token);
    return null;
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role: session.user.role,
    phone: session.user.phone ?? null,
  };
}

export async function requireUser(): Promise<CurrentUser> {
  const user = await getSessionUser();
  if (!user) throw new AuthError("Authentication required.", 401);
  return user;
}

export async function requireAdmin(): Promise<CurrentUser> {
  const user = await getSessionUser();
  if (!user) throw new AuthError("Authentication required.", 401);
  if (user.role !== "ADMIN") throw new AuthError("Admin access required.", 403);
  return user;
}

export async function setSessionCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export const SESSION_COOKIE_NAME = SESSION_COOKIE;

export function publicUser(user: CurrentUser) {
  return { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone };
}