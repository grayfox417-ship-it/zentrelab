"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FAQS,
  PLANS,
  SCOPE_AGREEMENT_POINTS,
  SITE_CONFIG,
  VAULT_STYLES,
  type PlanId,
} from "@/config/oferta";
import { SiteFooter } from "@/components/SiteFooter";
import { MediaSlot } from "@/components/MediaSlot";
import { ShowcaseSpokeV2 } from "@/components/ShowcaseSpokeV2";
import { AboutLabSection } from "@/components/AboutLabSection";
import { AdaptiveHeroBlend } from "@/components/transitions/AdaptiveHeroBlend";
import { CategoryHoverListing } from "@/components/transitions/CategoryHoverListing";
import {
  FeaturedWorkList,
  type FeaturedWorkItem,
} from "@/components/transitions/FeaturedWorkList";
import { RevealOnScroll } from "@/components/transitions/RevealOnScroll";
import { ScrollProgress } from "@/components/transitions/ScrollProgress";
import { ScrollUnfold } from "@/components/transitions/ScrollUnfold";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";
import { ShopifySavingsCalc } from "@/components/conversion/ShopifySavingsCalc";
import { SavingsCarousel } from "@/components/conversion/SavingsCarousel";
import { QualifierFlow } from "@/components/conversion/QualifierFlow";
import { EmbeddedCheckoutDrawer } from "@/components/checkout/EmbeddedCheckoutDrawer";

const PLAN_PREVIEWS: Record<PlanId, string> = {
  base: "/media/savings-slide-01.webp",
  pro: "/media/savings-slide-03.webp",
  masivo: "/media/about-lab-static.webp",
};

const FEATURED_WORKS: FeaturedWorkItem[] = [
  {
    id: "fwp-24b",
    prefix: "fwp-24b",
    suffix: "DTC",
    href: SITE_CONFIG.demoUrls.fwp24b,
    imageSrc: "/media/demo-fwp24b-poster.webp",
    imageAlt: "fwp-24b tienda directa Zentrelab",
    external: true,
  },
  {
    id: "forjax",
    prefix: "FORJAX",
    suffix: "Industrial",
    href: "/servicios-industriales",
    imageSrc: "/media/demo-forjax.webp",
    imageAlt: "FORJAX servicios industriales Antofagasta",
  },
  {
    id: "tu-marca",
    prefix: "Tu marca",
    suffix: "Próximo",
    href: "#reserva",
    imageSrc: "/media/about-lab-dynamic.webp",
    imageAlt: "Próximo caso Zentrelab",
  },
];

const HOW_IT_WORKS_STEPS = [
  { code: "01", title: "Diseño", hint: "Rápida en móvil" },
  { code: "02", title: "Pagos", hint: "Cobro directo" },
  { code: "03", title: "Automatización", hint: "Avisos al instante" },
  { code: "04", title: "Control", hint: "Tus números" },
] as const;

function isDarkHex(hex: string): boolean {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 120;
}

