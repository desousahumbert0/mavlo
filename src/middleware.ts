import { NextResponse, type NextRequest } from "next/server";

/**
 * Exposes the request pathname to server components via a header.
 * The 404 pages (global-not-found / [locale]/not-found) receive no route
 * params, so they read `x-pathname` to render in the visitor's locale.
 */
export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
