import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

interface DecodedJwt {
  userId: string;
  email: string;
  role: string;
  isAdmin: boolean;
  isDeveloper?: boolean;
  exp?: number;
}

function parseJwt(token: string): DecodedJwt | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    // Base64URL decode
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );

    return JSON.parse(jsonPayload) as DecodedJwt;
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Paths requiring authentication
  const isDashboardRoute = pathname.startsWith("/dashboard");
  const isAdminRoute = pathname.startsWith("/admin") || pathname.startsWith("/dashboard/admin");

  if (!isDashboardRoute && !isAdminRoute) {
    return NextResponse.next();
  }

  const sessionCookie = request.cookies.get("stas_session")?.value;

  if (!sessionCookie) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const payload = parseJwt(sessionCookie);

  // Check if token is corrupt or expired
  if (!payload || (payload.exp && payload.exp * 1000 < Date.now())) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);

    const response = NextResponse.redirect(loginUrl);
    // Clear expired cookie
    response.cookies.delete("stas_session");
    return response;
  }

  // Check admin route access
  if (isAdminRoute) {
    const isAdmin =
      payload.isAdmin ||
      payload.role === "ADMIN_LAB" ||
      payload.role === "Admin Laboratorium" ||
      payload.isDeveloper;

    if (!isAdmin) {
      // Non-admins attempting to access admin dashboard
      const errorUrl = new URL("/login", request.url);
      errorUrl.searchParams.set("error", "unauthorized");
      return NextResponse.redirect(errorUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
  ],
};
