"use client";

import { useState } from "react";
import {
  PILOT_DEMOS,
  PLANS,
  SITE_CONFIG,
  formatClp,
  getPlanById,
  type PlanId,
} from "@/config/oferta";
import { RevealOnScroll } from "@/components/transitions/RevealOnScroll";
import { ScrollProgress } from "@/components/transitions/ScrollProgress";
import { NativeDrawer } from "@/components/transitions/NativeDrawer";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";
import { ShopifySavingsCalc } from "@/components/conversion/ShopifySavingsCalc";
import { QualifierFlow } from "@/components/conversion/QualifierFlow";
import { ScopeCheckbox } from "@/components/conversion/ScopeCheckbox";
import { Phase0Switcher } from "@/components/Phase0Switcher";

export function Proposal3Client() {
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId | null>(null);
  const [qualifierSummary, setQualifierSummary] = useState("");
  const [scopeAccepted, setScopeAccepted] = useState(false);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const activePlan = selectedPlanId ? getPlanById(selectedPlanId) : null;

  const openPlan = (planId: PlanId, summary = "") => {
    setSelectedPlanId(planId);
    setQualifierSummary(summary);
    setScopeAccepted(false);
    setDemoNotice(null);
  };

  const closeDrawer = () => {
    setSelectedPlanId(null);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] pb-20 font-dm text-[#141D1A]">
      <ScrollProgress className="bg-[#C58B3B]" />

      {/* Serene Boutique Masthead */}
      <header className="sticky top-0 z-30 border-b border-[#E6E1D6] bg-[#FAF8F4]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <span className="font-fraunces text-2xl font-semibold tracking-tight text-[#122620]">
            {SITE_CONFIG.brand}
          </span>
          <nav className="flex items-center gap-3 sm:gap-6">
            <a
              href="#planes"
              className="hidden min-h-[44px] items-center text-sm text-[#141D1A]/75 hover:text-[#122620] md:inline-flex"
            >
              Inversión
            </a>
            <a
              href="#calculadora"
              className="hidden min-h-[44px] items-center text-sm text-[#141D1A]/75 hover:text-[#122620] md:inline-flex"
            >
              Comparativa
            </a>
            <a
              href="#demos"
              className="hidden min-h-[44px] items-center text-sm text-[#141D1A]/75 hover:text-[#122620] md:inline-flex"
            >
              Portafolio
            </a>
            <a
              href="#calificador"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-[#122620] px-5 text-xs font-medium tracking-wide text-[#FAF8F4] transition-colors hover:bg-[#1B4332]"
            >
              Reservar cupo
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Spacious Curated Editorial Hero */}
        <section className="border-b border-[#E6E1D6]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-24">
            <RevealOnScroll className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#D9D2C4] bg-[#F3EFE6] px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#7A541C] sm:text-[11px] sm:tracking-widest">
                <span>Propuesta 03 · Boutique Editorial &amp; Tinta</span>
              </p>
              <h1 className="mt-7 font-fraunces text-4xl font-normal leading-[1.08] tracking-tight text-[#122620] sm:text-6xl">
                Páginas con <em className="italic text-[#C58B3B]">oficio editorial</em> diseñadas para vender en Chile.
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#141D1A]/75 sm:text-lg">
                Unimos calma visual, carga instantánea y checkout embebido Mercado Pago para que tu marca inspire confianza desde el primer segundo, sin suscripciones eternas.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="#planes"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#122620] px-7 py-3 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#1B4332] sm:w-auto"
                >
                  Explorar planes Fundador
                </a>
                <a
                  href="#calificador"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#122620]/35 px-7 py-3 text-sm font-medium text-[#122620] transition-colors hover:border-[#122620] hover:bg-[#F3EFE6] sm:w-auto"
                >
                  Diagnosticar mi caso
                </a>
              </div>
            </RevealOnScroll>

            {/* Framed Deep Pine Studio Dossier Card */}
            <RevealOnScroll variant="clip" delayMs={120} className="mt-14">
              <div className="grid overflow-hidden rounded-3xl border border-[#122620]/15 bg-[#122620] text-[#FAF8F4] md:grid-cols-12">
                <div className="p-7 sm:p-10 md:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#E2B571]">
                    Edición Fundador · {SITE_CONFIG.founderSlotsRemaining} de {SITE_CONFIG.founderSlotsTotal} cupos
                  </p>
                  <h2 className="mt-3 font-fraunces text-2xl font-normal leading-snug sm:text-3xl">
                    “Tu negocio conserva el 100% de sus cuentas, código ligero y relación con el cliente.”
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#FAF8F4]/75">
                    Antofagasta para todo Chile. Valores netos, sin promesas irreales ni scripts pesados que frenen la experiencia móvil.
                  </p>
                </div>
                <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border-t border-white/10 md:col-span-5 md:border-l md:border-t-0">
                  <div className="p-6">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">Hosting inicial</p>
                    <p className="mt-2 font-fraunces text-3xl text-[#E2B571]">$0</p>
                    <p className="text-xs text-white/65">por mes</p>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">Transiciones</p>
                    <p className="mt-2 font-fraunces text-3xl text-[#FAF8F4]">&lt;15 KB</p>
                    <p className="text-xs text-white/65">CSS + GPU</p>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">Pasarela</p>
                    <p className="mt-2 text-sm font-medium text-[#FAF8F4]">Mercado Pago</p>
                    <p className="text-xs text-white/65">Embebido Modo B</p>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">Cookies</p>
                    <p className="mt-2 text-sm font-medium text-[#FAF8F4]">Solo técnicas</p>
                    <p className="text-xs text-white/65">Cero banner sin Ads</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* Pricing Dossier */}
        <section id="planes" className="scroll-mt-20 border-b border-[#E6E1D6] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll className="text-center">
              <p className="font-mono text-xs uppercase tracking-widest text-[#7A541C]">
                Inversión &amp; Alcance
              </p>
              <h2 className="mt-3 font-fraunces text-3xl font-normal tracking-tight text-[#122620] sm:text-5xl">
                Tres formatos pensados según tu catálogo
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#141D1A]/70">
                Valores expresados en pesos chilenos netos. Cada proyecto incluye 2 rondas cerradas de revisión.
              </p>
            </RevealOnScroll>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {PLANS.map((plan, idx) => {
                const isFeatured = Boolean(plan.featured);
                const isAnchor = Boolean(plan.anchorRole);
                return (
                  <RevealOnScroll key={plan.id} delayMs={idx * 90} className="flex">
                    <article
                      className={`flex w-full flex-col rounded-3xl border p-7 transition-transform duration-300 ease-editorial hover:-translate-y-1 ${
                        isFeatured
                          ? "border-[#122620] bg-[#122620] text-[#FAF8F4]"
                          : isAnchor
                          ? "border-[#C58B3B] bg-[#F3EFE6] text-[#141D1A]"
                          : "border-[#E0D9CA] bg-white/75 text-[#141D1A]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                        <span className={isFeatured ? "text-[#E2B571]" : "text-[#7A541C]"}>
                          Edición {plan.code}
                        </span>
                        {plan.badge ? (
                          <span
                            className={`shrink-0 whitespace-nowrap rounded-full px-3 py-0.5 text-[10px] font-medium ${
                              isFeatured
                                ? "bg-[#C58B3B] text-[#122620]"
                                : "border border-[#C58B3B]/45 bg-[#C58B3B]/15 text-[#7A541C]"
                            }`}
                          >
                            {plan.badge}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-4 font-fraunces text-2xl font-normal leading-tight">
                        {plan.name}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isFeatured ? "text-[#FAF8F4]/75" : "text-[#141D1A]/70"
                        }`}
                      >
                        {plan.subtitle}
                      </p>

                      <div
                        className={`mt-6 border-y py-5 ${
                          isFeatured ? "border-white/15" : "border-[#E0D9CA]"
                        }`}
                      >
                        <p
                          className={`font-mono text-xs line-through ${
                            isFeatured ? "text-white/50" : "text-[#141D1A]/45"
                          }`}
                        >
                          Valor lista: {formatClp(plan.listPriceClp, plan.listPlus)}
                        </p>
                        <p className="mt-1 font-fraunces text-4xl font-normal tracking-tight">
                          {formatClp(plan.founderPriceClp)}
                        </p>
                        <p
                          className={`mt-1.5 font-mono text-xs ${
                            isFeatured ? "text-[#E2B571]" : "text-[#1B4332]"
                          }`}
                        >
                          Cupo Fundador · {plan.depositLabel}
                        </p>
                      </div>

                      <ul className="mt-5 flex-1 space-y-3 text-sm leading-snug">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className={`shrink-0 font-mono text-xs ${
                                isFeatured ? "text-[#E2B571]" : "text-[#C58B3B]"
                              }`}
                            >
                              ✦
                            </span>
                            <span className={isFeatured ? "text-[#FAF8F4]/85" : "text-[#141D1A]/85"}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => openPlan(plan.id)}
                        className={`mt-7 inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                          isFeatured
                            ? "bg-[#C58B3B] text-[#122620] hover:bg-[#D69B4A]"
                            : "bg-[#122620] text-[#FAF8F4] hover:bg-[#1B4332]"
                        }`}
                      >
                        {plan.ctaLabel}
                      </button>
                    </article>
                  </RevealOnScroll>
                );
              })}
            </div>

            <p className="mt-8 text-center text-sm text-[#141D1A]/75">
              Mantención opcional:{" "}
              <strong className="font-mono text-[#122620]">
                {formatClp(SITE_CONFIG.maintenanceMonthlyClp)} / mes
              </strong>
              . En Opción B, suscripciones de terceros (Shopify/Jumpseller, apps, dominio) corren por cuenta del cliente.
            </p>
          </div>
        </section>

        {/* Calculator */}
        <section id="calculadora" className="scroll-mt-20 border-b border-[#E6E1D6] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <ShopifySavingsCalc theme="boutique" />
            </RevealOnScroll>
          </div>
        </section>

        {/* Qualifier */}
        <section id="calificador" className="scroll-mt-20 border-b border-[#E6E1D6] bg-[#F3EFE6]/70 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-8 max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-[#7A541C]">
                  Diagnóstico breve
                </p>
                <h2 className="mt-2 font-fraunces text-3xl font-normal text-[#122620] sm:text-4xl">
                  Identifica la arquitectura que calza con tu negocio
                </h2>
              </div>
              <QualifierFlow
                theme="boutique"
                onSelectPlan={(planId, summary) => openPlan(planId, summary)}
              />
            </RevealOnScroll>
          </div>
        </section>

        {/* Curated Pilot Demos */}
        <section id="demos" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#7A541C]">
                  Selección piloto
                </p>
                <h2 className="mt-2 font-fraunces text-3xl font-normal text-[#122620] sm:text-4xl">
                  Casos base en comercio y servicios B2B
                </h2>
              </div>
              <CopyToClipboard
                value={SITE_CONFIG.contactEmailPreview}
                label="Copiar correo"
                className="rounded-full border border-[#122620]/30 px-5 text-xs font-medium text-[#122620] hover:bg-[#F3EFE6]"
              />
            </RevealOnScroll>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {PILOT_DEMOS.map((demo, idx) => (
                <RevealOnScroll key={demo.id} variant="clip" delayMs={idx * 100}>
                  <article
                    id={demo.id === "forjax" ? "demo-forjax" : undefined}
                    className="flex h-full flex-col rounded-3xl border border-[#E0D9CA] bg-white/80 p-7"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#7A541C]">
                      <span>{demo.label}</span>
                      <span className="text-[#141D1A]/60">{demo.category}</span>
                    </div>
                    <h3 className="mt-4 font-fraunces text-3xl font-normal text-[#122620]">
                      {demo.name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#141D1A]/75">
                      {demo.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {demo.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-full border border-[#E0D9CA] bg-[#FAF8F4] px-3 py-1 font-mono text-[11px] text-[#1B4332]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6">
                      {demo.external ? (
                        <a
                          href={demo.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-[44px] items-center rounded-full bg-[#122620] px-6 text-xs font-medium text-[#FAF8F4] hover:bg-[#1B4332]"
                        >
                          Ver demo fwp-24b ↗
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPlan("pro", "Referencia demo: FORJAX B2B Industrial")}
                          className="inline-flex min-h-[44px] items-center rounded-full border border-[#122620] px-6 text-xs font-medium text-[#122620] hover:bg-[#122620] hover:text-[#FAF8F4]"
                        >
                          Consultar enfoque B2B
                        </button>
                      )}
                    </div>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E6E1D6] bg-[#122620] py-12 text-[#FAF8F4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <p className="font-fraunces text-2xl">{SITE_CONFIG.brand}</p>
            <p className="mt-1 text-sm text-[#FAF8F4]/70">{SITE_CONFIG.location}</p>
            <p className="mt-2 font-mono text-xs text-[#FAF8F4]/55">
              Valores netos · Sin banner de cookies mientras enableAdPixels sea false.
            </p>
          </div>
          <CopyToClipboard
            value={SITE_CONFIG.contactRefPreview}
            label="Copiar código Fundador"
            className="rounded-full border border-white/25 px-5 font-mono text-xs text-[#FAF8F4] hover:bg-white/10"
          />
        </div>
      </footer>

      <NativeDrawer
        open={Boolean(activePlan)}
        onClose={closeDrawer}
        title={activePlan ? `Reserva · ${activePlan.name}` : "Reserva"}
        subtitle={
          activePlan
            ? `${formatClp(activePlan.founderPriceClp)} neto · ${activePlan.depositLabel}`
            : undefined
        }
        panelClassName="bg-[#FAF8F4] text-[#141D1A] border-l border-[#D9D2C4]"
        headerClassName="border-b border-[#E6E1D6] bg-[#F3EFE6]"
        closeButtonClassName="border-[#D9D2C4] text-[#122620] hover:bg-[#122620] hover:text-[#FAF8F4]"
      >
        {activePlan ? (
          <div className="space-y-5">
            {qualifierSummary ? (
              <div className="rounded-2xl border border-[#E0D9CA] bg-[#F3EFE6] px-4 py-3 font-mono text-xs text-[#1B4332]">
                {qualifierSummary}
              </div>
            ) : null}

            <div className="rounded-2xl border border-[#E0D9CA] bg-white p-5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-fraunces text-lg text-[#122620]">{activePlan.name}</span>
                <span className="font-mono text-lg font-bold text-[#122620]">
                  {formatClp(activePlan.founderPriceClp)}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-[#7A541C]">{activePlan.depositLabel}</p>
              <p className="mt-2 text-xs text-[#141D1A]/75">
                Entrega estimada: {activePlan.deliveryEstimate}. En Fase 1 este panel alojará el checkout embebido Mercado Pago Modo B.
              </p>
            </div>

            <ScopeCheckbox
              id="scope-p3"
              checked={scopeAccepted}
              onChange={setScopeAccepted}
              surfaceClassName="bg-[#F3EFE6] border-[#DDD5C5] text-[#141D1A]"
            />

            <button
              type="button"
              disabled={!scopeAccepted}
              onClick={() =>
                setDemoNotice(
                  `Acuerdo aceptado para ${activePlan.name}. Preparado para pago real en Fase 1.`
                )
              }
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#122620] px-5 py-3 text-sm font-medium text-[#FAF8F4] transition-colors hover:bg-[#1B4332] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {activePlan.depositClp
                ? `Continuar a reserva ${formatClp(activePlan.depositClp)}`
                : "Solicitar evaluación Opción B"}
            </button>

            {demoNotice ? (
              <p className="rounded-2xl border border-[#1B4332]/25 bg-[#1B4332]/10 p-3 text-xs text-[#122620]">
                {demoNotice}
              </p>
            ) : null}
          </div>
        ) : null}
      </NativeDrawer>

      <Phase0Switcher />
    </div>
  );
}
