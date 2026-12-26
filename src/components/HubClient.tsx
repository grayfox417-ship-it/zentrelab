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
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";
import { ShopifySavingsCalc } from "@/components/conversion/ShopifySavingsCalc";
import { QualifierFlow } from "@/components/conversion/QualifierFlow";
import { EmbeddedCheckoutDrawer } from "@/components/checkout/EmbeddedCheckoutDrawer";

export function HubClient() {
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId | null>(null);
  const [qualifierSummary, setQualifierSummary] = useState("");

  const openPlan = (planId: PlanId, summary = "") => {
    setDrawerPlanId(planId);
    setQualifierSummary(summary);
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315]">
      <ScrollProgress className="bg-[#D94E1F]" />
      <SiteHeader />

      <main>
        {/* Hero asimétrico Editorial Mineral & Acero */}
        <section className="border-b border-[#DCD8CE]">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <RevealOnScroll>
                <div className="inline-flex flex-wrap items-center gap-2 border border-[#111315]/20 bg-[#EAE6DC] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider">
                  <span className="h-2 w-2 rounded-full bg-[#D94E1F]" />
                  <span>Antofagasta · Cobertura todo Chile</span>
                </div>
                <h1 className="mt-6 font-bricolage text-4xl font-bold leading-[1.03] tracking-tight sm:text-6xl lg:text-[62px]">
                  Sitios web hechos para cerrar ventas, sin mensualidades fijas.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#111315]/75 sm:text-lg">
                  Construimos embudos rápidos en Next.js con pasarela Mercado Pago embebida, correos automáticos y panel propio para tiendas de venta directa y servicios para empresas en Chile.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#planes"
                    className="inline-flex min-h-[48px] items-center justify-center bg-[#D94E1F] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B83E16]"
                  >
                    Ver planes Cupo Fundador →
                  </a>
                  <a
                    href="#calificador"
                    className="inline-flex min-h-[48px] items-center justify-center border border-[#111315] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
                  >
                    Filtrar en 30 segundos
                  </a>
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-5">
              <RevealOnScroll variant="clip" delayMs={110}>
                <MediaSlot id="hero-showcase" />
                <div className="grid grid-cols-3 divide-x divide-white/15 border border-t-0 border-[#111315] bg-[#111315] text-[#F4F2ED]">
                  <div className="px-3 py-3 sm:px-4">
                    <p className="font-mono text-[10px] uppercase text-white/55">Hosting</p>
                    <p className="mt-0.5 font-mono text-sm font-semibold">$0/mes</p>
                  </div>
                  <div className="px-3 py-3 sm:px-4">
                    <p className="font-mono text-[10px] uppercase text-white/55">Animación</p>
                    <p className="mt-0.5 font-mono text-sm font-semibold text-[#D94E1F]">
                      &lt; 15 KB
                    </p>
                  </div>
                  <div className="px-3 py-3 sm:px-4">
                    <p className="font-mono text-[10px] uppercase text-white/55">Playbook</p>
                    <p className="mt-0.5 font-mono text-sm font-semibold">1–15 SKUs</p>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>

          {/* Ruled Value Strip */}
          <div className="border-t border-[#DCD8CE] bg-[#EAE6DC]/65">
            <div className="mx-auto grid max-w-6xl divide-y divide-[#DCD8CE] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="px-5 py-4 sm:px-8">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#111315]/60">
                  01 · Pasarela
                </p>
                <p className="mt-1 text-sm font-semibold">Mercado Pago Modo B embebido</p>
              </div>
              <div className="px-5 py-4 sm:px-8">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#111315]/60">
                  02 · Control
                </p>
                <p className="mt-1 text-sm font-semibold">Panel /admin con analítica propia</p>
              </div>
              <div className="px-5 py-4 sm:px-8">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#111315]/60">
                  03 · Privacidad
                </p>
                <p className="mt-1 text-sm font-semibold">Cero banner de cookies sin Ads</p>
              </div>
            </div>
          </div>
        </section>

        {/* Nosotros · Zen + Central */}
        <AboutLabSection />

        {/* Pricing Table con Anclaje en Opción B */}
        <section id="planes" className="scroll-mt-20 border-b border-[#DCD8CE] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="flex flex-col gap-4 border-b border-[#111315] pb-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                    02 / Arquitectura de oferta
                  </span>
                  <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-5xl">
                    Tres niveles. Valores cerrados.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#111315]/75">
                  Todos los montos son <strong>netos</strong>. Cupos Fundador acotados con reserva del 50% en Pack Base y Embudo Pro.
                </p>
              </div>
            </RevealOnScroll>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {PLANS.map((plan, idx) => {
                const isAnchor = Boolean(plan.anchorRole);
                const isFeatured = Boolean(plan.featured);
                return (
                  <RevealOnScroll key={plan.id} delayMs={idx * 85} className="flex">
                    <article
                      className={`flex w-full flex-col border p-6 transition-transform duration-300 ease-editorial hover:-translate-y-1 sm:p-7 ${
                        isAnchor
                          ? "border-[#111315] bg-[#111315] text-[#F4F2ED]"
                          : isFeatured
                          ? "border-[#D94E1F] bg-[#FAF9F6] text-[#111315]"
                          : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                        <span className={isAnchor ? "text-white/65" : "text-[#111315]/60"}>
                          Plan {plan.code} · {plan.deliveryEstimate}
                        </span>
                        {plan.badge ? (
                          <span
                            className={`shrink-0 whitespace-nowrap px-2 py-0.5 text-[10px] font-semibold ${
                              isAnchor
                                ? "bg-white/15 text-[#F4F2ED]"
                                : "bg-[#D94E1F] text-white"
                            }`}
                          >
                            {plan.badge}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-4 font-bricolage text-2xl font-bold leading-tight">
                        {plan.name}
                      </h3>
                      <p
                        className={`mt-1.5 text-sm leading-relaxed ${
                          isAnchor ? "text-white/75" : "text-[#111315]/75"
                        }`}
                      >
                        {plan.subtitle}
                      </p>

                      <div
                        className={`mt-5 border-y py-4 ${
                          isAnchor ? "border-white/15" : "border-[#DCD8CE]"
                        }`}
                      >
                        <p
                          className={`font-mono text-xs line-through ${
                            isAnchor ? "text-white/50" : "text-[#111315]/50"
                          }`}
                        >
                          Lista: {formatClp(plan.listPriceClp, plan.listPlus)}
                        </p>
                        <p className="mt-1 font-mono text-3xl font-bold tracking-tight">
                          {formatClp(plan.founderPriceClp)}
                        </p>
                        <p
                          className={`mt-1 font-mono text-xs ${
                            isAnchor ? "text-[#F6B094]" : "text-[#B43B14]"
                          }`}
                        >
                          Fundador · {plan.depositLabel}
                        </p>
                      </div>

                      <p
                        className={`mt-4 font-mono text-[11px] uppercase tracking-wider ${
                          isAnchor ? "text-white/65" : "text-[#111315]/65"
                        }`}
                      >
                        Alcance: {plan.skuScope}
                      </p>

                      <ul className="mt-4 flex-1 space-y-2.5 text-sm leading-snug">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 font-mono text-xs text-[#D94E1F]"
                            >
                              +
                            </span>
                            <span className={isAnchor ? "text-white/85" : "text-[#111315]/85"}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => openPlan(plan.id)}
                        className={`mt-6 inline-flex min-h-[48px] w-full items-center justify-center px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                          isAnchor
                            ? "bg-[#F4F2ED] text-[#111315] hover:bg-[#D94E1F] hover:text-white"
                            : isFeatured
                            ? "bg-[#D94E1F] text-white hover:bg-[#B83E16]"
                            : "bg-[#111315] text-[#F4F2ED] hover:bg-[#D94E1F]"
                        }`}
                      >
                        {plan.ctaLabel} →
                      </button>
                    </article>
                  </RevealOnScroll>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col gap-3 border border-[#DCD8CE] bg-[#EAE6DC] px-5 py-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <p>
                <strong>Mantención opcional:</strong>{" "}
                <span className="font-mono font-semibold">
                  {formatClp(SITE_CONFIG.maintenanceMonthlyClp)} / mes
                </span>{" "}
                <span>(cambios comerciales y monitoreo técnico, sin atar el hosting).</span>
              </p>
              <span className="shrink-0 font-mono text-xs text-[#111315]/70">
                Opción B: suscripciones externas a cargo del cliente.
              </span>
            </div>
          </div>
        </section>

        {/* Calculadora 12 meses vs Shopify */}
        <section id="calculadora" className="scroll-mt-20 border-b border-[#DCD8CE] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-6">
                <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  03 / Ingeniería financiera
                </span>
                <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
                  Calculadora a 12 meses vs. plataformas mensuales
                </h2>
              </div>
              <ShopifySavingsCalc theme="mineral" />
            </RevealOnScroll>
          </div>
        </section>

        {/* Calificador Axis $0/mes */}
        <section
          id="calificador"
          className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#EAE6DC]/55 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-6 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  04 / Filtro pre-pago
                </span>
                <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
                  Define tu plan ideal antes de agendar o reservar
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#111315]/75">
                  3 preguntas en menos de 30 segundos para recomendarte el carril correcto (Playbook propio 1–15 SKUs o Opción B híbrida).
                </p>
              </div>
              <QualifierFlow
                theme="mineral"
                onSelectPlan={(planId, summary) => openPlan(planId, summary)}
              />
            </RevealOnScroll>
          </div>
        </section>

        {/* Vitrina de demos piloto + Presets del Vault */}
        <section id="demos" className="scroll-mt-20 border-b border-[#DCD8CE] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="flex flex-col gap-3 border-b border-[#DCD8CE] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                    05 / Vitrina piloto &amp; rutas por nicho
                  </span>
                  <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
                    Demos en comercio directo y servicios B2B
                  </h2>
                </div>
                <CopyToClipboard
                  value={SITE_CONFIG.publicContactEmail}
                  label="Copiar correo directo"
                  className="border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider hover:bg-[#111315] hover:text-[#F4F2ED]"
                />
              </div>
            </RevealOnScroll>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {PILOT_DEMOS.map((demo, idx) => (
                <RevealOnScroll key={demo.id} variant="clip" delayMs={idx * 90}>
                  <article
                    id={demo.id === "forjax" ? "demo-forjax" : undefined}
                    className="flex h-full flex-col border border-[#CFC9BC] bg-white/65"
                  >
                    <MediaSlot id={demo.slotId} className="border-x-0 border-t-0" />
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#111315]/65">
                        <span>{demo.label}</span>
                        <span>{demo.category}</span>
                      </div>
                      <h3 className="mt-3 font-bricolage text-2xl font-bold">{demo.name}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#111315]/75">
                        {demo.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {demo.metrics.map((m) => (
                          <span
                            key={m}
                            className="border border-[#DCD8CE] bg-[#F4F2ED] px-2.5 py-1 font-mono text-[11px]"
                          >
                            {m}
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
                            Abrir demo en vivo ↗
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openPlan("pro", "Referencia demo: FORJAX B2B Industrial")}
                            className="inline-flex min-h-[44px] items-center bg-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#D94E1F]"
                          >
                            Cotizar enfoque B2B →
                          </button>
                        )}
                        <Link
                          href={demo.spokeHref}
                          className="inline-flex min-h-[44px] items-center border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#EAE6DC]"
                        >
                          Ver página del rubro
                        </Link>
                      </div>
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>

            {/* Nota de estilos adaptables de ZVault */}
            <RevealOnScroll className="mt-10">
              <div className="border border-[#DCD8CE] bg-[#EAE6DC]/60 p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                      ZVault · Direcciones adaptables
                    </p>
                    <h3 className="mt-1 font-bricolage text-xl font-bold">
                      No vendemos plantillas repetidas: adaptamos la estética al rubro
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[#111315]/60">
                    3 sistemas base listos (&lt; 15 KB JS)
                  </span>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {VAULT_STYLES.map((style) => (
                    <div key={style.id} className="border border-[#D4CFC3] bg-[#F4F2ED] p-4">
                      <div className="flex gap-1.5">
                        {style.swatches.map((hex) => (
                          <span
                            key={hex}
                            title={hex}
                            className="h-5 flex-1 border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      <p className="mt-3 text-sm font-semibold">{style.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#111315]/70">
                        {style.idealFor}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* FAQs nativas (<details> 0 KB JS) */}
        <section id="faqs" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <RevealOnScroll>
              <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                06 / Preguntas frecuentes
              </span>
              <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
                Respuestas directas antes de reservar
              </h2>
            </RevealOnScroll>
            <div className="mt-8 divide-y divide-[#CFC9BC] border-y border-[#CFC9BC]">
              {FAQS.map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold">
                    <span>{faq.question}</span>
                    <span className="shrink-0 font-mono text-lg text-[#D94E1F] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-[#111315]/75">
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
