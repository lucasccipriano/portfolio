import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Project } from "@/content/projects";
import type { PrivacyCaseContent } from "@/content/cases/privacy-login";
import { revealDelay } from "@/lib/reveal";
import { BeforeAfter } from "../BeforeAfter";
import { CaseVideo } from "../CaseVideo";
import { bodyXl, eyebrowClass, eyebrowMedium, headingClass, reflectionCols, Section, SectionHeader, text20, text24, twoCols } from "../CaseSection";
import { RichText } from "../RichText";
import { ZoomableImage } from "../ZoomableImage";
import { EffortImpactMatrix } from "./EffortImpactMatrix";
import { FlowTabs } from "./FlowTabs";
import { StackList } from "../StackList";
import { stackItemClass } from "@/lib/stack";
import { FlowViewport } from "./FlowViewport";
import { SheetEmbed } from "./SheetEmbed";

type Props = { project: Project; content: PrivacyCaseContent; locale: Locale };

const pad2 = (n: number) => String(n).padStart(2, "0");

/** Texto 18/27 dos blocos de processo (Figma). */
const body18 = "text-[1.0625rem] leading-[1.6] text-black lg:text-[1.125rem] lg:leading-[1.6875rem]";
/** Título 24 bold dos blocos de processo (Figma: Satoshi Bold 24, -0.72px). */
const blockTitle = "text-[1.375rem] font-bold leading-[1.25] tracking-[-0.03em] text-text-primary lg:text-[1.5rem] whitespace-pre-line";
/** Texto + figura (Figma: coluna de texto com 421px, 72px de espaço). */
// minmax(0,1fr) no celular: figuras largas (matriz) rolam por dentro em vez de alargar a página.
const textFigure = "grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,26.3125rem)_minmax(0,1fr)] lg:gap-[4.5rem]";

/** Enquadramento das telas de "Como os usuários ficavam bloqueados" (Figma: proporção e recorte de cada uma). */
const investigationFrames = [
  { ratio: 891 / 514, imageClassName: undefined },
  { ratio: 867 / 448, imageClassName: "!left-[-7.42%] !top-0 !h-[111.32%] !w-[114.83%] max-w-none" },
  { ratio: 867 / 448, imageClassName: "!left-[-1.95%] !top-0 !w-[103.89%] max-w-none" },
];

/** Cores dos tipos de anotação OAES (Figma: Foundation Lime / Yellow / Red / Blue). */
const oaesStyle: Record<PrivacyCaseContent["oaes"]["types"][number]["kind"], { card: string; icon: string }> = {
  observation: { card: "bg-[#bcd700] text-[#121418]", icon: "observation" },
  alert: { card: "bg-[#ffcf00] text-[#121418]", icon: "alert" },
  // Texto branco: o vermelho passa 4.5:1; o azul do Figma (#287FF8) não passa com texto de 14px,
  // então foi escurecido para #1a66d6 (5.3:1).
  error: { card: "bg-[#eb0008] text-white", icon: "error" },
  suggestion: { card: "bg-[#1a66d6] text-white", icon: "suggestion" },
};

/** Cards da solução (Figma: título Medium 20/30 e texto 16/21 cinza). */
const cardTitle = `${text20} font-medium tracking-[-0.03em] text-text-primary`;
const cardText = "text-body leading-[1.3125rem] text-text-secondary";
/** Texto 20/26 dos resultados (Figma). */
const text20Tight = "text-[1.125rem] leading-[1.5rem] lg:text-[1.25rem] lg:leading-[1.625rem]";

/**
 * Case da Privacy: redesign do login e do fluxo de conta bloqueada (Figma "Privacy", nó 476:1756).
 * Mesma linguagem visual do case da NOS (CaseSection): abertura centralizada, TL;DR, resumo com ficha,
 * problema, processo e blocos de texto + figura. Só é renderizado depois do desbloqueio por senha.
 */
