"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { FlowViewport, type FlowControls } from "./FlowViewport";

type Tab = { label: string; viewport: number; image: { src: string; width: number; height: number; alt: string } };

type Props = { tabs: Tab[]; label: string; hint: string; zoom: FlowControls };

/**
 * "Fluxos reajustados" (Figma, componente "Fluxos / Tabs"): abas em pílula, cada uma com o seu fluxo
 * num painel escuro que rola na horizontal. Padrão de abas do WAI-ARIA: setas, Home e End trocam de aba.
 */
export function FlowTabs({ tabs, label, hint, zoom }: Props) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const select = (index: number) => {
    const next = (index + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: tabs.length - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key]);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* No celular as abas rolam na horizontal, sem quebrar a página. */}
      <div className="-mx-gutter overflow-x-auto px-gutter lg:mx-0 lg:px-0">
        <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex w-max items-start gap-2">
          {tabs.map((tab, index) => {
            const selected = index === active;
            return (
              <button
                key={tab.label}
                ref={(element) => {
                  buttons.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${id}-panel-${index}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                // Figma: a aba ativa não tem borda (43px de altura); as outras têm borda de 1px (45px).
                // Hover no padrão do site: transição de cor de 200ms, fundo cinza-claro e texto escuro (menu de e-mail, links).
                className={`rounded-full px-5 py-3 text-body leading-[1.2] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  selected
                    ? "cursor-default bg-[#121418] font-medium text-white"
                    : "cursor-pointer border border-[#d9d9d9] text-text-secondary hover:border-text-secondary hover:bg-surface-subtle hover:text-text-primary"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
      <p aria-hidden="true" className="text-caption leading-normal text-text-secondary">
        {hint}
      </p>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== active}
        >
          <FlowViewport
            image={tab.image}
            label={tab.label}
            zoom={zoom}
            className="rounded-2xl bg-[#25252a]"
          />
        </div>
      ))}
    </div>
  );
}
