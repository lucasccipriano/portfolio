import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { caseAccessCookie } from "./case-access-cookie";

/**
 * Acesso aos cases protegidos por senha (só no servidor; a senha nunca vai para o navegador).
 *
 * - Cada case protegido tem a senha numa variável de ambiente (na Vercel: Settings → Environment Variables).
 *   Sem a variável definida, nenhuma senha é aceita e o case continua bloqueado.
 * - Senha certa: o navegador recebe um cookie httpOnly com um token derivado da senha (HMAC).
 *   O cookie é de uso único: a página recarrega, o case é entregue e o proxy apaga o cookie
 *   na mesma resposta (ver proxy.ts). Assim, toda nova visita ao case pede a senha de novo.
 *   Validade curta (5 min) só como garantia, caso a página não chegue a recarregar.
 *   Trocar a senha invalida os tokens antigos.
 * - A página só renderiza o conteúdo do case quando o token confere: sem ele, o HTML entregue
 *   tem apenas a tela de desbloqueio.
 */

const PASSWORD_ENV: Record<string, string> = {
  "privacy-login": "PRIVACY_CASE_PASSWORD",
};

const MAX_AGE = 60 * 5;

const passwordFor = (slug: string) => {
  const name = PASSWORD_ENV[slug];
  return name ? (process.env[name] ?? "") : "";
};

const tokenFor = (slug: string, password: string) =>
  createHmac("sha256", password).update(`case:${slug}`).digest("base64url");

/** Comparação em tempo constante (não revela nada pelo tempo de resposta). */
function sameText(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function isCorrectPassword(slug: string, given: string) {
  const expected = passwordFor(slug);
  return Boolean(expected && given) && sameText(given, expected);
}

/** Libera o case para este navegador (só em Server Function: é onde dá para gravar cookie). */
export async function grantCaseAccess(slug: string) {
  (await cookies()).set(caseAccessCookie(slug), tokenFor(slug, passwordFor(slug)), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

/** Este navegador já desbloqueou o case? (lê cookie: em página com Cache Components, chamar dentro de <Suspense>). */
export async function hasCaseAccess(slug: string) {
  const expected = passwordFor(slug);
  const token = (await cookies()).get(caseAccessCookie(slug))?.value;
  return Boolean(expected && token) && sameText(token!, tokenFor(slug, expected));
}