export function PrivacyCase({ project, content: c, locale }: Props) {
  const zoomLabels = { locale, enlargeLabel: c.labels.enlarge, closeLabel: c.labels.close };
  const flowZoom = {
    locale,
    enlargeLabel: c.labels.enlargeFlow,
    closeLabel: c.labels.close,
    zoomInLabel: c.labels.zoomIn,
    zoomOutLabel: c.labels.zoomOut,
  };

  return (
    <article>
      {/* ---------- Abertura ---------- */}
      <header className="container-page pt-[clamp(2.5rem,1rem+5vw,5rem)] text-center">
        <h1 className="reveal-intro mx-auto max-w-[14em] text-case-title font-medium tracking-[-0.03em] text-balance">
          {project.title[locale]}
        </h1>
        <p style={revealDelay(120)} className={`reveal-intro mx-auto mt-6 max-w-[60.5rem] ${text24} font-normal text-balance text-text-secondary`}>
          {project.summary[locale]}
        </p>
      </header>

      {/* Capa (Figma: logo da Privacy sobre bege, 1312 × 738, cantos de 24px): vídeo do logo animado. */}
      <div style={revealDelay(240)} className="reveal-intro container-page mt-[clamp(2.5rem,1.5rem+3vw,4.5rem)]">
        <CaseVideo
          webm={c.hero.video}
          poster={c.hero.src}
          description={c.hero.alt}
          pauseLabel={c.labels.pauseVideo}
          playLabel={c.labels.playVideo}
          enlargeLabel={c.labels.enlargeVideo}
          closeLabel={c.labels.close}
          className="rounded-[1.5rem]"
          sizes="(min-width: 1440px) 1312px, calc(100vw - 2 * var(--spacing-gutter))"
          preload
        />
      </div>

      <div className="container-page">
        {/* ---------- TL;DR + números ---------- */}
        <section aria-labelledby="tldr-title" className="pt-[clamp(3.5rem,2rem+5vw,6.5rem)]">
          {/* minmax(0,1fr) também no mobile: sem isso a coluna única cresce até a largura dos 3 números
              e empurra os textos para fora da tela. No desktop, o título nunca fica com menos que a própria largura. */}
          <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 lg:grid-cols-[max-content_minmax(0,68.1875rem)] lg:justify-between">
            <h2 data-reveal id="tldr-title" className="text-body font-medium leading-[1.2] tracking-[-0.03em] text-text-primary">
              {c.labels.tldr}
            </h2>
            <div className="flex flex-col gap-10">
              <dl data-reveal className="flex flex-col gap-6">
                {c.tldr.map((row) => (
                  <div key={row.label} className="grid gap-2 border-b border-[#eee] pb-4 last:border-b-0 last:pb-0 sm:grid-cols-[12.5rem_minmax(0,1fr)] sm:gap-4">
                    <dt className="text-body-xl font-medium leading-[1.875rem] text-text-secondary">{row.label}</dt>
                    <dd className="text-[1.0625rem] leading-[1.625rem] text-black lg:text-[1.125rem]">{row.text}</dd>
                  </div>
                ))}
              </dl>
              {/* Números do resultado (Figma "Challenge Item"): colunas de 312px com 8px de respiro vertical e,
                  entre elas, uma linha vertical de 99px no meio do espaço que sobra (16px de folga de cada lado).
                  A 2ª e a 3ª colunas ocupam o espaço livre e desenham a linha no próprio fundo (::before),
                  para o <dl> continuar só com pares <dt>/<dd>. */}
              <dl data-reveal style={revealDelay(120)} className="flex flex-col items-center gap-8 md:flex-row md:gap-4">
                {c.metrics.map((metric, index) => (
                  <div
                    key={metric.value}
                    className={`flex flex-col-reverse items-center gap-2 py-2 text-center text-black ${
                      index === 0
                        ? "md:min-w-0 md:flex-1 xl:w-[19.5rem] xl:flex-none"
                        : "relative md:min-w-0 md:flex-1 md:items-end md:before:absolute md:before:top-1/2 md:before:left-[max(0px,calc((100%-20.5rem)/2))] md:before:h-[6.1875rem] md:before:w-px md:before:-translate-y-1/2 md:before:bg-[#eee]"
                    }`}
                  >
                    <dt className="text-[1.125rem] leading-[1.625rem] md:w-[19.5rem] md:max-w-full lg:text-[1.25rem]">{metric.label}</dt>
                    <dd className="text-[2.5rem] font-medium leading-[1.35] whitespace-nowrap md:w-[19.5rem] md:max-w-full lg:text-[3rem]">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </div>

      {/* Capa de ambiente, de ponta a ponta (Figma: 1440 × 810). */}
      <div data-reveal className="mt-[clamp(3.5rem,2rem+5vw,6.5rem)]">
        <div className="relative aspect-video w-full overflow-hidden bg-white">
          <Image src={c.cover.src} alt={c.cover.alt} fill sizes="100vw" quality={90} className="object-cover" />
        </div>
      </div>

      <div className="container-page">
        {/* ---------- Resumo + ficha ---------- */}
        <Section id="summary">
          <div className="grid gap-x-12 lg:grid-cols-[minmax(0,40.25rem)_minmax(0,35.375rem)] lg:grid-rows-[auto_1fr] lg:items-end lg:justify-between">
            <h2 data-reveal id="summary-title" className={`${headingClass} lg:col-start-1`}>
              {c.labels.summary}
            </h2>
            <div data-reveal className="mt-6 flex flex-col gap-6 lg:col-start-1">
              {c.summary.map((paragraph) => (
                <p key={paragraph} className={bodyXl}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div
              data-reveal
              style={revealDelay(120)}
              className="mt-12 flex flex-col gap-12 lg:col-start-2 lg:row-start-2 lg:mt-6 lg:h-full lg:justify-between"
            >
              <div>
                <h3 className="text-body-xl font-medium leading-normal text-[#333]">{c.labels.team}</h3>
                <dl className="mt-3 grid grid-cols-2 gap-x-[clamp(1.5rem,6.12vw,5.5rem)] gap-y-6">
                  {c.team.map((member) => (
                    <div key={member.name} className="flex flex-col">
                      <dt className="text-body leading-[1.95] text-text-secondary">{member.role}</dt>
                      {/* Figma: nome em uma linha e sobrenome na seguinte. */}
                      <dd className="text-body font-medium leading-normal text-black">
                        {member.name.split(" ").map((part, index) => (
                          <span key={part} className="block">
                            {index > 0 && <span className="sr-only"> </span>}
                            {part}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              {/* Figma: timeline e plataforma em uma linha cada, com 109px entre elas. */}
              <dl className="flex flex-wrap gap-x-[clamp(2rem,7.57vw,6.8125rem)] gap-y-6">
                <div className="flex flex-col gap-[0.8125rem]">
                  <dt className="text-body-xl font-medium leading-normal text-[#333]">{c.labels.timeline}</dt>
                  <dd className="text-body font-medium leading-normal whitespace-nowrap text-text-secondary">{c.timeline}</dd>
                </div>
                <div className="flex flex-col gap-[0.8125rem]">
                  <dt className="text-body-xl font-medium leading-normal text-[#333]">{c.labels.platform}</dt>
                  <dd className="text-body font-medium leading-normal text-text-secondary">{c.platform}</dd>
                </div>
              </dl>
            </div>
          </div>
        </Section>

        {/* ---------- Problema + impacto + antes/depois ---------- */}
        <section aria-labelledby="problem-title" className="pt-[clamp(3.5rem,2rem+5vw,6.5rem)]">
          <div className={twoCols}>
            <SectionHeader id="problem" eyebrow={c.problem.eyebrow} title={c.problem.title} className="max-w-[28rem]" strong loose />
            <div data-reveal style={revealDelay(120)} className="flex flex-col gap-10 lg:pt-[1.375rem]">
              {c.problem.paragraphs.map((paragraph) => (
                <p key={paragraph} className={`${bodyXl} whitespace-pre-line tracking-[-0.02em]`}>
                  <RichText text={paragraph} />
                </p>
              ))}
            </div>
          </div>

          <div data-reveal className={`${twoCols} mt-[clamp(3rem,1rem+4.5vw,5rem)] pb-6`}>
            <p id="impact-intro" className="text-body-xl leading-[1.35] tracking-[-0.02em] text-text-primary">
              {c.problem.impactIntro}
            </p>
            <ol aria-labelledby="impact-intro" className="flex flex-col gap-6">
              {c.problem.impacts.map((impact, index) => (
                <li key={impact} className="text-body-xl font-medium leading-[1.875rem] text-black">
                  <span aria-hidden="true">{pad2(index + 1)}. </span>
                  <RichText text={impact} />
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {/* Antes x depois, de ponta a ponta (Figma: 1440 × 810). Como no Figma, a nova tela fica à esquerda
          e a antiga à direita: assim o formulário de login das duas aparece com o divisor no meio. */}
      <figure data-reveal className="mt-[clamp(3rem,1rem+4.5vw,5rem)]">
        <BeforeAfter
          label={c.labels.compareLabel}
          ratio={16 / 9}
          handleSrc="/images/work/privacy/compare-handle.svg"
          showLabels={false}
          // Fundo branco: sem frestas escuras nas bordas do quadro (as telas têm fundo claro).
          background="bg-white"
          left={{ ...c.comparison.after, label: c.labels.compareAfter, file: "login-new" }}
          right={{
            ...c.comparison.before,
            label: c.labels.compareBefore,
            file: "login-old",
            // Figma: tela antiga na largura toda do quadro, com 115,47% da altura, alinhada ao topo.
            imageClassName: "!h-[115.47%] object-cover",
          }}
        />
        <figcaption className={`${eyebrowMedium} mt-6 text-center`}>{c.comparison.caption}</figcaption>
      </figure>

      <div className="container-page">
        {/* ---------- Processo ---------- */}
        <Section id="process">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,26.3125rem)_minmax(0,47.125rem)] lg:justify-between">
            <SectionHeader id="process" eyebrow={c.process.eyebrow} title={c.process.title} strong loose />
            <ol data-reveal style={revealDelay(120)} className="flex flex-col gap-4 lg:pt-6">
              {c.process.steps.map((step, index) => (
                <li key={step} className={`${text24} font-medium text-black`}>
                  <span aria-hidden="true">{pad2(index + 1)}. </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* ---------- Análise dos fluxos + mapa ---------- */}
        <Section id="flows">
          <div data-reveal>
            <p className={eyebrowMedium}>{c.flows.eyebrow}</p>
            <h2 id="flows-title" className={blockTitle}>
              {c.flows.title}
            </h2>
          </div>
          <div data-reveal style={revealDelay(120)} className={`mt-6 grid gap-8 ${body18} lg:grid-cols-[minmax(0,33.3125rem)_minmax(0,40.25rem)] lg:gap-16`}>
            <div className="flex flex-col gap-4">
              <p className="max-w-[26.3125rem]">{c.flows.intro}</p>
              <p>
                <RichText text={c.flows.mapped} />
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p id="flows-findings" className="font-bold">
                {c.flows.findingsTitle}
              </p>
              <ul aria-labelledby="flows-findings" className="list-disc ps-7">
                {c.flows.findings.map((finding) => (
                  <li key={finding}>{finding}</li>
                ))}
              </ul>
            </div>
          </div>
          <div data-reveal className="mt-12 flex flex-col gap-6">
            <p aria-hidden="true" className="text-caption leading-normal text-text-secondary">
              {c.labels.dragHint}
            </p>
            <FlowViewport
              image={c.flows.diagram}
              label={c.flows.title}
              zoom={flowZoom}
              className="rounded-2xl bg-[#18181b]"
            />
          </div>
        </Section>

        {/* ---------- OAES ---------- */}
        <Section id="oaes">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,26.3125rem)_minmax(0,51.1875rem)] lg:gap-[4.5rem]">
            <div className="flex flex-col gap-6">
              <div data-reveal>
                <p className={eyebrowMedium}>{c.oaes.eyebrow}</p>
                <h2 id="oaes-title" className={blockTitle}>
                  {c.oaes.title}
                </h2>
              </div>
              <div data-reveal style={revealDelay(80)} className={`flex flex-col gap-6 ${body18}`}>
                {c.oaes.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <RichText text={paragraph} />
                  </p>
                ))}
              </div>
            </div>
            {/* Os 4 tipos de anotação (Figma: cartões coloridos sobre fundo cinza-claro). */}
            <div data-reveal style={revealDelay(120)} className="rounded-[0.35rem] bg-[#f9f9f9] p-[clamp(1rem,4vw,5.25rem)] lg:flex lg:min-h-[22.875rem] lg:items-center">
              <ul className="grid w-full gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-5">
                {c.oaes.types.map((type) => (
                  <li key={type.kind} className={`flex flex-col gap-3 rounded-[0.366rem] p-4 ${oaesStyle[type.kind].card}`}>
                    <p className="flex items-center gap-2 text-body font-medium leading-normal">
                      {/* eslint-disable-next-line @next/next/no-img-element -- ícone vetorial do Figma */}
                      <img src={`/images/work/privacy/oaes/${oaesStyle[type.kind].icon}.svg`} alt="" width={23} height={23} className="size-[1.4657rem]" />
                      {type.title}
                    </p>
                    <p className="text-caption font-medium leading-normal">{type.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* ---------- Raio-x (a planilha do Google Sheets passa da borda direita, como no Figma) ---------- */}
        <Section id="xray">
          <div className={`${textFigure} lg:grid-cols-[minmax(0,28.875rem)_minmax(0,1fr)]`}>
            <div className="flex flex-col gap-6">
              <div data-reveal>
                <p className={eyebrowMedium}>{c.xray.eyebrow}</p>
                <h2 id="xray-title" className={blockTitle}>
                  {c.xray.title}
                </h2>
              </div>
              <div data-reveal style={revealDelay(80)} className={`flex flex-col gap-6 ${body18}`}>
                {c.xray.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <RichText text={paragraph} />
                  </p>
                ))}
              </div>
            </div>
            <div data-reveal style={revealDelay(120)} className="lg:-mr-gutter lg:overflow-hidden">
              {/* Figma: 1001 × 545, passando da borda direita da página (cortada no fim da tela). */}
              <SheetEmbed
                src={c.xray.sheet.src}
                title={c.xray.sheet.title}
                enlargeLabel={c.labels.enlargeSheet}
                closeLabel={c.labels.close}
                frameClassName="aspect-[1001/545] w-full lg:w-[113.4%]"
              />
            </div>
          </div>
        </Section>

        {/* ---------- Priorização + matriz ---------- */}
        <Section id="priority">
          <div className={textFigure}>
            <div className="flex flex-col gap-6">
              <div data-reveal>
                <p className={eyebrowMedium}>{c.priority.eyebrow}</p>
                <h2 id="priority-title" className={blockTitle}>
                  {c.priority.title}
                </h2>
              </div>
              <div data-reveal style={revealDelay(80)} className={`flex flex-col gap-6 ${body18}`}>
                {c.priority.paragraphs.map((paragraph) => (
                  <p key={paragraph}>
                    <RichText text={paragraph} />
                  </p>
                ))}
              </div>
            </div>
            <div data-reveal style={revealDelay(120)}>
              <EffortImpactMatrix matrix={c.priority.matrix} />
            </div>
          </div>
        </Section>

        {/* ---------- Como os usuários ficavam bloqueados ---------- */}
        <Section id="investigation">
          {/* Mesmo empilhamento do case da NOS: a introdução fica parada e os cards sobem um por cima do outro. */}
          <StackList
            className="flex flex-col gap-14 lg:gap-10"
            lead={
              <div data-reveal className="max-w-[75rem] pb-14 lg:pb-10">
                <p className="text-body uppercase leading-normal tracking-[0.01em] text-text-secondary">{c.investigation.eyebrow}</p>
                <h2 id="investigation-title" className={headingClass}>
                  {c.investigation.title}
                </h2>
                <p className={`${bodyXl} mt-6`}>{c.investigation.intro}</p>
              </div>
            }
          >
            {c.investigation.findings.map((finding, index) => (
              <li
                key={finding.title}
                // Desktop: só o primeiro card entra com fade (os outros chegam cobrindo o anterior).
                data-reveal=""
                data-stack-reveal={index === 0 ? undefined : ""}
                className={`${stackItemClass} grid content-start items-center gap-8 lg:grid-cols-[minmax(0,26.3125rem)_minmax(0,1fr)] lg:gap-6`}
              >
                <div className={`flex h-full flex-col justify-center gap-3 ${index < c.investigation.findings.length - 1 ? "border-b border-border pb-10 lg:justify-between lg:pb-0" : ""}`}>
                  <div className="flex flex-col gap-3">
                    <h3 className={`${text24} font-medium tracking-[-0.03em] text-text-primary`}>
                      <span aria-hidden="true">{index + 1}. </span>
                      {finding.title}
                    </h3>
                    <p className="text-[1.0625rem] leading-normal text-black lg:text-[1.125rem]">{finding.text}</p>
                    <ul className="mt-3 flex list-disc flex-col gap-3 ps-6 text-body leading-normal text-black">
                      {finding.bullets.map((bullet) => (
                        <li key={bullet.lead}>
                          <strong className="font-bold">{bullet.lead}</strong> {bullet.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <ZoomableImage
                  {...zoomLabels}
                  src={finding.image.src}
                  alt={finding.image.alt}
                  ratio={investigationFrames[index].ratio}
                  imageClassName={investigationFrames[index].imageClassName}
                  sizes="(min-width: 1440px) 867px, (min-width: 1024px) 60vw, 100vw"
                  quality={100}
                  className="max-lg:order-first"
                />
              </li>
            ))}
          </StackList>
        </Section>

        {/* ---------- Solução proposta ---------- */}
        <Section id="solution">
          <div data-reveal className="max-w-[75rem]">
            <p className={eyebrowClass}>{c.solution.eyebrow}</p>
            <h2 id="solution-title" className={headingClass}>
              {c.solution.title}
            </h2>
            <p className={`${bodyXl} mt-8`}>{c.solution.intro}</p>
          </div>

          <div className="mt-14 flex flex-col gap-12">
            {/* Tempo de bloqueio e contador de tentativas, lado a lado. */}
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-6">
              {c.solution.highlights.map((item, index) => (
                <div key={item.title} data-reveal style={revealDelay(index * 120)} className="flex flex-col gap-6">
                  <div>
                    <h3 className={cardTitle}>{item.title}</h3>
                    <p className={cardText}>{item.text}</p>
                  </div>
                  <ZoomableImage
                    {...zoomLabels}
                    src={item.image.src}
                    alt={item.image.alt}
                    ratio={16 / 9}
                    sizes="(min-width: 1440px) 644px, (min-width: 1024px) 45vw, 100vw"
                    quality={100}
                    className="mt-auto rounded-lg"
                  />
                </div>
              ))}
            </div>

            {/* Novo fluxo de senha inválida. */}
            <div data-reveal className="flex flex-col gap-6">
              <div>
                <h3 className={cardTitle}>{c.solution.invalidFlow.title}</h3>
                <p className={cardText}>{c.solution.invalidFlow.text}</p>
              </div>
              <div>
                {/* Figma: fluxo de 2081px num painel de 1312px, rolando na horizontal. */}
                <FlowViewport
                  image={c.solution.invalidFlow.image}
                  label={c.solution.invalidFlow.title}
                  zoom={flowZoom}
                  className="rounded-lg bg-[#111]"
                />
              </div>
            </div>

            {/* E-mails de aviso e de bloqueio. */}
            <div data-reveal className="flex flex-col gap-6">
              <div>
                <h3 className={cardTitle}>{c.solution.emails.title}</h3>
                <div className={`grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-6 ${cardText}`}>
                  {c.solution.emails.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                {c.solution.emails.images.map((image) => (
                  <ZoomableImage
                    key={image.src}
                    {...zoomLabels}
                    src={image.src}
                    alt={image.alt}
                    ratio={16 / 9}
                    sizes="(min-width: 1440px) 644px, (min-width: 1024px) 45vw, 100vw"
                    quality={100}
                    className="rounded-lg border border-[#dedede]"
                  />
                ))}
              </div>
            </div>

            {/* Desbloqueio pela redefinição de senha: casos extremos e os dois fluxos. */}
            <div className="flex flex-col gap-10">
              <div data-reveal>
                <h3 className={cardTitle}>{c.solution.unlock.title}</h3>
                <p className={cardText}>{c.solution.unlock.text}</p>
              </div>
              <div
                data-reveal
                className="grid gap-8 text-body leading-[1.3125rem] text-text-secondary lg:grid-cols-[minmax(0,33.3125rem)_1px_minmax(0,40.25rem)] lg:items-center lg:justify-between lg:gap-14"
              >
                <div className="flex flex-col gap-2">
                  <h4 className="text-body font-medium leading-[1.3125rem] tracking-[-0.03em] text-text-primary">{c.solution.unlock.reset.title}</h4>
                  <p>{c.solution.unlock.reset.text}</p>
                </div>
                <div aria-hidden="true" className="hidden h-[5.3125rem] bg-border lg:block" />
                <div>
                  <p id="solution-edge-cases">{c.solution.unlock.edgeCases.intro}</p>
                  <ul aria-labelledby="solution-edge-cases" className="list-disc ps-[1.3125rem]">
                    {c.solution.unlock.edgeCases.items.map((item) => (
                      <li key={item.lead}>
                        <strong className="font-bold">{item.lead}</strong> {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {c.solution.unlock.flows.map((flow) => (
                <figure key={flow.image.src} data-reveal>
                  {/* Figma: legenda e dica de rolagem na mesma linha, 32px entre elas. */}
                  <div className="mb-2 flex flex-wrap items-baseline gap-x-8 gap-y-1">
                    <figcaption className="text-body font-medium tracking-[-0.03em] text-black">{flow.caption}</figcaption>
                    <p aria-hidden="true" className="text-caption text-text-secondary">
                      {c.labels.dragHint}
                    </p>
                  </div>
                  <FlowViewport
                    image={flow.image}
                    label={flow.caption}
                    zoom={flowZoom}
                    className="rounded-2xl bg-[#18181b]"
                  />
                </figure>
              ))}
            </div>
          </div>
        </Section>

        {/* ---------- Fluxos reajustados (abas) ---------- */}
        <Section id="adjusted">
          <div data-reveal className="max-w-[75rem]">
            <p className={eyebrowClass}>{c.adjusted.eyebrow}</p>
            <h2 id="adjusted-title" className={headingClass}>
              {c.adjusted.title}
            </h2>
            <p className={`${bodyXl} mt-6`}>{c.adjusted.intro}</p>
          </div>
          <div data-reveal className="mt-14">
            <FlowTabs tabs={c.adjusted.tabs} label={c.adjusted.tabsLabel} hint={c.labels.dragHint} zoom={flowZoom} />
          </div>
        </Section>

        {/* ---------- Resultados ---------- */}
        <Section id="results">
          <div data-reveal className="max-w-[81rem]">
            <p className={eyebrowClass}>{c.results.eyebrow}</p>
            <h2 id="results-title" className={headingClass}>
              {c.results.title}
            </h2>
            <p className={`${bodyXl} mt-6`}>{c.results.intro}</p>
          </div>
          {/* Figma: card com borda #eee; métrica (279px) | linha de 99px | explicação, 64px entre eles. */}
          <ul className="mt-14 flex flex-col gap-4">
            {c.results.items.map((item, index) => (
              <li
                key={item.label}
                data-reveal
                style={revealDelay(index * 80)}
                className="flex flex-col gap-6 rounded-lg border border-[#eee] px-6 py-6 text-black md:flex-row md:items-center md:gap-[clamp(2rem,4.5vw,4rem)] md:px-10 md:py-8"
              >
                <p className="flex shrink-0 flex-col items-center gap-2 py-2 text-center md:w-[17.4375rem]">
                  <span
                    className={`font-medium leading-none tracking-[-0.02em] whitespace-nowrap ${
                      item.value.length > 6 ? "text-[2rem] lg:text-[2.5rem]" : "text-[2.5rem] lg:text-[3rem]"
                    }`}
                  >
                    {item.value}
                  </span>
                  <span className={text20Tight}>{item.label}</span>
                </p>
                <div aria-hidden="true" className="h-px w-full shrink-0 bg-[#eee] md:h-[6.1875rem] md:w-px" />
                <p className={`${text20Tight} min-w-0 flex-1 py-2 whitespace-pre-line`}>
                  <RichText text={item.text} />
                </p>
              </li>
            ))}
          </ul>
        </Section>

        {/* ---------- Rebranding ---------- */}
        <Section id="rebranding">
          <div data-reveal>
            <p className={eyebrowClass}>{c.rebranding.eyebrow}</p>
            <h2 id="rebranding-title" className={headingClass}>
              {c.rebranding.title}
            </h2>
            <p className={`${bodyXl} mt-6`}>{c.rebranding.intro}</p>
          </div>
          <div className="mt-14 flex flex-col gap-14">
            {c.rebranding.screens.map((screen) => (
              <figure key={screen.image.src} data-reveal className="flex flex-col gap-6">
                {/* Figma: Satoshi Medium 20/30, -3%, #111. */}
                <figcaption className={cardTitle}>{screen.caption}</figcaption>
                <ZoomableImage
                  {...zoomLabels}
                  src={screen.image.src}
                  alt={screen.image.alt}
                  ratio={screen.image.width / screen.image.height}
                  sizes="(min-width: 1440px) 1312px, 100vw"
                  quality={90}
                  // Figma: card branco com borda de 1px #eee e raio de 8px (a borda é do layout, não da imagem).
                  className="rounded-lg border border-[#eee] bg-white"
                />
              </figure>
            ))}
            <div data-reveal>
              <ZoomableImage
                {...zoomLabels}
                src={c.rebranding.cover.src}
                alt={c.rebranding.cover.alt}
                ratio={c.rebranding.cover.width / c.rebranding.cover.height}
                sizes="(min-width: 1440px) 1312px, 100vw"
                quality={90}
                className="rounded-2xl"
              />
            </div>
          </div>
        </Section>

        {/* ---------- Reflexões finais ---------- */}
        <Section id="reflections" last>
          {/* Figma: duas linhas (título à esquerda, texto em 755px à direita), 104px entre elas. */}
          <div className="flex flex-col gap-[clamp(3.5rem,2rem+5vw,6.5rem)]">
            <div className={reflectionCols}>
              <h2 data-reveal id="reflections-title" className={`${headingClass} leading-[1.25]`}>
                {c.reflections.title}
              </h2>
              <div data-reveal style={revealDelay(80)} className="flex flex-col gap-10">
                {c.reflections.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-body-xl leading-[1.3] text-black">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <section aria-labelledby="different-title" className={reflectionCols}>
              <h2 data-reveal id="different-title" className={`${headingClass} leading-[1.25]`}>
                {c.reflections.differentTitle}
              </h2>
              <ol className="flex flex-col gap-10">
                {c.reflections.different.map((item, index) => (
                  <li key={item.title} data-reveal style={revealDelay(80 * index)} className="flex flex-col gap-4">
                    <h3 className={`${text24} font-medium text-black`}>
                      <span aria-hidden="true">{pad2(index + 1)}. </span>
                      {item.title}
                    </h3>
                    <p className="text-body-xl leading-[1.3] text-black">{item.text}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </Section>
      </div>
    </article>
  );
}
