import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "ops_admin";

function expectedToken(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return crypto.createHash("sha256").update(`ops:${password}`).digest("hex");
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function verifyAdminPassword(password: string): boolean {
  const token = expectedToken();
  if (!token) return false;
  const candidate = crypto.createHash("sha256").update(`ops:${password}`).digest("hex");
  const a = Buffer.from(token);
  const b = Buffer.from(candidate);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function isAdminAuthed(): Promise<boolean> {
  const token = expectedToken();
  if (!token) return false;
  const cookieStore = await cookies();
  const value = cookieStore.get(COOKIE)?.value;
  if (!value) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(value);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function adminCookie() {
  const token = expectedToken();
  if (!token) throw new Error("ADMIN_PASSWORD not configured");
  return {
    name: COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  };
}
