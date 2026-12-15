import { NextResponse, type NextRequest } from "next/server";

// Idioma automático na página inicial.
// - "/" serve o português (rewrite para /pt), a menos que o visitante prefira outro idioma:
//   1. o cookie LANG_COOKIE (escolha feita no seletor de idioma) sempre vence;
//   2. senão, o cabeçalho Accept-Language do navegador decide (en ou fr redirecionam);
//      um navegador só com idiomas que o site não tem (ex.: espanhol) vai para o inglês;
//   3. sem Accept-Language (robôs de busca, por exemplo), fica o português.
// - "/pt" grava a escolha do português e leva para "/": é o link para "forçar" o português.
// - "/en" e "/fr" nunca são redirecionados.
// Os valores abaixo ficam aqui (e não importados) porque o proxy roda separado do app.

const LANG_COOKIE = "lang";
const supported = ["pt", "en", "fr"] as const;
type Lang = (typeof supported)[number];
const isLang = (v: string | undefined): v is Lang => !!v && (supported as readonly string[]).includes(v);

/** Idioma preferido segundo o Accept-Language, ou undefined se o cabeçalho não existir. */
function fromAcceptLanguage(header: string | null): Lang | undefined {
  if (!header?.trim()) return undefined;
  const prefs = header
    .split(",")
    .map((part, i) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { lang: tag.split("-")[0], q: q ? Number(q.slice(2)) || 0 : 1, i };
    })
    .filter((p) => p.lang && p.lang !== "*" && p.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i);
  if (prefs.length === 0) return undefined;
  return prefs.map((p) => p.lang).find(isLang) ?? "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/pt") {
    const res = NextResponse.redirect(new URL("/", request.url), 307);
    res.cookies.set(LANG_COOKIE, "pt", { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return res;
  }

  const saved = request.cookies.get(LANG_COOKIE)?.value;
  const lang = isLang(saved) ? saved : (fromAcceptLanguage(request.headers.get("accept-language")) ?? "pt");

  if (lang !== "pt") {
    const res = NextResponse.redirect(new URL(`/${lang}`, request.url), 307);
    res.headers.set("Vary", "Accept-Language, Cookie");
    return res;
  }

  const res = NextResponse.rewrite(new URL("/pt", request.url));
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = {
  matcher: ["/", "/pt"],
};
