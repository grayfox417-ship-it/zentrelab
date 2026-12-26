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

export function Proposal1Client() {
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
    <div className="min-h-screen bg-[#F4F2ED] pb-20 font-jakarta text-[#111315]">
      <ScrollProgress className="bg-[#D94E1F]" />

      {/* Top ruled bar */}
      <header className="sticky top-0 z-30 border-b border-[#DCD8CE] bg-[#F4F2ED]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="font-bricolage text-xl font-bold tracking-tight">
              {SITE_CONFIG.brand}
            </span>
            <span className="hidden border-l border-[#CFC9BC] pl-3 font-mono text-[11px] uppercase tracking-wider text-[#111315]/65 sm:inline">
              Antofagasta · Chile
            </span>
          </div>
          <nav className="flex items-center gap-2 sm:gap-5">
            <a
              href="#planes"
              className="hidden min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-[#111315]/75 hover:text-[#D94E1F] md:inline-flex"
            >
              Planes
            </a>
            <a
              href="#calculadora"
              className="hidden min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-[#111315]/75 hover:text-[#D94E1F] md:inline-flex"
            >
              Comparativa
            </a>
            <a
              href="#demos"
              className="hidden min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-[#111315]/75 hover:text-[#D94E1F] md:inline-flex"
            >
              Demos
            </a>
            <a
              href="#calificador"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-none border border-[#111315] bg-[#111315] px-4 font-mono text-xs font-medium uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#D94E1F] hover:border-[#D94E1F]"
            >
              {SITE_CONFIG.founderSlotsRemaining}/{SITE_CONFIG.founderSlotsTotal} Cupos
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Asymmetric Architectural Hero */}
        <section className="border-b border-[#DCD8CE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <RevealOnScroll>
                <div className="inline-flex flex-wrap items-center gap-2 border border-[#111315]/20 bg-[#EAE6DC] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider">
                  <span className="h-2 w-2 rounded-full bg-[#D94E1F]" />
                  <span>Propuesta 01 · Editorial Mineral &amp; Acero</span>
                </div>
                <h1 className="mt-6 font-bricolage text-4xl font-bold leading-[1.03] tracking-tight sm:text-6xl lg:text-[64px]">
                  Sitios web hechos para cerrar ventas, sin mensualidades fijas.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#111315]/75 sm:text-lg">
                  Construimos embudos rápidos en Next.js con pasarela Mercado Pago embebida, correos automáticos y panel propio para pymes y negocios en Chile.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="#planes"
                    className="inline-flex min-h-[48px] items-center justify-center bg-[#D94E1F] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B83E16]"
                  >
                    Ver 3 planes Fundador →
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
              <RevealOnScroll variant="clip" delayMs={120}>
                <div className="border border-[#111315] bg-[#111315] p-6 text-[#F4F2ED] sm:p-7">
                  <div className="flex items-center justify-between border-b border-white/15 pb-4 font-mono text-[11px] uppercase tracking-wider text-white/65">
                    <span>Especificación técnica</span>
                    <span>REV 2026.1</span>
                  </div>
                  <dl className="mt-5 space-y-4">
                    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                      <dt className="text-xs text-white/70">Hosting inicial</dt>
                      <dd className="font-mono text-xl font-semibold text-[#F4F2ED]">$0 / mes</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                      <dt className="text-xs text-white/70">JS de transiciones</dt>
                      <dd className="font-mono text-xl font-semibold text-[#D94E1F]">&lt; 15 KB</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                      <dt className="text-xs text-white/70">Alcance Playbook propio</dt>
                      <dd className="font-mono text-lg font-semibold">1–15 SKUs</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 pb-1">
                      <dt className="text-xs text-white/70">Cupos Fundador</dt>
                      <dd className="font-mono text-lg font-semibold">
                        {SITE_CONFIG.founderSlotsRemaining} disponibles
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-5 border-t border-white/15 pt-4 text-xs leading-relaxed text-white/70">
                    Propiedad 100% del cliente: dominio, Mercado Pago y Resend se configuran a tu nombre. Valores netos.
                  </p>
                </div>
              </RevealOnScroll>
            </div>
          </div>

          {/* Ruled KPI Strip */}
          <div className="border-t border-[#DCD8CE] bg-[#EAE6DC]/65">
            <div className="mx-auto grid max-w-6xl divide-y divide-[#DCD8CE] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="px-5 py-4 sm:px-8">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#111315]/60">01 · Pasarela</p>
                <p className="mt-1 text-sm font-semibold">Mercado Pago Modo B embebido</p>
              </div>
              <div className="px-5 py-4 sm:px-8">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#111315]/60">02 · Control</p>
                <p className="mt-1 text-sm font-semibold">Panel /admin con stock atómico</p>
              </div>
              <div className="px-5 py-4 sm:px-8">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#111315]/60">03 · Privacidad</p>
                <p className="mt-1 text-sm font-semibold">Cero banner de cookies sin Ads</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Table with Opción B Anchor */}
        <section id="planes" className="scroll-mt-20 border-b border-[#DCD8CE] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="flex flex-col gap-4 border-b border-[#111315] pb-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                    01 / Arquitectura de oferta
                  </span>
                  <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-5xl">
                    Tres niveles. Valores cerrados.
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#111315]/75">
                  Todos los montos son <strong>netos</strong>. Precios Cupo Fundador limitados a los primeros{" "}
                  {SITE_CONFIG.founderSlotsTotal} proyectos.
                </p>
              </div>
            </RevealOnScroll>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {PLANS.map((plan, idx) => {
                const isAnchor = Boolean(plan.anchorRole);
                const isFeatured = Boolean(plan.featured);
                return (
                  <RevealOnScroll key={plan.id} delayMs={idx * 90} className="flex">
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
                              className={`mt-0.5 shrink-0 font-mono text-xs ${
                                isAnchor ? "text-[#D94E1F]" : "text-[#D94E1F]"
                              }`}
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
                Suscripciones externas Opción B: a cargo del cliente.
              </span>
            </div>
          </div>
        </section>

        {/* Calculator Section */}
        <section id="calculadora" className="scroll-mt-20 border-b border-[#DCD8CE] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-6">
                <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  02 / Ingeniería financiera
                </span>
                <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
                  Calculadora a 12 meses vs. plataformas mensuales
                </h2>
              </div>
              <ShopifySavingsCalc theme="mineral" />
            </RevealOnScroll>
          </div>
        </section>

        {/* Axis $0/mes Qualifier Section */}
        <section id="calificador" className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#EAE6DC]/55 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-6 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  03 / Filtro pre-pago
                </span>
                <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
                  Define tu plan ideal antes de agendar o reservar
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#111315]/75">
                  Reemplaza formularios eternos y chats genéricos: 3 clics en menos de 30 segundos para dirigirte al carril correcto.
                </p>
              </div>
              <QualifierFlow
                theme="mineral"
                onSelectPlan={(planId, summary) => openPlan(planId, summary)}
              />
            </RevealOnScroll>
          </div>
        </section>

        {/* Pilot Showcase */}
        <section id="demos" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="flex flex-col gap-3 border-b border-[#DCD8CE] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                    04 / Vitrina piloto
                  </span>
                  <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
                    Arquitectura verificada en casos reales
                  </h2>
                </div>
                <CopyToClipboard
                  value={SITE_CONFIG.contactEmailPreview}
                  label="Copiar correo directo"
                  className="border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider hover:bg-[#111315] hover:text-[#F4F2ED]"
                />
              </div>
            </RevealOnScroll>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {PILOT_DEMOS.map((demo, idx) => (
                <RevealOnScroll key={demo.id} variant="clip" delayMs={idx * 100}>
                  <article
                    id={demo.id === "forjax" ? "demo-forjax" : undefined}
                    className="flex h-full flex-col border border-[#CFC9BC] bg-white/60 p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#111315]/65">
                      <span>{demo.label}</span>
                      <span>{demo.category}</span>
                    </div>
                    <h3 className="mt-4 font-bricolage text-2xl font-bold">{demo.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#111315]/75">
                      {demo.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {demo.metrics.map((m) => (
                        <span
                          key={m}
                          className="border border-[#DCD8CE] bg-[#F4F2ED] px-2.5 py-1 font-mono text-[11px]"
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
                          className="inline-flex min-h-[44px] items-center bg-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#D94E1F]"
                        >
                          Abrir demo en vivo ↗
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPlan("pro", "Referencia demo: FORJAX B2B Industrial")}
                          className="inline-flex min-h-[44px] items-center border border-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
                        >
                          Solicitar demo B2B →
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

      <footer className="border-t border-[#DCD8CE] bg-[#111315] py-10 text-[#F4F2ED]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <p className="font-bricolage text-xl font-bold">{SITE_CONFIG.brand}</p>
            <p className="mt-1 text-sm text-white/70">{SITE_CONFIG.location}</p>
            <p className="mt-2 font-mono text-xs text-white/55">
              Valores netos · enableAdPixels: false (solo cookies técnicas, sin banner invasivo).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <CopyToClipboard
              value={SITE_CONFIG.contactRefPreview}
              label="Copiar código Fundador"
              className="border border-white/25 px-4 font-mono text-xs uppercase tracking-wider text-white hover:bg-white/10"
            />
          </div>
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
        panelClassName="bg-[#F4F2ED] text-[#111315] border-l border-[#111315]"
        headerClassName="border-b border-[#DCD8CE] bg-[#EAE6DC]"
        closeButtonClassName="border-[#111315] text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
      >
        {activePlan ? (
          <div className="space-y-5">
            {qualifierSummary ? (
              <div className="border border-[#DCD8CE] bg-white/70 px-4 py-3 font-mono text-xs">
                <span className="block opacity-65">Resumen del calificador:</span>
                <span className="mt-1 block font-semibold">{qualifierSummary}</span>
              </div>
            ) : null}

            <div className="border border-[#DCD8CE] bg-[#EAE6DC]/60 p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold">{activePlan.name}</span>
                <span className="font-mono text-lg font-bold">
                  {formatClp(activePlan.founderPriceClp)}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-[#B43B14]">{activePlan.depositLabel}</p>
              <p className="mt-2 text-xs text-[#111315]/75">
                Entrega estimada: {activePlan.deliveryEstimate}. Vista previa Fase 0: en Fase 1 aquí se integra el checkout embebido Mercado Pago Modo B o la redirección `/wa`.
              </p>
            </div>

            <ScopeCheckbox
              id="scope-p1"
              checked={scopeAccepted}
              onChange={setScopeAccepted}
              surfaceClassName="bg-white/70 border-[#CFC9BC] text-[#111315]"
            />

            <button
              type="button"
              disabled={!scopeAccepted}
              onClick={() =>
                setDemoNotice(
                  `Flujo validado para ${activePlan.name}. En Fase 1 se activará el cobro seguro / reserva.`
                )
              }
              className="inline-flex min-h-[48px] w-full items-center justify-center bg-[#D94E1F] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B83E16] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {activePlan.depositClp
                ? `Continuar a seña ${formatClp(activePlan.depositClp)}`
                : "Enviar solicitud Opción B"}
            </button>

            {demoNotice ? (
              <p className="border border-[#111315]/20 bg-[#EAE6DC] p-3 text-xs font-medium">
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
