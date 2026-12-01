"use client";

import { useState } from "react";
import { LightboxDialog } from "../../ImageLightbox";

type Props = {
  /** URL de incorporação do Google Sheets (modo mínimo, já na aba do idioma). */
  src: string;
  /** Nome do iframe para leitores de tela. */
  title: string;
  enlargeLabel: string;
  closeLabel: string;
  /** Tamanho do quadro da planilha (pode ser mais largo que o contêiner e passar da borda). */
  frameClassName?: string;
};

/**
 * Planilha do Google Sheets incorporada (somente leitura): rola nas duas direções como numa planilha de verdade.
 * Só carrega quando chega perto da tela (`loading="lazy"`).
 * Botão no canto superior direito: abre a planilha ampliada, ocupando quase a tela toda.
 */
export function SheetEmbed({ src, title, enlargeLabel, closeLabel, frameClassName = "" }: Props) {
  const [open, setOpen] = useState(false);
  const [withKeyboard, setWithKeyboard] = useState(false);

  return (
    // O botão fica no contêiner (não no quadro): com a planilha passando da borda da tela, ele continua visível.
    <div className="relative overflow-hidden">
      <div className={`overflow-hidden rounded-lg border border-[#dedede] bg-white ${frameClassName}`}>
        <iframe src={src} title={title} loading="lazy" className="block size-full border-0" />
      </div>

      <button
        type="button"
        onClick={(event) => {
          setWithKeyboard(event.detail === 0);
          setOpen(true);
        }}
        aria-label={enlargeLabel}
        title={enlargeLabel}
        // Embaixo à direita ficaria sobre as abas da planilha; em cima, sobre a área das colunas.
        className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#121418]/85 text-white shadow-lg backdrop-blur-md transition-colors duration-200 hover:bg-[#121418] focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
      </button>

      <LightboxDialog open={open} label={title} closeLabel={closeLabel} restoreFocus={withKeyboard} onClose={() => setOpen(false)}>
        {/* Espaço em cima para o botão "Fechar" do overlay. */}
        <iframe
          src={src}
          title={title}
          className="mt-14 block h-[calc(100dvh-6rem)] w-[calc(100vw-2rem)] cursor-auto rounded-card border-0 bg-white shadow-2xl sm:w-[calc(100vw-6rem)]"
        />
      </LightboxDialog>
    </div>
  );
}
