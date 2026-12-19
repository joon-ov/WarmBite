import { randomUUID } from "node:crypto";

export function createReferenceNumber(): string {
  return `OPS-${randomUUID().slice(0, 8).toUpperCase()}`;
}

export function absoluteUrl(path: string): string {
  const base =
    process.env.NEXT_PUBLIC_BASE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
  return new URL(path, base).toString();
}
