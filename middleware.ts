import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/lib/i18n";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const firstSegment = pathname.split("/")[1];

  if (isLocale(firstSegment)) {
    return NextResponse.next();
  }

  const hostname = request.headers.get("host")?.split(":")[0].toLowerCase();

  let locale = defaultLocale;

  if (hostname === "hemohim.kg" || hostname === "www.hemohim.kg") {
    locale = "ky";
  } else if (hostname === "hemohim.uz" || hostname === "www.hemohim.uz") {
    locale = "uz";
  } else if (hostname === "hemohim.be" || hostname === "www.hemohim.be") {
    locale = request.headers.get("accept-language")?.toLowerCase().startsWith("nl")
      ? "nl"
      : "fr";
  } else if (hostname === "hemohim.tj" || hostname === "www.hemohim.tj") {
    locale = "tg";
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
