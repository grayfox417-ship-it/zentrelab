"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FORK1_FAQS,
  FORK1_LAB_IDENTITY,
  FORK1_LEGAL_DISCLOSURES,
  FORK1_PILOT_DEMOS,
  FORK1_PLANS,
  FORK1_QUALIFIER_STEPS,
  FORK1_SHOPIFY_PRESETS,
  FORK1_SITE_CONFIG,
  FORK1_VAULT_STYLES,
} from "@/config/fork1-snapshot";
import { formatClp, type LabNode, type PlanId } from "@/config/oferta";
import { SiteHeader } from "@/components/SiteHeader";
import { MediaSlot } from "@/components/MediaSlot";
import { RevealOnScroll } from "@/components/transitions/RevealOnScroll";
import { ScrollProgress } from "@/components/transitions/ScrollProgress";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";
import { NativeDrawer } from "@/components/transitions/NativeDrawer";
import { EmbeddedCheckoutDrawer } from "@/components/checkout/EmbeddedCheckoutDrawer";

export function Fork1HubClient() {
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId | null>(null);
  const [qualifierSummary, setQualifierSummary] = useState("");
  const [activeNodeId, setActiveNodeId] = useState<LabNode["id"]>(
    FORK1_LAB_IDENTITY.nodes[0].id
  );
  const [manifestOpen, setManifestOpen] = useState(false);

  // Estado calculadora congelada 8/10
  const [presetId, setPresetId] = useState(FORK1_SHOPIFY_PRESETS[0].id);
  const preset =
    FORK1_SHOPIFY_PRESETS.find((item) => item.id === presetId) ?? FORK1_SHOPIFY_PRESETS[0];
  const zentrelabOneTime = FORK1_PLANS[0].founderPriceClp;
  const monthlySubClp = (preset.shopifyMonthlyUsd + preset.appsMonthlyUsd) * preset.fxUsdClp;
  const monthlyExtraFeeClp = (preset.monthlySalesClp * preset.extraPlatformFeePct) / 100;
  const monthlyTotalPlatform = monthlySubClp + monthlyExtraFeeClp;
  const yearlyPlatformClp = monthlyTotalPlatform * 12;
  const savingsYear1 = yearlyPlatformClp - zentrelabOneTime;
  const maxVal = Math.max(yearlyPlatformClp, zentrelabOneTime, 1);
  const platformPct = Math.max(12, Math.round((yearlyPlatformClp / maxVal) * 100));
  const zentrelabPct = Math.max(12, Math.round((zentrelabOneTime / maxVal) * 100));

  // Estado calificador congelado 8/10
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const isComplete = stepIdx >= FORK1_QUALIFIER_STEPS.length;
  const currentStep =
    FORK1_QUALIFIER_STEPS[Math.min(stepIdx, FORK1_QUALIFIER_STEPS.length - 1)];
  const recommendPlanId = (): PlanId => {
    if (answers.skus === "16-300") return "masivo";
    if (answers.skus === "6-15" || answers.negocio === "embudo" || answers.negocio === "b2b") {
      return "pro";
    }
    return "base";
  };
  const recommended =
    FORK1_PLANS.find((p) => p.id === recommendPlanId()) ?? FORK1_PLANS[0];
  const summaryText = `SKUs: ${answers.skus ?? "-"} | Plazo: ${
    answers.urgencia ?? "-"
  } | Cierre: ${answers.negocio ?? "-"}`;

  const activeNode =
    FORK1_LAB_IDENTITY.nodes.find((n) => n.id === activeNodeId) ??
    FORK1_LAB_IDENTITY.nodes[0];

  const openPlan = (planId: PlanId, summary = "") => {
    setDrawerPlanId(planId);
    setQualifierSummary(summary);
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315]">
      <ScrollProgress className="bg-[#D94E1F]" />

      {/* Franja discreta de respaldo */}
      <div className="border-b border-[#111315] bg-[#111315] px-5 py-2 text-[#F4F2ED] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
          <span>
            Respaldo · Versión técnica original (8/10) — no indexada
          </span>
          <Link
            href="/"
            className="underline decoration-[#D94E1F] underline-offset-4 hover:text-[#F6B094]"
          >
            Ver versión actual (4/10) →
          </Link>
        </div>
      </div>

      <SiteHeader />

      <main>
        {/* Hero técnico 8/10 */}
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
                  Construimos embudos rápidos en Next.js con pasarela Mercado Pago embebida, correos automáticos y panel propio para marcas DTC y servicios B2B en Chile.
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

        {/* Nosotros técnico 8/10 */}
        <section
          id="nosotros"
          className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#EAE6DC]/45 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="flex flex-col gap-5 border-b border-[#111315] pb-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                    01 / Nosotros · Zen + Central
                  </span>
                  <h2 className="mt-3 font-bricolage text-3xl font-bold leading-[1.06] tracking-tight sm:text-5xl">
                    <span className="text-[#111315]">Zen</span>
                    <span className="mx-2 font-mono text-2xl font-normal text-[#D94E1F] sm:text-4xl">
                      +
                    </span>
                    <span className="text-[#111315]">Central</span>
                    <span className="block text-xl font-medium text-[#111315]/70 sm:mt-1 sm:text-2xl">
                      Calma operativa conectada a tu central de ventas.
                    </span>
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setManifestOpen(true)}
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center border border-[#111315] bg-[#F4F2ED] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
                >
                  Manifiesto técnico →
                </button>
              </div>
            </RevealOnScroll>

            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <RevealOnScroll className="lg:col-span-7">
                <blockquote className="border-l-4 border-[#D94E1F] bg-[#F4F2ED] p-6 sm:p-8">
                  <p className="font-bricolage text-lg font-medium leading-relaxed text-[#111315] sm:text-[21px]">
                    “{FORK1_LAB_IDENTITY.manifesto}”
                  </p>
                  <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCD8CE] pt-3 font-mono text-[11px] uppercase tracking-wider text-[#111315]/60">
                    <span>{FORK1_SITE_CONFIG.brand} · Antofagasta, Chile</span>
                    <span>
                      {FORK1_SITE_CONFIG.jsBudgetLabel} · {FORK1_SITE_CONFIG.hostingLabel}
                    </span>
                  </footer>
                </blockquote>
              </RevealOnScroll>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                <RevealOnScroll delayMs={80}>
                  <div className="border border-[#CFC9BC] bg-[#F4F2ED] p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                      {FORK1_LAB_IDENTITY.duality.zen.label} ·{" "}
                      {FORK1_LAB_IDENTITY.duality.zen.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#111315]/80">
                      {FORK1_LAB_IDENTITY.duality.zen.summary}
                    </p>
                  </div>
                </RevealOnScroll>
                <RevealOnScroll delayMs={140}>
                  <div className="border border-[#111315] bg-[#111315] p-5 text-[#F4F2ED]">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#F6B094]">
                      {FORK1_LAB_IDENTITY.duality.central.label} ·{" "}
                      {FORK1_LAB_IDENTITY.duality.central.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      {FORK1_LAB_IDENTITY.duality.central.summary}
                    </p>
                  </div>
                </RevealOnScroll>
              </div>
            </div>

            <RevealOnScroll className="mt-10" delayMs={100}>
              <div className="border border-[#111315] bg-[#111315] text-[#F4F2ED]">
                <div className="flex flex-col gap-3 border-b border-white/15 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-white/65">
                    Arquitectura de la central operativa · Explora cada nodo
                  </span>
                  <span className="font-mono text-[11px] text-[#D94E1F]">
                    4 módulos conectados
                  </span>
                </div>
                <div
                  role="tablist"
                  aria-label="Nodos técnicos Zentrelab"
                  className="grid grid-cols-2 border-b border-white/15 sm:grid-cols-4"
                >
                  {FORK1_LAB_IDENTITY.nodes.map((node) => {
                    const active = node.id === activeNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveNodeId(node.id)}
                        className={`flex min-h-[56px] flex-col items-start justify-center border-b border-r border-white/10 px-4 py-3 text-left transition-colors last:border-r-0 sm:border-b-0 ${
                          active
                            ? "bg-[#D94E1F] text-white"
                            : "bg-[#111315] text-white/75 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span className="font-mono text-[10px] uppercase tracking-wider opacity-80">
                          Nodo {node.code}
                        </span>
                        <span className="mt-0.5 font-bricolage text-base font-bold">
                          {node.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div
                  key={activeNode.id}
                  role="tabpanel"
                  className="step-transition grid gap-6 p-6 sm:p-7 md:grid-cols-12 md:items-center"
                >
                  <div className="md:col-span-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#F6B094]">
                      {activeNode.stackTag}
                    </p>
                    <h3 className="mt-2 font-bricolage text-3xl font-bold leading-tight">
                      {activeNode.code} · {activeNode.label}
                    </h3>
                    <p className="mt-3 inline-flex border border-white/20 bg-white/5 px-3 py-1 font-mono text-xs text-white/90">
                      {activeNode.techMetric}
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 md:col-span-8">
                    <div className="border border-white/15 bg-white/5 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">
                        Efecto Zen (sin fricción)
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white/85">
                        {activeNode.zenBenefit}
                      </p>
                    </div>
                    <div className="border border-[#D94E1F]/50 bg-[#D94E1F]/10 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#F6B094]">
                        Efecto Central (conversión)
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white/90">
                        {activeNode.centralOutcome}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-start">
              <RevealOnScroll variant="clip" delayMs={80}>
                <figure className="border border-[#CFC9BC] bg-[#F4F2ED]">
                  <MediaSlot id="about-lab-static" className="border-x-0 border-t-0" />
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 font-mono text-[11px] text-[#111315]/70">
                    <span>Slot estático · WebP editorial (&lt; 120 KB)</span>
                    <span className="text-[#D94E1F]">about-lab-static</span>
                  </figcaption>
                </figure>
              </RevealOnScroll>
              <RevealOnScroll variant="clip" delayMs={150}>
                <figure className="border border-[#CFC9BC] bg-[#F4F2ED]">
                  <MediaSlot id="about-lab-dynamic" className="border-x-0 border-t-0" />
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 font-mono text-[11px] text-[#111315]/70">
                    <span>Reel dual 16:9 · Consola + 4 nodos (con sonido)</span>
                    <span className="text-[#D94E1F]">about-lab-dynamic</span>
                  </figcaption>
                </figure>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        {/* Planes 8/10 */}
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
              {FORK1_PLANS.map((plan, idx) => {
                const isAnchor = Boolean(plan.anchorRole);
                const isFeatured = Boolean(plan.featured);
                return (
                  <RevealOnScroll key={plan.id} delayMs={idx * 85} className="flex">
                    <article
                      className={`flex w-full flex-col border p-6 sm:p-7 ${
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
                              isAnchor ? "bg-white/15 text-[#F4F2ED]" : "bg-[#D94E1F] text-white"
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
          </div>
        </section>

        {/* Calculadora 8/10 */}
        <section id="calculadora" className="scroll-mt-20 border-b border-[#DCD8CE] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mb-6">
              <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                03 / Ingeniería financiera
              </span>
              <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
                Calculadora a 12 meses vs. plataformas mensuales
              </h2>
            </div>
            <div className="rounded-2xl border border-[#D4CFC3] bg-[#EAE6DC] p-5 text-[#111315] sm:p-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="inline-block rounded-full border border-[#D94E1F]/25 bg-[#D94E1F]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#B43B14]">
                    Comparativa referencial 12 meses
                  </span>
                  <h3 className="mt-3 text-xl font-semibold leading-tight sm:text-2xl">
                    ¿Cuánto te cuesta pagar mensualidades en USD?
                  </h3>
                </div>
                <p className="font-mono text-xs text-[#111315]/70">
                  Valores netos · Hosting inicial $0/mes
                </p>
              </div>
              <div className="mt-5 grid gap-2 sm:grid-cols-3">
                {FORK1_SHOPIFY_PRESETS.map((item) => {
                  const active = item.id === preset.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPresetId(item.id)}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? "border-[#111315] bg-[#111315] text-[#F4F2ED]"
                          : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315] hover:border-[#111315]"
                      }`}
                    >
                      <span className="block text-sm font-semibold leading-snug">{item.label}</span>
                      <span className="mt-0.5 block text-xs opacity-75">{item.description}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#D4CFC3] bg-[#F4F2ED] p-4 sm:p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium">Plataforma mensual + apps</span>
                    <span className="font-mono text-base font-semibold sm:text-lg">
                      {formatClp(yearlyPlatformClp)}
                    </span>
                  </div>
                  <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-black/10">
                    <div
                      className="h-full rounded-full bg-[#111315]/25"
                      style={{ width: `${platformPct}%` }}
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-[#111315]/70">
                    ~{formatClp(monthlyTotalPlatform)} / mes ({preset.shopifyMonthlyUsd} +{" "}
                    {preset.appsMonthlyUsd} USD
                    {preset.extraPlatformFeePct > 0 ? ` + ${preset.extraPlatformFeePct}% comisión` : ""})
                  </p>
                </div>
                <div className="rounded-xl border border-[#D4CFC3] bg-[#F4F2ED] p-4 sm:p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium">Zentrelab Pack Base (Fundador)</span>
                    <span className="font-mono text-base font-semibold text-[#D94E1F] sm:text-lg">
                      {formatClp(zentrelabOneTime)}
                    </span>
                  </div>
                  <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-black/10">
                    <div
                      className="h-full rounded-full bg-[#D94E1F]"
                      style={{ width: `${zentrelabPct}%` }}
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-[#111315]/70">
                    Pago único · Hosting inicial $0/mes (sin mantención obligatoria)
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-col gap-3 border-t border-[#D4CFC3] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#111315]/70">
                    Diferencia estimada año 1
                  </p>
                  <p className="mt-0.5 font-mono text-2xl font-bold text-[#D94E1F] sm:text-3xl">
                    Ahorras ~{formatClp(savingsYear1)}
                  </p>
                </div>
                <p className="max-w-sm text-xs leading-relaxed text-[#111315]/70">
                  {preset.notes} No incluye comisiones bancarias de Mercado Pago.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Calificador 8/10 */}
        <section
          id="calificador"
          className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#EAE6DC]/55 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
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
            <div className="rounded-2xl border border-[#111315] bg-[#F4F2ED] p-5 text-[#111315] sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-wider opacity-75">
                  Calificador rápido · Patrón Axis $0/mes
                </span>
                <span className="font-mono text-xs font-semibold">
                  {isComplete ? "LISTO" : `PASO ${currentStep.stepNumber} / 03`}
                </span>
              </div>
              <div className="mt-5">
                {!isComplete ? (
                  <div>
                    <h3 className="text-xl font-semibold sm:text-2xl">{currentStep.question}</h3>
                    <p className="mt-1.5 text-sm text-[#111315]/70">{currentStep.helper}</p>
                    <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                      {currentStep.options.map((opt) => (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [currentStep.id]: opt.value }));
                            setStepIdx((prev) => prev + 1);
                          }}
                          className="min-h-[44px] rounded-xl border border-[#CFC9BC] bg-white/60 p-4 text-left hover:border-[#111315]"
                        >
                          <span className="block text-sm font-semibold">{opt.label}</span>
                          <span className="mt-1 block text-xs opacity-75">{opt.hint}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#D4CFC3] bg-[#EAE6DC] p-5">
                    <h3 className="text-2xl font-semibold">{recommended.name}</h3>
                    <p className="mt-1.5 text-sm text-[#111315]/70">
                      {recommended.subtitle} ({recommended.skuScope}).
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => openPlan(recommended.id, summaryText)}
                        className="inline-flex min-h-[44px] items-center rounded-xl bg-[#D94E1F] px-5 text-sm font-semibold text-white"
                      >
                        {recommended.ctaLabel} →
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAnswers({});
                          setStepIdx(0);
                        }}
                        className="inline-flex min-h-[44px] items-center rounded-xl border border-[#111315] px-4 text-sm font-medium"
                      >
                        Repetir filtro
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Demos y ZVault 8/10 */}
        <section id="demos" className="scroll-mt-20 border-b border-[#DCD8CE] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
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
                value={FORK1_SITE_CONFIG.publicContactEmail}
                label="Copiar correo directo"
                className="border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider hover:bg-[#111315] hover:text-[#F4F2ED]"
              />
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {FORK1_PILOT_DEMOS.map((demo) => (
                <article
                  key={demo.id}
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
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-10 border border-[#DCD8CE] bg-[#EAE6DC]/60 p-6">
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
                {FORK1_VAULT_STYLES.map((style) => (
                  <div key={style.id} className="border border-[#D4CFC3] bg-[#F4F2ED] p-4">
                    <div className="flex gap-1.5">
                      {style.swatches.map((hex) => (
                        <span
                          key={hex}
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
          </div>
        </section>

        {/* FAQs 8/10 */}
        <section id="faqs" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
              06 / Preguntas frecuentes
            </span>
            <h2 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
              Respuestas directas antes de reservar
            </h2>
            <div className="mt-8 divide-y divide-[#CFC9BC] border-y border-[#CFC9BC]">
              {FORK1_FAQS.map((faq) => (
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

      {/* Footer técnico original 8/10 */}
      <footer className="border-t border-[#DCD8CE] bg-[#111315] py-12 text-[#F4F2ED]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="font-bricolage text-2xl font-bold">{FORK1_SITE_CONFIG.brand}</p>
          <p className="mt-2 text-sm text-white/75">
            {FORK1_SITE_CONFIG.tagline}. {FORK1_SITE_CONFIG.location}.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-white/55">
            {FORK1_LEGAL_DISCLOSURES.cookiesPolicy}
          </p>
          <div className="mt-4 space-y-1 font-mono text-[11px] text-white/50">
            <p>
              {FORK1_LEGAL_DISCLOSURES.netPrices}{" "}
              {FORK1_LEGAL_DISCLOSURES.thirdPartySubscriptions}
            </p>
            <p>{FORK1_LEGAL_DISCLOSURES.noGuaranteedReturns}</p>
          </div>
        </div>
      </footer>

      <NativeDrawer
        open={manifestOpen}
        onClose={() => setManifestOpen(false)}
        title="Manifiesto técnico · Zentrelab"
        subtitle="Principios de ingeniería web y conversión directa"
        panelClassName="bg-[#F4F2ED] text-[#111315] border-l border-[#111315]"
        headerClassName="border-b border-[#DCD8CE] bg-[#EAE6DC]"
        closeButtonClassName="border-[#111315] text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-[#111315]/80">
            {FORK1_LAB_IDENTITY.manifesto}
          </p>
          {FORK1_LAB_IDENTITY.engineeringPrinciples.map((p) => (
            <div key={p.code} className="border border-[#CFC9BC] bg-white/80 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                {p.code}
              </p>
              <h3 className="mt-1 font-bricolage text-lg font-bold">{p.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-[#111315]/75">{p.detail}</p>
            </div>
          ))}
        </div>
      </NativeDrawer>

      <EmbeddedCheckoutDrawer
        open={Boolean(drawerPlanId)}
        planId={drawerPlanId}
        qualifierSummary={qualifierSummary}
        onClose={() => setDrawerPlanId(null)}
      />
    </div>
  );
}
