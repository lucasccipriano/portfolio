"use client";

import Image from "next/image";
import { useState, type MouseEvent } from "react";
import { useDragScroll } from "@/lib/use-drag-scroll";
import type { Locale } from "@/i18n/config";
import { ImageLightbox } from "../../ImageLightbox";

type FlowImage = { src: string; width: number; height: number; alt: string };

export type FlowControls = {
  locale: Locale;
  enlargeLabel: string;
  closeLabel: string;
  zoomInLabel: string;
  zoomOutLabel: string;
};

type Props = {
  image: FlowImage;
  /** Rótulo da região rolável (leitores de tela / foco pelo teclado). */
  label: string;
  className?: string;
  /** Textos dos botões (ampliar, zoom) e do overlay. */
  zoom: FlowControls;
};

/** Altura do painel (px); diminui proporcionalmente em telas estreitas, até 26rem. */
const VIEWPORT_HEIGHT = 800;
/** Níveis de zoom em relação ao fluxo inteiro na altura do painel (1 = altura do painel). */
const ZOOM_LEVELS = [0.5, 0.75, 1, 1.5, 2, 3];

const controlClass =
  "flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#121418] shadow-lg backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-default disabled:opacity-40 disabled:hover:bg-white/90";

/**
 * Painel escuro com um fluxo do case.
 * - O fluxo ocupa a altura do painel (800px) e rola na horizontal: roda/trackpad, toque e, no mouse, arrastando.
 * - Teclado: o painel recebe foco e as setas rolam o conteúdo.
 * - Canto superior direito: botão de ampliar (overlay na altura da tela) e, abaixo, zoom in / zoom out.
 *   O zoom mantém no centro o ponto que estava no centro do painel.
 */
export function FlowViewport({ image, label, className = "", zoom: controls }: Props) {
  const { ref: scroller, dragging, handlers } = useDragScroll<HTMLDivElement>();
  const [open, setOpen] = useState(false);
  const [withKeyboard, setWithKeyboard] = useState(false);
  const [level, setLevel] = useState(ZOOM_LEVELS.indexOf(1));
  const scale = ZOOM_LEVELS[level];

  const changeZoom = (event: MouseEvent<HTMLButtonElement>, step: number) => {
    const next = Math.min(ZOOM_LEVELS.length - 1, Math.max(0, level + step));
    if (next === level) return;
    // Ponto central visível, em proporção do conteúdo: reposicionado depois do novo tamanho.
    const region = event.currentTarget.closest("[data-flow]")?.querySelector<HTMLElement>("[role=region]");
    const cx = region ? (region.scrollLeft + region.clientWidth / 2) / region.scrollWidth : 0;
    const cy = region ? (region.scrollTop + region.clientHeight / 2) / region.scrollHeight : 0;
    setLevel(next);
    if (!region) return;
    requestAnimationFrame(() => {
      region.scrollLeft = cx * region.scrollWidth - region.clientWidth / 2;
      region.scrollTop = cy * region.scrollHeight - region.clientHeight / 2;
    });
  };

  return (
    <div className="relative" data-flow="">
      <div
        ref={scroller}
        role="region"
        aria-label={label}
        tabIndex={0}
        {...handlers}
        style={{
          height: `min(${VIEWPORT_HEIGHT}px, max(26rem, calc((100vw - 2rem) * ${(VIEWPORT_HEIGHT / 1312).toFixed(4)})))`,
        }}
        // flex + m-auto no filho: com zoom out, o fluxo fica centralizado; maior que o painel, rola normalmente.
        className={`flex overflow-auto overscroll-x-contain focus-visible:outline-2 focus-visible:outline-offset-2 ${dragging ? "cursor-grabbing" : "cursor-grab"} ${className}`}
      >
        <div className="m-auto shrink-0" style={{ height: `${scale * 100}%`, aspectRatio: `${image.width} / ${image.height}` }}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            unoptimized
            draggable={false}
            loading="lazy"
            className="block size-full max-w-none select-none"
          />
        </div>
      </div>

      <div className="absolute top-[clamp(0.75rem,2vw,1.5rem)] right-[clamp(0.75rem,2vw,1.5rem)] flex flex-col gap-2">
        <button
          type="button"
          onClick={(event) => {
            setWithKeyboard(event.detail === 0);
            setOpen(true);
          }}
          aria-label={controls.enlargeLabel}
          title={controls.enlargeLabel}
          className={controlClass}
        >
          {/* Expandir: setas para os cantos. */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={(event) => changeZoom(event, 1)}
          disabled={level === ZOOM_LEVELS.length - 1}
          aria-label={controls.zoomInLabel}
          title={controls.zoomInLabel}
          className={controlClass}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
        <button
          type="button"
          onClick={(event) => changeZoom(event, -1)}
          disabled={level === 0}
          aria-label={controls.zoomOutLabel}
          title={controls.zoomOutLabel}
          className={controlClass}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
            <path d="M5 12h14" />
          </svg>
        </button>
        {/* Anuncia o nível de zoom a leitores de tela. */}
        <span className="sr-only" aria-live="polite">
          {Math.round(scale * 100)}%
        </span>
      </div>

      <ImageLightbox
        item={open ? { image: { src: image.src, width: image.width, height: image.height }, alt: { en: image.alt, "pt-br": image.alt } } : null}
        locale={controls.locale}
        closeLabel={controls.closeLabel}
        restoreFocus={withKeyboard}
        pan
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
