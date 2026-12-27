"use client";

import Link from "next/link";
import { useState } from "react";
import { SPOKES, type SpokeConfig } from "@/config/angulos";
import { SITE_CONFIG, formatClp, getPlanById, type PlanId } from "@/config/oferta";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MediaSlot } from "@/components/MediaSlot";
import { RevealOnScroll } from "@/components/transitions/RevealOnScroll";
import { ScrollProgress } from "@/components/transitions/ScrollProgress";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";
import { ShopifySavingsCalc } from "@/components/conversion/ShopifySavingsCalc";
import { QualifierFlow } from "@/components/conversion/QualifierFlow";
import { EmbeddedCheckoutDrawer } from "@/components/checkout/EmbeddedCheckoutDrawer";

interface SpokeClientProps {
  slug: SpokeConfig["slug"];
}

export function SpokeClient({ slug }: SpokeClientProps) {
  const spoke = SPOKES[slug];
  const recommended = getPlanById(spoke.recommendedPlanId);
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId | null>(null);
  const [qualifierSummary, setQualifierSummary] = useState("");

  const openPlan = (planId: PlanId, summary = "") => {
    setDrawerPlanId(planId);
    setQualifierSummary(summary);
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315]">
      <ScrollProgress className="bg-[#D94E1F]" />
      <SiteHeader ctaHref="#calificador" ctaLabel="Evaluar mi caso" />

      <main>
        <section className="border-b border-[#DCD8CE]">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <RevealOnScroll>
                <span className="inline-flex border border-[#111315]/20 bg-[#EAE6DC] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                  {spoke.eyebrow}
                </span>
                <h1 className="mt-6 font-bricolage text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
                  {spoke.headline}
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#111315]/75 sm:text-lg">
                  {spoke.subheadline}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openPlan(spoke.recommendedPlanId, `Spoke: ${spoke.slug}`)}
                    className="inline-flex min-h-[48px] items-center justify-center bg-[#D94E1F] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B83E16]"
                  >
                    {spoke.ctaPrimary} →
                  </button>
                  {spoke.demoExternal ? (
                    <a
                      href={spoke.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center border border-[#111315] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
                    >
                      {spoke.ctaSecondary} ↗
                    </a>
                  ) : (
                    <a
                      href="#calificador"
                      className="inline-flex min-h-[48px] items-center justify-center border border-[#111315] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
                    >
                      {spoke.ctaSecondary}
                    </a>
                  )}
                </div>

                <div className="mt-8 grid grid-cols-3 divide-x divide-[#DCD8CE] border border-[#DCD8CE] bg-[#EAE6DC]/60">
                  {spoke.metricsStrip.map((item) => (
                    <div key={item.label} className="px-3 py-3 sm:px-4">
                      <p className="font-mono text-[10px] uppercase text-[#111315]/60">
                        {item.label}
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-5">
              <div className={slug === "marcas-dtc" ? "mx-auto w-full max-w-[360px]" : ""}>
                <RevealOnScroll variant="clip" delayMs={100}>
                  <MediaSlot id={spoke.mediaSlotId} />
                </RevealOnScroll>
              </div>
            </div>
          </div>
        </section>

        {/* Puntos de dolor */}
        <section className="border-b border-[#DCD8CE] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                01 / Lo habitual
              </span>
              <h2 className="mt-2 font-bricolage text-4xl font-bold tracking-tight sm:text-5xl">
                Qué resolvemos.
              </h2>
            </RevealOnScroll>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {spoke.painPoints.map((item, idx) => (
                <RevealOnScroll key={item.code} delayMs={idx * 80}>
                  <article className="h-full border border-[#CFC9BC] bg-white/65 p-6">
                    <p className="font-mono text-xs text-[#D94E1F]">{item.code}</p>
                    <h3 className="mt-3 font-bricolage text-xl font-bold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#111315]/75">
                      {item.detail}
                    </p>
                  </article>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Plan recomendado */}
        <section className="border-b border-[#DCD8CE] bg-[#111315] py-14 text-[#F4F2ED] sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                02 / Recomendado
              </span>
              <h2 className="mt-2 font-bricolage text-4xl font-bold sm:text-5xl">
                {recommended.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {recommended.subtitle} ({recommended.skuScope}). Plazo estimado:{" "}
                {recommended.deliveryEstimate}.
              </p>
              <div className="mt-6 border-y border-white/15 py-4 font-mono">
                <p className="text-xs text-white/50 line-through">
                  Lista: {formatClp(recommended.listPriceClp, recommended.listPlus)}
                </p>
                <p className="mt-1 text-3xl font-bold">
                  {formatClp(recommended.founderPriceClp)}
                </p>
                <p className="mt-1 text-xs text-[#F6B094]">
                  Cupo Fundador · {recommended.depositLabel} (valores netos)
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openPlan(recommended.id, `Spoke: ${spoke.slug}`)}
                  className="inline-flex min-h-[48px] items-center bg-[#D94E1F] px-6 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#B83E16]"
                >
                  {recommended.ctaLabel} →
                </button>
                <Link
                  href={`/wa?msg=${encodeURIComponent(spoke.waMessage)}`}
                  prefetch={false}
                  className="inline-flex min-h-[48px] items-center border border-white/30 px-5 font-mono text-xs uppercase tracking-wider text-white hover:bg-white/10"
                >
                  Consultar por WhatsApp ↗
                </Link>
              </div>
            </div>

            <div className="border border-white/15 bg-white/5 p-6 lg:col-span-6">
              <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3 font-mono text-[11px] uppercase tracking-wider text-white/65">
                <span>Qué incluye</span>
                <span>{spoke.demoLabel}</span>
              </div>
              <ul className="mt-4 space-y-3 text-sm text-white/85">
                {spoke.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span aria-hidden="true" className="font-mono text-[#D94E1F]">
                      +
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                <CopyToClipboard
                  value={SITE_CONFIG.publicContactEmail}
                  label="Copiar correo directo"
                  className="border border-white/25 px-3.5 font-mono text-xs text-white hover:bg-white/10"
                />
                <Link
                  href="/#planes"
                  className="font-mono text-xs text-white/75 underline hover:text-[#D94E1F]"
                >
                  Ver los 3 planes →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 border-b border-[#DCD8CE] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <ShopifySavingsCalc theme="mineral" />
          </div>
        </section>

        <section id="calificador" className="scroll-mt-20 py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <QualifierFlow
              theme="mineral"
              onSelectPlan={(planId, summary) => openPlan(planId, `${spoke.slug} | ${summary}`)}
            />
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
