import { NextResponse, type NextRequest } from "next/server";

// O português é servido na raiz: "/" mostra a página de /pt sem mudar o endereço,
// e quem acessar /pt é levado para "/" (um único endereço por idioma).
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/pt") {
    return NextResponse.redirect(new URL("/", request.url), 308);
  }
  return NextResponse.rewrite(new URL("/pt", request.url));
}

export const config = {
  matcher: ["/", "/pt"],
};
