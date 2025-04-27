import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  // Sa isang tunay na app, gagamit ka ng cookies o JWT tokens
  // Para sa example na ito, gagamitin natin ang URL pattern

  const isLoginPage = request.nextUrl.pathname === "/login";
  const isDashboardPage = request.nextUrl.pathname.startsWith("/dashboard");

  // Check kung may session cookie
  const isAuthenticated = request.cookies.has("auth_session");

  // Kung nasa dashboard page pero hindi authenticated, redirect sa login
  if (isDashboardPage && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Kung nasa login page pero authenticated na, redirect sa dashboard
  if (isLoginPage && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// Configure the middleware to run on specific paths
export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};
