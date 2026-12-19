import { NextResponse } from "next/server";
import { adminCookie, verifyAdminPassword } from "@/lib/admin";
import { site } from "@/lib/site";

export async function POST(request: Request) {
  if (!site.adminEnabled) return NextResponse.redirect(new URL("/", request.url));
  const form = await request.formData().catch(() => null);
  const password = String(form?.get("password") ?? "");
  if (!verifyAdminPassword(password)) {
    return NextResponse.redirect(new URL("/admin/login?error=1", request.url), 303);
  }
  const response = NextResponse.redirect(new URL("/admin/orders", request.url), 303);
  response.cookies.set(adminCookie());
  return response;
}