export function HubV2Client() {
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId | null>(null);
  const [qualifierSummary, setQualifierSummary] = useState("");
  const [activeReelStep, setActiveReelStep] = useState<0 | 1 | 2 | 3>(0);
  const [selectedStyleId, setSelectedStyleId] = useState<string>(VAULT_STYLES[0].id);
  const [activeVertical, setActiveVertical] = useState<"marcas-dtc" | "servicios-industriales">(
    "marcas-dtc"
  );

  const activeStyle =
    VAULT_STYLES.find((style) => style.id === selectedStyleId) ?? VAULT_STYLES[0];
  const [bgHex, surfaceHex, accentHex, inkHex] = activeStyle.swatches;
  const darkPreview = isDarkHex(bgHex);
  const previewText = darkPreview ? "#F4F2ED" : "#111315";
  const previewMuted = darkPreview ? "rgba(244, 242, 237, 0.72)" : "rgba(17, 19, 21, 0.68)";
  const previewBorder = darkPreview ? "rgba(244, 242, 237, 0.16)" : "rgba(17, 19, 21, 0.14)";
  const accentText = isDarkHex(accentHex) ? "#F4F2ED" : "#111315";

  const openPlan = (planId: PlanId, summary = "") => {
    setDrawerPlanId(planId);
    setQualifierSummary(summary);
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315]">
      <ScrollProgress wrapperClassName="z-[70]" className="bg-[#D94E1F]" />

      {/* 1. HERO (sin cambios de contenido) */}
      <AdaptiveHeroBlend
        videoMp4="/media/hero-main.mp4"
        secondaryVideoMp4="/media/about-lab-nodes.mp4"
        poster="/media/hero-main-poster.webp"
        eyebrow="01 / Laboratorio web · Chile · 100% remoto"
        titlePrefix="Páginas web hechas para "
        titleAccent="vender."
        subtitle="Pago único, $0/mes inicial y todo a tu nombre. Rápidas en celular, con pagos integrados y panel privado."
        primaryCtaLabel="Ver planes Fundador"
        primaryCtaHref="#planes"
        secondaryCtaLabel="Explorar casos"
        secondaryCtaHref="#casos"
      />

      <main className="relative z-20 bg-[#F4F2ED] text-[#111315]">
        {/* 2. ASÍ FUNCIONA ZENTRELAB (subido y simplificado) */}
        <section
          id="como-funciona"
          aria-label="Así funciona Zentrelab"
          className="scroll-mt-[73px] border-b border-[#DCD8CE] bg-[#F4F2ED] py-8 sm:py-6 lg:flex lg:min-h-[calc(100svh-73px)] lg:flex-col lg:justify-center lg:py-3"
        >
          <span id="reel" className="scroll-mt-[73px]" />
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                  02 / Así funciona Zentrelab
                </span>
                <h2 className="mt-0.5 font-bricolage text-xl font-bold leading-tight tracking-tight sm:text-2xl lg:text-[26px]">
                  Diseño, pagos, automatización y control.
                </h2>
                <p className="mt-1 max-w-2xl text-xs text-[#111315]/70 sm:text-sm lg:mt-0.5">
                  Una sola central conecta las 4 piezas de tu negocio sin que nada se trabe.
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#111315]/55 sm:text-[11px]">
                Consola • 4 nodos
              </span>
            </div>

            <ScrollUnfold className="mt-2.5 sm:mt-3 lg:mt-2">
              <MediaSlot
                id="about-lab-dynamic"
                preferSoundOn
                onReelStepChange={setActiveReelStep}
                className="border-[#111315]"
              />
            </ScrollUnfold>

            <div className="mt-2.5 grid grid-cols-2 divide-y divide-white/10 border border-[#111315] bg-[#111315] text-[#F4F2ED] md:grid-cols-4 md:divide-x md:divide-y-0 lg:mt-2">
              {HOW_IT_WORKS_STEPS.map((step, idx) => {
                const isActive = idx === activeReelStep;
                return (
                  <div
                    key={step.code}
                    aria-current={isActive ? "step" : undefined}
                    className={`flex items-start gap-2.5 border-t-2 px-4 py-3 transition-colors md:px-5 md:py-3.5 lg:py-2.5 ${
                      isActive
                        ? "border-t-[#D94E1F] bg-[#D94E1F]/15"
                        : "border-t-transparent bg-transparent"
                    }`}
                  >
                    <span
                      className={`shrink-0 font-mono text-xs font-semibold leading-5 ${
                        isActive ? "text-[#FF8A5C]" : "text-[#D94E1F]"
                      }`}
                    >
                      {step.code}
                    </span>
                    <div className="min-w-0 leading-snug">
                      <p className="font-bricolage text-sm font-bold leading-tight text-white">
                        {step.title}
                      </p>
                      <p
                        className={`mt-0.5 font-mono text-[11px] leading-tight ${
                          isActive ? "text-white/90" : "text-white/60"
                        }`}
                      >
                        {step.hint}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. CASOS REALES (subido antes de Planes) */}
        <section
          id="casos"
          className="scroll-mt-[72px] border-b border-[#DCD8CE] py-[clamp(64px,8vw,108px)]"
        >
          <span id="demos" className="scroll-mt-[72px]" />
          <div className="mx-auto max-w-[1380px] px-[clamp(20px,3.5vw,56px)]">
            <FeaturedWorkList
              eyebrow="03 / Casos reales"
              title="Sistemas en producción."
              hint="fwp-24b y FORJAX funcionando como demostración real de capacidad."
              items={FEATURED_WORKS}
            />

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/marcas-dtc"
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#D94E1F]"
                >
                  Solución para tiendas →
                </Link>
                <Link
                  href="/servicios-industriales"
                  className="inline-flex min-h-[44px] items-center rounded-full border-[1.5px] border-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#EAE6DC]"
                >
                  Solución para empresas →
                </Link>
              </div>
              <CopyToClipboard
                value={SITE_CONFIG.publicContactEmail}
                label="Copiar correo"
                className="rounded-full border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider hover:bg-[#111315] hover:text-[#F4F2ED]"
              />
            </div>
          </div>
        </section>

        {/* 4. PLANES FUNDADOR (bajado ligeramente tras Casos reales) */}
        <section
          id="planes"
          className="scroll-mt-[72px] border-b border-[#DCD8CE] bg-[#F4F2ED] py-[clamp(64px,8vw,112px)]"
        >
          <div className="mx-auto max-w-[1380px] px-[clamp(20px,3.5vw,56px)]">
            <div className="mb-[clamp(28px,4vw,44px)] flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.09em] text-[#D94E1F]">
                  04 / Planes Fundador
                </p>
                <h2 className="font-bricolage text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                  Elige tu escala.
                </h2>
              </div>
              <p className="max-w-[34ch] text-sm leading-relaxed text-[#4f5258]">
                Pasa el mouse para previsualizar o haz click / toca un plan para ver el detalle
                completo y reservar.
              </p>
            </div>

            <CategoryHoverListing
              plans={PLANS}
              previewMap={PLAN_PREVIEWS}
              onSelectPlan={(planId) => openPlan(planId)}
            />

            <div className="mt-6 grid gap-2.5 border border-[#DCD8CE] bg-[#EAE6DC]/55 p-4 text-xs text-[#111315]/80 sm:grid-cols-2 lg:grid-cols-4">
              {SCOPE_AGREEMENT_POINTS.map((point) => (
                <p key={point} className="flex items-start gap-2 font-mono leading-snug">
                  <span aria-hidden="true" className="font-bold text-[#D94E1F]">
                    ✓
                  </span>
                  <span>{point}</span>
                </p>
              ))}
            </div>

            <p className="mt-4 text-center font-mono text-xs leading-relaxed text-[#111315]/70">
              Mantención opcional:{" "}
              <strong className="text-[#111315]">$45.000/mes</strong> sin amarras.
            </p>
          </div>
        </section>

        {/* 5. ESTILOS Y PERSONALIZACIÓN */}
        <section
          id="estilos"
          className="scroll-mt-[72px] border-b border-[#DCD8CE] bg-[#EAE6DC]/40 py-[clamp(64px,8vw,112px)]"
        >
          <div className="mx-auto max-w-[1380px] px-[clamp(20px,3.5vw,56px)]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.09em] text-[#D94E1F]">
                  05 / Estilos y personalización
                </p>
                <h2 className="mt-2 font-bricolage text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                  Tu marca, no una web genérica.
                </h2>
              </div>
              <p className="max-w-[36ch] text-sm leading-relaxed text-[#4f5258]">
                Adaptamos colores, tipografía y flujo según tu rubro. Toca una paleta para
                previsualizar su tono al instante.
              </p>
            </div>

            {/* A) Selector interactivo de 6 paletas + barra de vista previa cromática */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VAULT_STYLES.map((style) => {
                const isSelected = style.id === activeStyle.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    aria-pressed={isSelected}
                    data-style-card={style.id}
                    onClick={() => setSelectedStyleId(style.id)}
                    className={`flex items-center justify-between gap-4 border px-4 py-3.5 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${
                      isSelected
                        ? "border-[#111315] bg-[#111315] text-[#F4F2ED]"
                        : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315] hover:border-[#111315]"
                    }`}
                  >
                    <div>
                      <p className="font-bricolage text-base font-bold leading-tight">
                        {style.name}
                      </p>
                      <p
                        className={`mt-0.5 text-xs ${
                          isSelected ? "text-white/70" : "text-[#111315]/65"
                        }`}
                      >
                        {style.idealFor}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      {style.swatches.map((hex) => (
                        <span
                          key={hex}
                          className={`h-5 w-5 border ${
                            isSelected ? "border-white/30" : "border-black/15"
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              data-style-preview
              style={{
                backgroundColor: bgHex,
                color: previewText,
                borderColor: previewBorder,
              }}
              className="mt-5 flex flex-wrap items-center justify-between gap-4 border p-5 transition-colors duration-300 sm:px-7"
            >
              <div>
                <p
                  className="font-mono text-[10px] uppercase tracking-wider"
                  style={{ color: previewMuted }}
                >
                  Vista previa · {activeStyle.name}
                </p>
                <p className="mt-1 font-bricolage text-xl font-bold sm:text-2xl">
                  Tu negocio con identidad propia, lista para vender.
                </p>
                <p className="mt-0.5 text-xs" style={{ color: previewMuted }}>
                  {activeStyle.idealFor} · Paleta {activeStyle.swatches.join(" · ")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  style={{ backgroundColor: surfaceHex, color: previewText, borderColor: previewBorder }}
                  className="inline-flex min-h-[38px] items-center border px-3 font-mono text-[11px] uppercase tracking-wider"
                >
                  Superficie
                </span>
                <span
                  style={{ backgroundColor: accentHex, color: accentText }}
                  className="inline-flex min-h-[38px] items-center rounded-full px-4 text-xs font-semibold"
                >
                  Botón principal →
                </span>
                <span
                  style={{ backgroundColor: inkHex }}
                  className="h-6 w-6 rounded-full border border-black/15"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* B) Conmutador de ejemplos dinámicos por rubro */}
            <div className="mt-12 border-t border-[#DCD8CE] pt-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#111315]/70">
                  Ejemplos en movimiento por rubro
                </p>
                <div
                  role="tablist"
                  aria-label="Rubro de ejemplo"
                  className="inline-flex items-center gap-1 rounded-full border border-[#111315]/20 bg-[#F4F2ED] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeVertical === "marcas-dtc"}
                    onClick={() => setActiveVertical("marcas-dtc")}
                    className={`min-h-[38px] whitespace-nowrap rounded-full px-4 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                      activeVertical === "marcas-dtc"
                        ? "bg-[#111315] text-[#F4F2ED]"
                        : "text-[#111315]/70 hover:text-[#111315]"
                    }`}
                  >
                    Tiendas online
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeVertical === "servicios-industriales"}
                    onClick={() => setActiveVertical("servicios-industriales")}
                    className={`min-h-[38px] whitespace-nowrap rounded-full px-4 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                      activeVertical === "servicios-industriales"
                        ? "bg-[#111315] text-[#F4F2ED]"
                        : "text-[#111315]/70 hover:text-[#111315]"
                    }`}
                  >
                    Empresas y servicios
                  </button>
                </div>
              </div>

              <ShowcaseSpokeV2
                slug={activeVertical}
                embedded
                onSelectPlan={(planId, summary) => openPlan(planId, summary)}
              />
            </div>
          </div>
        </section>

        {/* 6. DIFERENCIADORES Y AHORRO (NO usar overflow-hidden para preservar sticky de AboutLabSection) */}
        <div id="diferenciadores" className="scroll-mt-[72px]">
          <AboutLabSection eyebrow="06 / Diferenciadores" />

          <section
            id="calculadora"
            className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#F4F2ED] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <RevealOnScroll>
                <div className="mb-8">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                    06 / Ahorro real
                  </span>
                  <h2 className="mt-2 font-bricolage text-4xl font-bold tracking-tight sm:text-5xl">
                    Paga una vez, no todos los meses.
                  </h2>
                </div>
                <ShopifySavingsCalc theme="mineral" />
                <SavingsCarousel className="mt-10" />
              </RevealOnScroll>
            </div>
          </section>
        </div>

        {/* 7. RECOMENDADOR Y PREGUNTAS FRECUENTES */}
        <section
          id="calificador"
          className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#EAE6DC]/55 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-8">
                <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  07 / Recomendador y dudas
                </span>
                <h2 className="mt-2 font-bricolage text-4xl font-bold tracking-tight sm:text-5xl">
                  Elige con claridad antes de reservar.
                </h2>
              </div>
              <QualifierFlow
                theme="mineral"
                onSelectPlan={(planId, summary) => openPlan(planId, summary)}
              />
            </RevealOnScroll>

            <div id="faqs" className="scroll-mt-20 mt-16 border-t border-[#CFC9BC] pt-12">
              <RevealOnScroll>
                <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  Preguntas frecuentes
                </span>
                <h3 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
                  Preguntas cortas.
                </h3>
              </RevealOnScroll>
              <div className="mt-6 divide-y divide-[#CFC9BC] border-y border-[#CFC9BC]">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left font-bricolage text-xl font-bold">
                      <span>{faq.question}</span>
                      <span className="shrink-0 font-mono text-xl text-[#D94E1F] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 pr-8 text-base leading-relaxed text-[#111315]/75">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. RESERVA (Cierre comercial) */}
        <section
          id="reserva"
          className="scroll-mt-[72px] bg-[#111315] py-[clamp(72px,9vw,124px)] text-[#F4F2ED]"
        >
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.09em] text-[#FF8A5C]">
              <span
                className="relative flex h-2 w-2 shrink-0 items-center justify-center"
                aria-hidden="true"
              >
                <span className="brand-pulse-ring absolute inset-0 rounded-full bg-[#D94E1F]" />
                <span className="relative h-2 w-2 rounded-full bg-[#D94E1F]" />
              </span>
              08 / Reserva
            </span>
            <h2 className="mt-5 font-bricolage text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1.01] tracking-[-0.03em]">
              Congela tu Cupo Fundador hoy.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Reserva 50% en Pack Base y Embudo Pro, o evaluación directa en Pack Gran Escala.
              Dominio, cuentas y pagos quedan 100% a tu nombre.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openPlan("pro", "Cierre 08 / Reserva")}
                className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#D94E1F] px-7 text-[14px] font-semibold text-[#F4F2ED] transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-[#B83E16] motion-reduce:transform-none motion-reduce:transition-none"
              >
                Reservar Embudo Pro ($550.000) →
              </button>
              <button
                type="button"
                onClick={() => openPlan("base", "Cierre 08 / Reserva")}
                className="inline-flex min-h-[50px] items-center justify-center rounded-full border-[1.5px] border-white/40 px-6 text-[14px] font-semibold text-[#F4F2ED] transition-colors hover:border-white hover:bg-white/10"
              >
                Reservar Pack Base ($350.000) →
              </button>
              <button
                type="button"
                onClick={() => openPlan("masivo", "Cierre 08 / Reserva")}
                className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 text-[14px] font-semibold text-white/90 transition-colors hover:border-[#D94E1F] hover:text-white"
              >
                Evaluar Gran Escala
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/wa"
                prefetch={false}
                className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-5 font-mono text-xs uppercase tracking-wider text-white/80 transition-colors hover:border-white hover:text-white"
              >
                WhatsApp directo ↗
              </Link>
              <CopyToClipboard
                value={SITE_CONFIG.publicContactEmail}
                label="Copiar correo"
                className="rounded-full border border-white/20 px-5 font-mono text-xs uppercase tracking-wider text-white/80 hover:border-white hover:text-white"
              />
            </div>

            <p className="mt-6 font-mono text-[11px] text-white/50">
              Valores netos CLP · 2 rondas cerradas · Mantención opcional $45.000/mes sin amarras.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />

      <EmbeddedCheckoutDrawer
        open={Boolean(drawerPlanId)}
        planId={drawerPlanId}
        qualifierSummary={qualifierSummary}
        onClose={() => setDrawerPlanId(null)}
      />
    </div>
  );
}
