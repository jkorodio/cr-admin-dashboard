import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  // Sa isang tunay na app, gagamit ka ng cookies o JWT tokens
  // Para sa example na ito, gagamitin natin ang URL pattern

  const isDashboardPage = request.nextUrl.pathname.startsWith("/dashboard");
  const isMapPage = request.nextUrl.pathname === "/map";
  const isProtectedPage = isDashboardPage || isMapPage;
  const isLoginPage = request.nextUrl.pathname === "/login";

  // Check kung may session cookie
  const isAuthenticated = request.cookies.has("auth_session");

  // Kung nasa protected page pero hindi authenticated, redirect sa login
  if (isProtectedPage && !isAuthenticated) {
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
  matcher: [
    "/(dashboard|map|events|bookings|queue|incidents|drivers|passengers|vehicles|locations|zones|shuttles|users|broadcast|content|reports|settings)/:path*",
    "/login",
  ],
};
