import { NextResponse, type NextRequest } from "next/server";
/** « / » mène à la langue du visiteur (français par défaut) ; une adresse sans langue mène à sa version française. */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const url = req.nextUrl.clone();
  if (pathname === "/") {
    const first = (req.headers.get("accept-language") ?? "").split(",").map((s) => s.trim().slice(0, 2).toLowerCase()).find((c) => ["fr", "ar", "en"].includes(c));
    url.pathname = `/${first ?? "fr"}`;
    const r = NextResponse.redirect(url, 307);
    r.headers.set("Vary", "Accept-Language");
    return r;
  }
  url.pathname = `/fr${pathname}`;
  return NextResponse.redirect(url, 308);
}
export const config = { matcher: ["/", "/((?!fr(?:/|$)|ar(?:/|$)|en(?:/|$)|operations|espace|connexion|acces|api|_next|.*\\..*).+)"] };
