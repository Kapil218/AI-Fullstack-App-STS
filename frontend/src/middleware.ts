import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const API_URL =
  process.env.INTERNAL_API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:5000";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/tickets")) {
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/me`, {
        headers: {
          cookie: request.headers.get("cookie") ?? "",
        },
        cache: "no-store",
      });

      if (!res.ok) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("redirect", pathname);
        return NextResponse.redirect(loginUrl);
      }
    } catch {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  if (pathname === "/login") {
    try {
      const res = await fetch(`${API_URL}/api/v1/auth/me`, {
        headers: { cookie: request.headers.get("cookie") ?? "" },
        cache: "no-store",
      });
      if (res.ok) {
        return NextResponse.redirect(new URL("/tickets", request.url));
      }
    } catch {
      // allow login page
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/tickets/:path*", "/login"],
};
