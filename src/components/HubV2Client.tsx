"use client";

import Link from "next/link";
import { useState } from "react";
import { FAQS, PLANS, SITE_CONFIG, VAULT_STYLES, type PlanId } from "@/config/oferta";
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
    href: "#planes",
    imageSrc: "/media/about-lab-dynamic.webp",
    imageAlt: "Próximo caso Zentrelab",
  },
];

export function HubV2Client() {
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId | null>(null);
  const [qualifierSummary, setQualifierSummary] = useState("");
  const [activeReelStep, setActiveReelStep] = useState<0 | 1 | 2 | 3>(0);

  const openPlan = (planId: PlanId, summary = "") => {
    setDrawerPlanId(planId);
    setQualifierSummary(summary);
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315]">
      <ScrollProgress wrapperClassName="z-[70]" className="bg-[#D94E1F]" />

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
        {/* 02 / Planes Cupo Fundador (CategoryHoverListing P1) */}
        <section
          id="planes"
          className="scroll-mt-[72px] mx-auto max-w-[1380px] px-[clamp(20px,3.5vw,56px)] py-[clamp(64px,9vw,120px)]"
        >
          <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.09em] text-[#D94E1F]">
                02 / Planes Cupo Fundador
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

          <p className="mt-5 text-center font-mono text-xs leading-relaxed text-[#111315]/70">
            Valores netos · Mantención opcional:{" "}
            <strong className="text-[#111315]">$45.000/mes</strong> sin amarras. Gran Escala:
            servicios externos aparte.
          </p>
        </section>

        {/* 03 / Casos reales (FeaturedWorkList CSS puro, 0 KB JS) */}
        <section
          id="casos"
          className="scroll-mt-[72px] border-t border-[#DCD8CE] py-[clamp(64px,9vw,120px)]"
        >
          <span id="demos" className="scroll-mt-[72px]" />
          <div className="mx-auto max-w-[1380px] px-[clamp(20px,3.5vw,56px)]">
            <FeaturedWorkList
              eyebrow="03 / Casos reales"
              title="Sistemas en producción."
              hint="Pasa el mouse sobre cada caso para desplegar la vista previa en línea."
              items={FEATURED_WORKS}
            />

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DCD8CE] pb-8">
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/marcas-dtc"
                  className="inline-flex min-h-[44px] items-center border border-[#111315] bg-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#F4F2ED] transition-colors hover:border-[#D94E1F] hover:bg-[#D94E1F]"
                >
                  Solución para tiendas →
                </Link>
                <Link
                  href="/servicios-industriales"
                  className="inline-flex min-h-[44px] items-center border border-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#EAE6DC]"
                >
                  Solución para empresas →
                </Link>
              </div>
              <CopyToClipboard
                value={SITE_CONFIG.publicContactEmail}
                label="Copiar correo"
                className="border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider hover:bg-[#111315] hover:text-[#F4F2ED]"
              />
            </div>

            {/* Paletas adaptables (6 estilos base, incluidos 3 pasteles) */}
            <div className="mt-10">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                    Tu marca, tu identidad
                  </p>
                  <h3 className="mt-1 font-bricolage text-2xl font-bold tracking-tight">
                    Adaptamos paleta y estilo a tu negocio.
                  </h3>
                </div>
                <p className="font-mono text-xs text-[#111315]/60">
                  6 estilos base · desde sobrios hasta pasteles
                </p>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {VAULT_STYLES.map((style) => (
                  <div
                    key={style.id}
                    className="flex items-center justify-between gap-4 border border-[#DCD8CE] bg-[#EAE6DC]/55 px-4 py-3.5"
                  >
                    <div>
                      <p className="font-bricolage text-base font-bold leading-tight">
                        {style.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#111315]/65">{style.idealFor}</p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      {style.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="h-5 w-5 border border-black/15"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tiendas online y Empresas y servicios modernizados v2 */}
        <ShowcaseSpokeV2
          slug="marcas-dtc"
          onSelectPlan={(planId, summary) => openPlan(planId, summary)}
        />
        <ShowcaseSpokeV2
          slug="servicios-industriales"
          onSelectPlan={(planId, summary) => openPlan(planId, summary)}
        />

        {/* Nosotros · Transición sticky scroll Zen + Central + Lab */}
        <AboutLabSection />

        {/* Reel dual en bucle con despliegue orgánico al scrollear */}
        <section
          id="reel"
          aria-label="Reel Zentrelab"
          className="scroll-mt-[73px] border-b border-[#DCD8CE] bg-[#F4F2ED] py-6 sm:py-5 lg:flex lg:min-h-[calc(100svh-73px)] lg:flex-col lg:justify-center lg:py-2.5"
        >
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                  En movimiento
                </span>
                <h2 className="mt-0.5 font-bricolage text-xl font-bold leading-tight tracking-tight sm:text-2xl lg:text-[26px]">
                  Así corre un sistema Zentrelab.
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
              {[
                { code: "01", title: "Visitas", hint: "Abren rápido" },
                { code: "02", title: "Pagos", hint: "Cobro directo" },
                { code: "03", title: "Avisos", hint: "Al instante" },
                { code: "04", title: "Control", hint: "Tus números" },
              ].map((step, idx) => {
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

        {/* Calculadora + carrusel de diferencias */}
        <section id="calculadora" className="scroll-mt-20 border-b border-[#DCD8CE] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-8">
                <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  04 / Ahorro anual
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

        {/* Recomendador */}
        <section
          id="calificador"
          className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#EAE6DC]/55 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-8">
                <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  05 / Recomendador
                </span>
                <h2 className="mt-2 font-bricolage text-4xl font-bold tracking-tight sm:text-5xl">
                  ¿Cuál plan te conviene?
                </h2>
              </div>
              <QualifierFlow
                theme="mineral"
                onSelectPlan={(planId, summary) => openPlan(planId, summary)}
              />
            </RevealOnScroll>
          </div>
        </section>

        {/* FAQs breves */}
        <section id="faqs" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <RevealOnScroll>
              <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                06 / Dudas
              </span>
              <h2 className="mt-2 font-bricolage text-4xl font-bold tracking-tight sm:text-5xl">
                Preguntas cortas.
              </h2>
            </RevealOnScroll>
            <div className="mt-8 divide-y divide-[#CFC9BC] border-y border-[#CFC9BC]">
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
