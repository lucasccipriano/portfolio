"use server";

import { getProject } from "@/content/projects";
import { grantCaseAccess, isCorrectPassword } from "./case-access";

export type UnlockState = { status: "idle" | "error" | "ok" };

/**
 * Confere a senha de um case protegido no servidor (a senha nunca vai para o navegador).
 * Senha certa: grava o cookie de acesso (ver case-access.ts) e a tela recarrega já com o case.
 */
export async function unlockCase(_previous: UnlockState, formData: FormData): Promise<UnlockState> {
  const slug = String(formData.get("slug") ?? "");
  const given = String(formData.get("password") ?? "");
  // Pequena espera fixa: deixa tentativas em massa lentas e não revela nada pelo tempo de resposta.
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (!getProject(slug)?.locked || !isCorrectPassword(slug, given)) return { status: "error" };
  await grantCaseAccess(slug);
  return { status: "ok" };
}
