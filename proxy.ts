import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_PATHS = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

const SESSION_COOKIE = "accessToken";

const SKIP_AUTH = process.env.SKIP_AUTH === "true";

export function proxy(request: NextRequest) {
  if (SKIP_AUTH) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  const hasSession = request.cookies.has(SESSION_COOKIE);

  const isPublic = PUBLIC_PATHS.some((path) =>
    pathname.startsWith(path)
  );

  if (!hasSession && !isPublic) {
    const login = new URL("/login", request.url);

    login.searchParams.set("redirect", pathname);

    return NextResponse.redirect(login);
  }

  if (hasSession && isPublic) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};