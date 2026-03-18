import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function isAdminHost(host: string | null): boolean {
  if (!host) return false;
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return hostname.startsWith("admin.");
}

function isSkippablePath(pathname: string): boolean {
  // Avoid rewriting framework assets, APIs, or PWA endpoints.
  if (pathname.startsWith("/_next/")) return true;
  if (pathname.startsWith("/api/")) return true;
  if (pathname === "/favicon.ico") return true;
  if (pathname === "/manifest.webmanifest") return true;
  if (pathname === "/sw.js") return true;
  if (pathname.startsWith("/icons/")) return true;
  return false;
}

export function middleware(request: NextRequest) {
  const { nextUrl, headers } = request;
  const host = headers.get("host");

  if (isSkippablePath(nextUrl.pathname)) return NextResponse.next();

  if (isAdminHost(host)) {
    // Keep /admin URLs stable even on the admin subdomain.
    if (!nextUrl.pathname.startsWith("/admin")) {
      const rewrittenUrl = nextUrl.clone();
      rewrittenUrl.pathname = `/admin${nextUrl.pathname}`;
      return NextResponse.rewrite(rewrittenUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!.*\\.).*)"],
};

