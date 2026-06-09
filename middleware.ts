import { NextResponse } from "next/server";
import { edgeAuth } from "@/lib/auth.edge";

const protectedRoutes = [
  "/onboarding",
  "/dashboard",
  "/check-in",
  "/workouts",
  "/running",
  "/nutrition",
  "/supplements",
  "/progress",
  "/analytics",
  "/achievements",
  "/coach",
  "/settings",
];

export default edgeAuth((request) => {
  const { nextUrl } = request;
  const isAuthRoute = nextUrl.pathname === "/login" || nextUrl.pathname === "/register";
  const isProtectedRoute = protectedRoutes.some((route) =>
    nextUrl.pathname.startsWith(route),
  );

  if (request.auth?.user && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  if (!isProtectedRoute) {
    return NextResponse.next();
  }

  if (!request.auth?.user) {
    const loginUrl = new URL("/login", nextUrl);
    loginUrl.searchParams.set("callbackUrl", nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
