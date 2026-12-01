import type { ReactNode } from "react";

/* Peças de layout dos cases (Figma "Resumido"), usadas pelo case da NOS e pelo da Privacy. */

export const eyebrowClass = "text-body leading-normal uppercase tracking-wide text-text-secondary";
/** Algumas seções do Figma usam o eyebrow em Medium. */
export const eyebrowMedium = `${eyebrowClass} font-medium`;
export const headingClass = "text-heading font-bold leading-[1.2] tracking-[-0.03em] text-text-primary";
/** Valores fixos do Figma no desktop (≥1024px); um pouco menores no mobile. */
export const text20 = "text-[1.125rem] leading-[1.6875rem] lg:text-[1.25rem] lg:leading-[1.875rem]"; // 20/30
export const text24 = "text-[1.25rem] leading-[1.625rem] lg:text-[1.5rem] lg:leading-[1.95rem]"; // 24/31.2
export const bodyXl = `${text20} font-normal text-black`;
/** Duas colunas do Figma: título à esquerda, conteúdo com 644px à direita. */
/** Reflexões finais (Figma): título à esquerda, texto com 755px à direita. */
export const reflectionCols = "grid gap-x-[clamp(2rem,6vw,6.375rem)] gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,47.1875rem)]";
export const twoCols = "grid gap-x-[clamp(2rem,6vw,6.375rem)] gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,40.25rem)]";

export function Section({ id, children, last = false }: { id: string; children: ReactNode; last?: boolean }) {
  return (
    <>
      <section aria-labelledby={`${id}-title`} className="py-[clamp(3.5rem,2rem+5vw,6.5rem)]">
        {children}
      </section>
      {/* Linha divisória como elemento próprio, para ter o mesmo efeito de entrada dos conteúdos. */}
      {!last && <div data-reveal aria-hidden="true" className="h-px bg-border" />}
    </>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  className = "",
  strong = false,
  loose = false,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  className?: string;
  /** Eyebrow em Medium (Problema, Desafio, Personas…). */
  strong?: boolean;
  /** Título com line-height 40px em vez de 1.2. */
  loose?: boolean;
}) {
  return (
    <div data-reveal className={className}>
      {eyebrow && <p className={strong ? eyebrowMedium : eyebrowClass}>{eyebrow}</p>}
      {/* "\n" no texto vira quebra de linha (como no Figma). */}
      <h2 id={`${id}-title`} className={`${headingClass} whitespace-pre-line ${loose ? "leading-[1.25]" : ""}`}>
        {title}
      </h2>
    </div>
  );
}
