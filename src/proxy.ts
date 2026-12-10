import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest } from "next/server";
import { clerkIsConfigured } from "@/lib/clerk";
import { isLocale } from "@/lib/i18n";

// Adressen zonder taal gaan altijd naar het Spaans.
function addLocale(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (isLocale(first) || first === "api" || first === "trpc" || first === "__clerk") {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  // Oude /nl-links komen ook op het Spaans uit.
  const rest = pathname.replace(/^\/nl(?=\/|$)/, "");
  url.pathname = `/es${rest === "/" ? "" : rest}`;
  return NextResponse.redirect(url);
}

export default clerkIsConfigured
  ? clerkMiddleware((_auth, request) => addLocale(request))
  : addLocale;

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico)).*)",
    "/(api|trpc)(.*)",
  ],
};
