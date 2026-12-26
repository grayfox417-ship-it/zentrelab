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

export function Proposal2Client() {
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
    <div className="min-h-screen bg-[#090B0E] pb-20 font-inter text-[#F5F7FA]">
      <ScrollProgress className="bg-[#C6F432]" />

      {/* Top Sticky Obsidian Bar */}
      <header className="sticky top-0 z-30 border-b border-[#1E2530] bg-[#090B0E]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#C6F432] font-archivo text-sm font-black text-[#090B0E]">
              Z
            </span>
            <span className="font-archivo text-lg font-extrabold uppercase tracking-tight">
              {SITE_CONFIG.brand}
            </span>
          </div>
          <nav className="flex items-center gap-2 sm:gap-4">
            <a
              href="#planes"
              className="hidden min-h-[44px] items-center text-sm text-[#F5F7FA]/75 hover:text-[#C6F432] md:inline-flex"
            >
              Planes
            </a>
            <a
              href="#calculadora"
              className="hidden min-h-[44px] items-center text-sm text-[#F5F7FA]/75 hover:text-[#C6F432] md:inline-flex"
            >
              Ahorro
            </a>
            <a
              href="#demos"
              className="hidden min-h-[44px] items-center text-sm text-[#F5F7FA]/75 hover:text-[#C6F432] md:inline-flex"
            >
              Demos
            </a>
            <a
              href="#calificador"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-[#C6F432] px-4 font-archivo text-xs font-bold uppercase tracking-wide text-[#090B0E] transition-colors hover:bg-[#D5FA5D]"
            >
              Cotizar · {SITE_CONFIG.founderSlotsRemaining} cupos
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* High-impact Obsidian Hero with CSS-only ambient radial glow */}
        <section
          className="relative overflow-hidden border-b border-[#1E2530]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 75% 18%, rgba(198,244,50,0.14), transparent 42%), radial-gradient(circle at 18% 82%, rgba(56,189,248,0.10), transparent 40%)",
          }}
        >
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
            <RevealOnScroll>
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                <span className="h-2 w-2 rounded-full bg-[#C6F432]" />
                <span>Propuesta 02 · Obsidiana &amp; Voltaje DTC</span>
              </div>

              <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h1 className="font-archivo text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl lg:text-[64px]">
                    Cambia tu web lenta por un{" "}
                    <span className="text-[#C6F432]">embudo directo</span> en Chile.
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F5F7FA]/75 sm:text-lg">
                    Paga una vez, aloja con hosting inicial $0/mes y cobra con Mercado Pago embebido sin sacar al comprador de tu página.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="#planes"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#C6F432] px-6 py-3 font-archivo text-sm font-bold uppercase tracking-wide text-[#090B0E] transition-colors hover:bg-[#D5FA5D]"
                    >
                      Ver planes Cupo Fundador →
                    </a>
                    <a
                      href={SITE_CONFIG.demoUrls.fwp24b}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#2E3847] bg-[#12161C] px-6 py-3 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-[#C6F432]/60"
                    >
                      Probar demo fwp-24b ↗
                    </a>
                  </div>
                </div>

                {/* High-contrast speed & conversion dashboard card */}
                <div className="lg:col-span-5">
                  <RevealOnScroll variant="clip" delayMs={100}>
                    <div className="rounded-2xl border border-[#28313F] bg-[#12161C]/95 p-5 sm:p-6">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono uppercase tracking-wider text-[#38BDF8]">
                          Stack Playbook Z-MEDIA
                        </span>
                        <span className="rounded-full bg-[#C6F432]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#C6F432]">
                          LIVE-READY
                        </span>
                      </div>
                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-[#242C38] bg-[#0D1015] p-4">
                          <p className="font-mono text-[11px] uppercase text-[#F5F7FA]/55">Hosting</p>
                          <p className="mt-1 font-archivo text-2xl font-extrabold text-[#C6F432]">
                            $0/mes
                          </p>
                        </div>
                        <div className="rounded-xl border border-[#242C38] bg-[#0D1015] p-4">
                          <p className="font-mono text-[11px] uppercase text-[#F5F7FA]/55">Animación</p>
                          <p className="mt-1 font-archivo text-2xl font-extrabold text-[#F5F7FA]">
                            &lt;15 KB
                          </p>
                        </div>
                        <div className="rounded-xl border border-[#242C38] bg-[#0D1015] p-4">
                          <p className="font-mono text-[11px] uppercase text-[#F5F7FA]/55">Pago</p>
                          <p className="mt-1 text-sm font-bold text-[#F5F7FA]">MP Modo B</p>
                          <p className="text-[11px] text-[#F5F7FA]/60">Embebido PCI</p>
                        </div>
                        <div className="rounded-xl border border-[#242C38] bg-[#0D1015] p-4">
                          <p className="font-mono text-[11px] uppercase text-[#F5F7FA]/55">Cupos</p>
                          <p className="mt-1 text-sm font-bold text-[#38BDF8]">
                            {SITE_CONFIG.founderSlotsRemaining} de {SITE_CONFIG.founderSlotsTotal}
                          </p>
                          <p className="text-[11px] text-[#F5F7FA]/60">Precio Fundador</p>
                        </div>
                      </div>
                      <div className="mt-4 rounded-xl border border-[#242C38] bg-[#181E26] px-4 py-3 text-xs text-[#F5F7FA]/80">
                        Sin banner de cookies mientras no se carguen píxeles publicitarios de terceros. Valores netos.
                      </div>
                    </div>
                  </RevealOnScroll>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* Pricing Grid */}
        <section id="planes" className="scroll-mt-20 border-b border-[#1E2530] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#C6F432]">
                    Planes Cupo Fundador
                  </span>
                  <h2 className="mt-2 font-archivo text-3xl font-extrabold uppercase tracking-tight sm:text-5xl">
                    Inversión clara. Cero letra chica.
                  </h2>
                </div>
                <p className="max-w-sm text-sm text-[#F5F7FA]/70">
                  Playbook propio para 1–15 SKUs. Catálogos amplios van directo al carril híbrido Opción B.
                </p>
              </div>
            </RevealOnScroll>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {PLANS.map((plan, idx) => {
                const isFeatured = Boolean(plan.featured);
                const isAnchor = Boolean(plan.anchorRole);
                return (
                  <RevealOnScroll key={plan.id} delayMs={idx * 85} className="flex">
                    <article
                      className={`flex w-full flex-col rounded-2xl border p-6 transition-transform duration-300 ease-editorial hover:-translate-y-1 sm:p-7 ${
                        isFeatured
                          ? "border-[#C6F432] bg-[#161B23]"
                          : isAnchor
                          ? "border-[#38BDF8]/50 bg-[#10151D]"
                          : "border-[#242C38] bg-[#12161C]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[#F5F7FA]/55">
                          {plan.code} · {plan.deliveryEstimate}
                        </span>
                        {plan.badge ? (
                          <span
                            className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase ${
                              isFeatured
                                ? "bg-[#C6F432] text-[#090B0E]"
                                : "bg-[#38BDF8]/15 text-[#38BDF8]"
                            }`}
                          >
                            {plan.badge}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-4 font-archivo text-2xl font-extrabold leading-tight">
                        {plan.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#F5F7FA]/70">{plan.subtitle}</p>

                      <div className="mt-5 rounded-xl border border-[#242C38] bg-[#0D1015] p-4">
                        <p className="font-mono text-xs text-[#F5F7FA]/45 line-through">
                          Lista {formatClp(plan.listPriceClp, plan.listPlus)}
                        </p>
                        <p
                          className={`mt-1 font-archivo text-3xl font-black tracking-tight ${
                            isFeatured ? "text-[#C6F432]" : "text-[#F5F7FA]"
                          }`}
                        >
                          {formatClp(plan.founderPriceClp)}
                        </p>
                        <p className="mt-1 font-mono text-xs text-[#38BDF8]">
                          {plan.depositLabel}
                        </p>
                      </div>

                      <ul className="mt-5 flex-1 space-y-2.5 text-sm text-[#F5F7FA]/85">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex gap-2.5 leading-snug">
                            <span
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 font-mono text-xs text-[#C6F432]"
                            >
                              ✓
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => openPlan(plan.id)}
                        className={`mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl px-5 py-3 font-archivo text-xs font-bold uppercase tracking-wider transition-colors ${
                          isFeatured
                            ? "bg-[#C6F432] text-[#090B0E] hover:bg-[#D5FA5D]"
                            : isAnchor
                            ? "border border-[#38BDF8] bg-[#38BDF8]/10 text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#090B0E]"
                            : "bg-[#F5F7FA] text-[#090B0E] hover:bg-[#C6F432]"
                        }`}
                      >
                        {plan.ctaLabel} →
                      </button>
                    </article>
                  </RevealOnScroll>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-[#242C38] bg-[#12161C] px-5 py-4 text-sm text-[#F5F7FA]/85 sm:flex sm:items-center sm:justify-between">
              <p>
                <strong className="text-[#F5F7FA]">Mantención opcional:</strong>{" "}
                <span className="font-mono text-[#C6F432]">
                  {formatClp(SITE_CONFIG.maintenanceMonthlyClp)} / mes
                </span>{" "}
                · Valores netos sin amarres de hosting.
              </p>
              <span className="mt-1 block font-mono text-xs text-[#F5F7FA]/60 sm:mt-0">
                Opción B: suscripciones externas a cargo del cliente.
              </span>
            </div>
          </div>
        </section>

        {/* Savings Calculator */}
        <section id="calculadora" className="scroll-mt-20 border-b border-[#1E2530] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <ShopifySavingsCalc theme="obsidiana" />
            </RevealOnScroll>
          </div>
        </section>

        {/* Qualifier */}
        <section id="calificador" className="scroll-mt-20 border-b border-[#1E2530] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-6 max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                  Enrutamiento inteligente
                </span>
                <h2 className="mt-2 font-archivo text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                  Descubre tu pack en 3 clics
                </h2>
              </div>
              <QualifierFlow
                theme="obsidiana"
                onSelectPlan={(planId, summary) => openPlan(planId, summary)}
              />
            </RevealOnScroll>
          </div>
        </section>

        {/* Pilot Demos */}
        <section id="demos" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#C6F432]">
                    Portafolio piloto
                  </span>
                  <h2 className="mt-2 font-archivo text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                    Demos DTC y B2B sobre la misma base
                  </h2>
                </div>
                <CopyToClipboard
                  value={SITE_CONFIG.contactEmailPreview}
                  label="Copiar correo"
                  className="rounded-xl border border-[#2E3847] bg-[#12161C] px-4 font-mono text-xs text-[#F5F7FA] hover:border-[#C6F432]"
                />
              </div>
            </RevealOnScroll>

            <div className="grid gap-5 md:grid-cols-2">
              {PILOT_DEMOS.map((demo, idx) => (
                <RevealOnScroll key={demo.id} variant="clip" delayMs={idx * 90}>
                  <article
                    id={demo.id === "forjax" ? "demo-forjax" : undefined}
                    className="flex h-full flex-col rounded-2xl border border-[#242C38] bg-[#12161C] p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#C6F432]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#C6F432]">
                        {demo.label}
                      </span>
                      <span className="font-mono text-xs text-[#F5F7FA]/60">{demo.category}</span>
                    </div>
                    <h3 className="mt-4 font-archivo text-2xl font-extrabold">{demo.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#F5F7FA]/75">
                      {demo.summary}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {demo.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-lg border border-[#2A3342] bg-[#0D1015] px-2.5 py-1 font-mono text-[11px] text-[#38BDF8]"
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
                          className="inline-flex min-h-[44px] items-center rounded-xl bg-[#C6F432] px-5 font-archivo text-xs font-bold uppercase tracking-wide text-[#090B0E] hover:bg-[#D5FA5D]"
                        >
                          Visitar fwp-24b ↗
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPlan("pro", "Referencia demo: FORJAX B2B Industrial")}
                          className="inline-flex min-h-[44px] items-center rounded-xl border border-[#38BDF8]/50 px-5 font-archivo text-xs font-bold uppercase tracking-wide text-[#38BDF8] hover:bg-[#38BDF8]/10"
                        >
                          Reservar demo B2B →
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

      <footer className="border-t border-[#1E2530] bg-[#06070A] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-archivo text-lg font-extrabold uppercase">{SITE_CONFIG.brand}</p>
            <p className="text-xs text-[#F5F7FA]/65">{SITE_CONFIG.location} · Valores netos</p>
          </div>
          <CopyToClipboard
            value={SITE_CONFIG.contactRefPreview}
            label="Copiar referencia"
            className="rounded-xl border border-[#242C38] bg-[#12161C] px-4 font-mono text-xs text-[#F5F7FA] hover:border-[#C6F432]"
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
        panelClassName="bg-[#12161C] text-[#F5F7FA] border-l border-[#2A3342]"
        headerClassName="border-b border-[#242C38] bg-[#0D1015]"
        closeButtonClassName="border-[#2E3847] text-[#F5F7FA] hover:bg-white/10"
      >
        {activePlan ? (
          <div className="space-y-5">
            {qualifierSummary ? (
              <div className="rounded-xl border border-[#2A3342] bg-[#0D1015] px-4 py-3 font-mono text-xs text-[#38BDF8]">
                {qualifierSummary}
              </div>
            ) : null}

            <div className="rounded-xl border border-[#2A3342] bg-[#181E26] p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold">{activePlan.name}</span>
                <span className="font-archivo text-lg font-extrabold text-[#C6F432]">
                  {formatClp(activePlan.founderPriceClp)}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-[#38BDF8]">{activePlan.depositLabel}</p>
              <p className="mt-2 text-xs text-[#F5F7FA]/75">
                Entrega estimada: {activePlan.deliveryEstimate}. En Fase 1 se habilita Mercado Pago Modo B embebido en este drawer.
              </p>
            </div>

            <ScopeCheckbox
              id="scope-p2"
              checked={scopeAccepted}
              onChange={setScopeAccepted}
              surfaceClassName="bg-[#0D1015] border-[#2A3342] text-[#F5F7FA]"
            />

            <button
              type="button"
              disabled={!scopeAccepted}
              onClick={() =>
                setDemoNotice(
                  `Alcance validado para ${activePlan.name}. Listo para conectar checkout en Fase 1.`
                )
              }
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[#C6F432] px-5 py-3 font-archivo text-xs font-bold uppercase tracking-wider text-[#090B0E] transition-colors hover:bg-[#D5FA5D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {activePlan.depositClp
                ? `Confirmar seña ${formatClp(activePlan.depositClp)}`
                : "Enviar evaluación Opción B"}
            </button>

            {demoNotice ? (
              <p className="rounded-xl border border-[#C6F432]/30 bg-[#C6F432]/10 p-3 text-xs text-[#C6F432]">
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
