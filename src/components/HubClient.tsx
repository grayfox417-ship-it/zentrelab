"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FAQS,
  PILOT_DEMOS,
  PLANS,
  SITE_CONFIG,
  VAULT_STYLES,
  formatClp,
  type PlanId,
} from "@/config/oferta";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MediaSlot } from "@/components/MediaSlot";
import { AboutLabSection } from "@/components/AboutLabSection";
import { RevealOnScroll } from "@/components/transitions/RevealOnScroll";
import { ScrollProgress } from "@/components/transitions/ScrollProgress";
import { ScrollUnfold } from "@/components/transitions/ScrollUnfold";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";
import { ShopifySavingsCalc } from "@/components/conversion/ShopifySavingsCalc";
import { SavingsCarousel } from "@/components/conversion/SavingsCarousel";
import { QualifierFlow } from "@/components/conversion/QualifierFlow";
import { EmbeddedCheckoutDrawer } from "@/components/checkout/EmbeddedCheckoutDrawer";

export function HubClient() {
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId | null>(null);
  const [qualifierSummary, setQualifierSummary] = useState("");
  const [activeReelStep, setActiveReelStep] = useState<0 | 1 | 2 | 3>(0);

  const openPlan = (planId: PlanId, summary = "") => {
    setDrawerPlanId(planId);
    setQualifierSummary(summary);
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315]">
      <ScrollProgress className="bg-[#D94E1F]" />
      <SiteHeader />

      <main>
        {/* Hero tipográfico limpio */}
        <section className="border-b border-[#DCD8CE]">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:py-14">
            <div className="lg:col-span-5">
              <RevealOnScroll>
                <h1 className="font-bricolage text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl lg:text-[54px]">
                  Tu web lista para vender. Sin mensualidades.
                </h1>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#111315]/75 sm:text-xl">
                  Páginas rápidas con la pasarela de pagos que elijas, para tiendas y empresas en Chile.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#planes"
                    className="inline-flex min-h-[50px] items-center justify-center bg-[#D94E1F] px-7 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B83E16]"
                  >
                    Ver planes →
                  </a>
                  <a
                    href="#calificador"
                    className="inline-flex min-h-[50px] items-center justify-center border border-[#111315] px-7 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
                  >
                    ¿Cuál me conviene?
                  </a>
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-7">
              <div className="w-full">
                <RevealOnScroll variant="clip" delayMs={100}>
                  <MediaSlot id="hero-showcase" />
                  <div className="grid grid-cols-3 divide-x divide-white/15 border border-t-0 border-[#111315] bg-[#111315] text-center text-[#F4F2ED]">
                    <div className="px-2 py-3 sm:px-4">
                      <p className="font-mono text-sm font-semibold">$0/mes</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase text-white/55">Inicio</p>
                    </div>
                    <div className="px-2 py-3 sm:px-4">
                      <p className="font-mono text-sm font-semibold text-[#D94E1F]">Rápida</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase text-white/55">Celular</p>
                    </div>
                    <div className="px-2 py-3 sm:px-4">
                      <p className="font-mono text-sm font-semibold">1–15</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase text-white/55">Productos</p>
                    </div>
                  </div>
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>

        {/* Reel dual en bucle con despliegue orgánico al scrollear */}
        <section
          id="reel"
          aria-label="Reel Zentrelab"
          className="scroll-mt-[68px] border-b border-[#DCD8CE] bg-[#F4F2ED] py-6 sm:py-5 lg:flex lg:min-h-[calc(100svh-73px)] lg:flex-col lg:justify-center"
        >
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="mx-auto w-full lg:max-w-[min(100%,calc((100svh-270px)*16/9),960px)]">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                    En movimiento
                  </span>
                  <h2 className="mt-0.5 font-bricolage text-xl font-bold leading-tight tracking-tight sm:text-2xl lg:text-[26px]">
                    Así corre un sistema Zentrelab.
                  </h2>
                  <p className="mt-1 max-w-2xl text-xs text-[#111315]/70 sm:text-sm">
                    Una sola central conecta las 4 piezas de tu negocio sin que nada se trabe.
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#111315]/55 sm:text-[11px]">
                  Consola • 4 nodos
                </span>
              </div>

              <ScrollUnfold className="mt-2.5 sm:mt-3">
                <MediaSlot
                  id="about-lab-dynamic"
                  preferSoundOn
                  onReelStepChange={setActiveReelStep}
                  className="border-[#111315]"
                />
              </ScrollUnfold>

              <div className="mt-2.5 grid grid-cols-2 divide-y divide-white/10 border border-[#111315] bg-[#111315] text-[#F4F2ED] md:grid-cols-4 md:divide-x md:divide-y-0">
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
                      className={`flex items-start gap-2.5 border-t-2 px-4 py-3.5 transition-colors md:px-5 md:py-4 ${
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
          </div>
        </section>

        {/* Nosotros · Zen + Central (Opción 1) */}
        <AboutLabSection />

        {/* Planes */}
        <section
          id="planes"
          className="scroll-mt-[68px] border-b border-[#DCD8CE] py-12 sm:py-8 lg:flex lg:min-h-[calc(100svh-73px)] lg:flex-col lg:justify-center"
        >
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="flex flex-col gap-1.5 border-b border-[#111315] pb-4 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                    02 / Planes
                  </span>
                  <h2 className="mt-1 font-bricolage text-3xl font-bold leading-none tracking-tight sm:text-4xl">
                    Tres planes. Precios claros.
                  </h2>
                </div>
                <p className="font-mono text-xs text-[#111315]/70 sm:text-sm">
                  Valores netos · Reserva 50% en Base y Pro
                </p>
              </div>
            </RevealOnScroll>

            <div className="mt-6 grid gap-5 lg:grid-cols-3">
              {PLANS.map((plan, idx) => {
                const isAnchor = Boolean(plan.anchorRole);
                const isFeatured = Boolean(plan.featured);
                return (
                  <RevealOnScroll key={plan.id} delayMs={idx * 80} className="flex h-full">
                    <article
                      className={`flex h-full w-full flex-col border p-5 transition-transform duration-300 ease-editorial hover:-translate-y-1 sm:p-6 ${
                        isAnchor
                          ? "border-[#111315] bg-[#111315] text-[#F4F2ED]"
                          : isFeatured
                          ? "border-[#D94E1F] bg-[#FAF9F6] text-[#111315]"
                          : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                        <span className={isAnchor ? "text-white/65" : "text-[#111315]/60"}>
                          {plan.deliveryEstimate}
                        </span>
                        {plan.badge ? (
                          <span
                            className={`shrink-0 whitespace-nowrap px-2 py-0.5 text-[10px] font-semibold ${
                              isAnchor ? "bg-white/15 text-[#F4F2ED]" : "bg-[#D94E1F] text-white"
                            }`}
                          >
                            {plan.badge}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-3 font-bricolage text-2xl font-bold leading-tight">
                        {plan.name}
                      </h3>
                      <p
                        className={`mt-1.5 text-sm leading-snug ${
                          isAnchor ? "text-white/80" : "text-[#111315]/75"
                        }`}
                      >
                        {plan.subtitle}
                      </p>

                      <div
                        className={`mt-4 border-y py-3.5 ${
                          isAnchor ? "border-white/15" : "border-[#DCD8CE]"
                        }`}
                      >
                        <p
                          className={`font-mono text-xs line-through ${
                            isAnchor ? "text-white/50" : "text-[#111315]/50"
                          }`}
                        >
                          {formatClp(plan.listPriceClp, plan.listPlus)}
                        </p>
                        <p className="mt-1 font-mono text-3xl font-bold leading-none tracking-tight">
                          {formatClp(plan.founderPriceClp)}
                        </p>
                        <p
                          className={`mt-1.5 font-mono text-xs ${
                            isAnchor ? "text-[#F6B094]" : "text-[#B43B14]"
                          }`}
                        >
                          {plan.depositLabel}
                        </p>
                      </div>

                      <ul className="mt-4 space-y-2.5 text-sm leading-snug">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="shrink-0 font-mono text-[#D94E1F]"
                            >
                              +
                            </span>
                            <span className={isAnchor ? "text-white/85" : "text-[#111315]/85"}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto pt-6">
                        <button
                          type="button"
                          onClick={() => openPlan(plan.id)}
                          className={`inline-flex min-h-[46px] w-full items-center justify-center px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                            isAnchor
                              ? "bg-[#F4F2ED] text-[#111315] hover:bg-[#D94E1F] hover:text-white"
                              : isFeatured
                              ? "bg-[#D94E1F] text-white hover:bg-[#B83E16]"
                              : "bg-[#111315] text-[#F4F2ED] hover:bg-[#D94E1F]"
                          }`}
                        >
                          {plan.ctaLabel} →
                        </button>
                      </div>
                    </article>
                  </RevealOnScroll>
                );
              })}
            </div>

            <p className="mt-5 text-center font-mono text-xs leading-relaxed text-[#111315]/70">
              Mantención opcional:{" "}
              <strong className="text-[#111315]">$45.000/mes</strong> sin amarras. Gran Escala:
              servicios externos aparte.
            </p>
          </div>
        </section>

        {/* Calculadora + carrusel de diferencias */}
        <section id="calculadora" className="scroll-mt-20 border-b border-[#DCD8CE] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-8">
                <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  03 / Ahorro anual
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
                  04 / Recomendador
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

        {/* Casos reales (Proof of Work) */}
        <section id="demos" className="scroll-mt-20 border-b border-[#DCD8CE] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="flex flex-col gap-3 border-b border-[#DCD8CE] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                    05 / Casos reales
                  </span>
                  <h2 className="mt-2 font-bricolage text-4xl font-bold tracking-tight sm:text-5xl">
                    Sistemas reales, listos para vender.
                  </h2>
                  <p className="mt-2 max-w-2xl text-base text-[#111315]/70">
                    Proyectos funcionando en Chile: revisa cómo cargan, cómo cobran y cómo ordenan cada consulta antes de decidir.
                  </p>
                </div>
                <CopyToClipboard
                  value={SITE_CONFIG.publicContactEmail}
                  label="Copiar correo"
                  className="border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider hover:bg-[#111315] hover:text-[#F4F2ED]"
                />
              </div>
            </RevealOnScroll>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {PILOT_DEMOS.map((demo, idx) => (
                <RevealOnScroll key={demo.id} variant="clip" delayMs={idx * 80}>
                  <article
                    id={demo.id === "forjax" ? "demo-forjax" : undefined}
                    className="flex h-full flex-col border border-[#CFC9BC] bg-white/65"
                  >
                    <MediaSlot id={demo.slotId} className="border-x-0 border-t-0" />
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                        <span className="text-[#D94E1F]">{demo.label}</span>
                        <span className="text-[#111315]/55">{demo.category}</span>
                      </div>
                      <h3 className="mt-2 font-bricolage text-3xl font-bold">{demo.name}</h3>
                      <p className="mt-2 flex-1 text-base leading-relaxed text-[#111315]/75">
                        {demo.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {demo.metrics.map((item) => (
                          <span
                            key={item}
                            className="border border-[#DCD8CE] bg-[#F4F2ED] px-2.5 py-1 font-mono text-[11px] text-[#111315]/80"
                          >
                            ✓ {item}
                          </span>
                        ))}
                      </div>
                      <div className="mt-6 flex flex-wrap gap-3">
                        {demo.external ? (
                          <a
                            href={demo.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[44px] items-center bg-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#D94E1F]"
                          >
                            {demo.primaryCtaLabel}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openPlan("pro", "Referencia: FORJAX Empresas")}
                            className="inline-flex min-h-[44px] items-center bg-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#D94E1F]"
                          >
                            {demo.primaryCtaLabel}
                          </button>
                        )}
                        <Link
                          href={demo.spokeHref}
                          className="inline-flex min-h-[44px] items-center border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#EAE6DC]"
                        >
                          {demo.spokeCtaLabel}
                        </Link>
                      </div>
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>

            {/* Paletas adaptables (6 estilos base, incluidos 3 pasteles) */}
            <div className="mt-12 border-t border-[#DCD8CE] pt-8">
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
                      <p className="font-bricolage text-base font-bold leading-tight">{style.name}</p>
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
