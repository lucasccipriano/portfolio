import type { CSSProperties } from "react";
import type { PrivacyCaseContent } from "@/content/cases/privacy-login";

type Matrix = PrivacyCaseContent["priority"]["matrix"];
type Priority = "now" | "next" | "later";
type Kind = "current" | "new";

/** Quadro do Figma: 819 × 538. Tudo é medido em % / cqw dele, então o desenho escala junto com a largura. */
const W = 819;
const H = 538;
const x = (px: number) => `${(px / W) * 100}%`;
const y = (px: number) => `${(px / H) * 100}%`;
const cq = (px: number) => `${(px / W) * 100}cqw`;

const priorityColor: Record<Priority, string> = { now: "#eb0008", next: "#ffcf00", later: "#4aa700" };
const kindColor: Record<Kind, string> = { current: "#ffbdf2", new: "#6ca9ff" };

/** Post-its na ordem de `matrix.notes` (Figma, nó 521:503): posição, tamanho, tipo de fluxo e prioridade. */
const notes: { left: number; top: number; height: number; kind: Kind; priority: Priority; small?: boolean }[] = [
  { left: 355, top: 47, height: 110, kind: "current", priority: "now" },
  { left: 214, top: 102, height: 110, kind: "current", priority: "next" },
  { left: 473, top: 351, height: 121, kind: "current", priority: "later" },
  { left: 92, top: 288, height: 110, kind: "current", priority: "later" },
  { left: 237, top: 352, height: 120, kind: "current", priority: "later" },
  { left: 473, top: 47, height: 110, kind: "new", priority: "now" },
  { left: 650, top: 273, height: 110, kind: "new", priority: "later" },
  { left: 355, top: 352, height: 120, kind: "new", priority: "next", small: true },
];

const noteShadow = "0 1px 4px rgba(12,12,13,0.1), 0 1px 4px rgba(12,12,13,0.05)";

/**
 * Matriz de esforço × impacto da priorização (post-its sobre dois eixos, com legendas).
 * Texto em HTML (não imagem): cada post-it diz também, para leitores de tela, o tipo de fluxo e a prioridade.
 * Fonte: Satoshi, a do site (o Figma usa Inter neste quadro).
 * No celular mantém uma largura mínima legível e rola na horizontal.
 */
export function EffortImpactMatrix({ matrix }: { matrix: Matrix }) {
  const kindLabel = (kind: Kind) => (kind === "new" ? matrix.legendKind.new : matrix.legendKind.current);

  return (
    <div className="-mx-gutter overflow-x-auto px-gutter lg:mx-0 lg:px-0">
      <figure
        aria-label={matrix.label}
        className="relative aspect-[819/538] w-full min-w-[40rem] overflow-hidden rounded-lg bg-[#f9f9f9] text-[#1e1e1e] [container-type:inline-size]"
      >
        <p className="absolute whitespace-pre-line leading-normal" style={{ left: x(24), top: y(18), fontSize: cq(18) }}>
          <span className="font-bold">{matrix.title.split("\n")[0]}</span>
          {"\n"}
          {matrix.title.split("\n")[1]}
        </p>

        {/* Eixos: impacto (horizontal) e esforço (vertical, setas do Figma). */}
        {/* eslint-disable @next/next/no-img-element -- setas vetoriais do Figma */}
        <div aria-hidden="true" className="absolute" style={{ inset: "46.14% 4.93% 53.86% 11.18%" }}>
          <div className="absolute" style={{ inset: `-${cq(8.36)} -0.17% -${cq(8.36)} 0` }}>
            <img src="/images/work/privacy/matrix/arrow-impact.svg" alt="" className="block size-full max-w-none" />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute flex items-center justify-center [container-type:size]"
          style={{ inset: "3.94% 50.09% 11.83% 49.91%" }}
        >
          <div className="relative h-0 w-[100cqh] flex-none -rotate-90">
            {/* Dentro deste contêiner, cqw/cqh se referem a ele: a espessura da seta é proporcional ao comprimento (Figma: 8.64 de 454). */}
            <div className="absolute" style={{ inset: "-1.903cqh -0.26% -1.903cqh 0" }}>
              <img src="/images/work/privacy/matrix/arrow-effort.svg" alt="" className="block size-full max-w-none" />
            </div>
          </div>
        </div>
        {/* eslint-enable @next/next/no-img-element */}
        <p className="absolute font-bold" style={{ left: x(24), top: `calc(50% - ${cq(31)})`, fontSize: cq(16) }}>
          {matrix.effort}
        </p>
        <p className="absolute font-bold" style={{ left: `calc(50% - ${cq(29.5)})`, top: y(501.6), fontSize: cq(15.14) }}>
          {matrix.impact}
        </p>

        <ul>
          {notes.map((note, index) => (
            <li
              key={matrix.notes[index]}
              className="absolute flex flex-col justify-between overflow-hidden font-medium leading-normal text-black"
              style={
                {
                  left: x(note.left),
                  top: y(note.top),
                  width: x(110),
                  height: y(note.height),
                  padding: cq(12),
                  fontSize: cq(note.small ? 12 : 13),
                  backgroundColor: kindColor[note.kind],
                  boxShadow: noteShadow,
                } as CSSProperties
              }
            >
              <span>
                {matrix.notes[index]}
                <span className="sr-only">
                  {" "}
                  ({kindLabel(note.kind)}, {matrix.legendPriority[note.priority]})
                </span>
              </span>
              <span
                aria-hidden="true"
                className="block shrink-0 rounded-full ring-2 ring-white"
                style={{ width: cq(24), height: cq(24), backgroundColor: priorityColor[note.priority] }}
              />
            </li>
          ))}
        </ul>

        {/* Legendas: prioridade (bolinhas) e tipo de fluxo (cor do post-it). */}
        <ul aria-hidden="true" className="absolute flex flex-col font-semibold" style={{ left: x(24), top: y(438), gap: cq(8), fontSize: cq(14) }}>
          {(["now", "next", "later"] as const).map((priority) => (
            <li key={priority} className="flex items-center" style={{ gap: cq(8) }}>
              <span className="block rounded-full" style={{ width: cq(20), height: cq(20), backgroundColor: priorityColor[priority] }} />
              {matrix.legendPriority[priority]}
            </li>
          ))}
        </ul>
        <ul aria-hidden="true" className="absolute flex flex-col font-semibold" style={{ left: x(674), top: y(458), gap: cq(8), fontSize: cq(14) }}>
          {(["new", "current"] as const).map((kind) => (
            <li key={kind} className="flex items-center" style={{ gap: cq(8) }}>
              <span className="block" style={{ width: cq(24), height: cq(24), backgroundColor: kindColor[kind], boxShadow: noteShadow }} />
              {kindLabel(kind)}
            </li>
          ))}
        </ul>
      </figure>
    </div>
  );
}
