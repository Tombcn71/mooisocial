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

  // Oude /nl-links komen ook op het Spaans uit.
  const rest = pathname.replace(/^\/nl(?=\/|$)/, "");
  const url = request.nextUrl.clone();
  url.pathname = `/es${rest === "/" ? "" : rest}`;
  return NextResponse.redirect(url);
}

// De app en alles wat AI-kosten maakt is alleen voor ingelogde gebruikers.
const appPage = /^\/(es|en)\/(hoy|empezar)(\/|$)/;

export default clerkIsConfigured
  ? clerkMiddleware(async (auth, request) => {
      const { pathname } = request.nextUrl;
      const isApi = pathname.startsWith("/api/");
      const page = pathname.match(appPage);

      if ((isApi || page) && !(await auth()).userId) {
        if (isApi) return Response.json({ error: "unauthorized" }, { status: 401 });
        const url = new URL(`/${page![1]}/aanmelden`, request.url);
        url.searchParams.set("redirect_url", request.url);
        return NextResponse.redirect(url);
      }
      return addLocale(request);
    })
  : addLocale;

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico)).*)",
    "/(api|trpc)(.*)",
  ],
};
