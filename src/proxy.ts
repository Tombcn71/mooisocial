import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest } from "next/server";
import { clerkIsConfigured } from "@/lib/clerk";
import { href } from "@/lib/i18n";

// Spaans staat zonder voorvoegsel in het adres, Engels onder /en.
function route(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (first === "en" || first === "api" || first === "trpc" || first === "__clerk") {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  // Oude /es- en /nl-links gaan naar het korte adres.
  if (first === "es" || first === "nl") {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url);
  }
  url.pathname = `/es${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

// De app en alles wat AI-kosten maakt is alleen voor ingelogde gebruikers.
const appPage = /^(?:\/(en|es))?\/(hoy|empezar)(\/|$)/;

export default clerkIsConfigured
  ? clerkMiddleware(async (auth, request) => {
      const { pathname } = request.nextUrl;
      // De coachpagina werkt zonder inloggen.
      const isApi = pathname.startsWith("/api/") && !pathname.startsWith("/api/review");
      const page = pathname.match(appPage);

      // Inloggen is voor nu niet verplicht; zet REQUIRE_LOGIN=true om het weer aan te zetten.
      if (process.env.REQUIRE_LOGIN === "true" && (isApi || page) && !(await auth()).userId) {
        if (isApi) return Response.json({ error: "unauthorized" }, { status: 401 });
        const url = new URL(href(page![1] === "en" ? "en" : "es", "/aanmelden"), request.url);
        url.searchParams.set("redirect_url", request.url);
        return NextResponse.redirect(url);
      }
      return route(request);
    })
  : route;

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico)).*)",
    "/(api|trpc)(.*)",
  ],
};
