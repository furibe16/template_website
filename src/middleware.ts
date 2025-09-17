import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const DEFAULT_LOCALE = "en";
const SUPPORTED = ["en", "es"] as const;

function detectLocale(req: NextRequest): (typeof SUPPORTED)[number] {
  const header = req.headers.get("accept-language") || "";
  // Very small parser: split by comma, then map to base language
  const candidates = header.split(",").map((p) => p.split(";")[0]?.trim().toLowerCase());
  for (const c of candidates) {
    if (!c) continue;
    if (c.startsWith("es")) return "es";
    if (c.startsWith("en")) return "en";
  }
  return DEFAULT_LOCALE;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip if already localized
  if (/^\/(en|es)(\/|$)/.test(pathname)) {
    return NextResponse.next();
  }

  // 1) If user has opted-in and we have NEXT_LOCALE cookie, prefer it
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookieLocale && SUPPORTED.includes(cookieLocale as any)) {
    const url = request.nextUrl.clone();
    url.pathname = `/${cookieLocale}${pathname === "" ? "/" : pathname}`;
    return NextResponse.redirect(url);
  }

  // 2) Fallback to Accept-Language
  const locale = detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "" ? "/" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Exclude _next, api, and files with extensions
  matcher: ["/", "/((?!api|_next|.*\\..*).*)"],
};
