import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/admin/login", request.url), 303);
  response.cookies.set({ name: "ops_admin", value: "", path: "/", maxAge: 0 });
  return response;
}
