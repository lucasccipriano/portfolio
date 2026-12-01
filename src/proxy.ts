import { NextResponse, type NextRequest } from "next/server";
import { caseAccessCookie } from "@/lib/case-access-cookie";
import { activeLocales, fallbackLocale, isActiveLocale, LOCALE_COOKIE, locales, type Locale } from "@/i18n/config";

/**
 * Escolhe o idioma de quem chega sem idioma na URL (ex.: "/" ou "/work/x").
 *
 * Ordem de decisão:
 * 1. Escolha manual salva no cookie (seletor PT/EN do header).
 * 2. Padrão: EN (para todos, sem olhar país nem idioma do navegador).
 *
 * As rotas /pt-br e /en nunca são redirecionadas, então buscadores e IAs
 * conseguem rastrear as duas versões (ligadas por hreflang).
 */
function pickLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && isActiveLocale(saved)) return saved;

  return fallbackLocale;
}

/**
 * Case protegido: o cookie de acesso vale para uma única abertura da página.
 * Na requisição que abre o case (GET com o cookie), a página ainda recebe o cookie e entrega o case,
 * e a resposta já o apaga. Assim, toda nova visita (voltar da home, recarregar, trocar o idioma) pede a senha.
 * O envio da senha (POST da Server Function) chega sem o cookie e passa direto.
 */
function consumeCaseAccess(request: NextRequest, pathname: string) {
  const slug = /^\/[^/]+\/work\/([^/]+)\/?$/.exec(pathname)?.[1];
  if (!slug || request.method !== "GET") return;
  const name = caseAccessCookie(slug);
  if (!request.cookies.has(name)) return;

  const response = NextResponse.next();
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  response.headers.append("Set-Cookie", `${name}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secure}`);
  // O case aberto nunca fica em cache (nem compartilhado, nem no navegador).
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const prefix = locales.find((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
  if (prefix && activeLocales.includes(prefix)) return consumeCaseAccess(request, pathname);

  // Idioma oculto (ex.: inglês desligado em ENGLISH_ENABLED): leva para a mesma página no idioma publicado.
  // 307 (temporário), porque o idioma volta a ser publicado depois.
  if (prefix) {
    const url = request.nextUrl.clone();
    url.pathname = `/${fallbackLocale}${pathname.slice(prefix.length + 1)}`;
    return NextResponse.redirect(url, 307);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url, 307);
  // A resposta depende de quem pede (cookie de idioma): nunca guardar em cache compartilhado.
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Vary", "Cookie");
  return response;
}

export const config = {
  matcher: [
    // Tudo, menos arquivos internos, arquivos com extensão (imagens, fontes, robots.txt, sitemap.xml, llms.txt…)
    "/((?!_next|api|.*\\..*).*)",
  ],
};
