"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { SPOKES, type SpokeConfig } from "@/config/angulos";
import { SITE_CONFIG, formatClp, getPlanById, type PlanId } from "@/config/oferta";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { MediaSlot } from "@/components/MediaSlot";
import { RevealOnScroll } from "@/components/transitions/RevealOnScroll";
import { ScrollProgress } from "@/components/transitions/ScrollProgress";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";
import { ShopifySavingsCalc } from "@/components/conversion/ShopifySavingsCalc";
import { QualifierFlow } from "@/components/conversion/QualifierFlow";
import { FounderCountdown } from "@/components/conversion/FounderCountdown";
import { EmbeddedCheckoutDrawer } from "@/components/checkout/EmbeddedCheckoutDrawer";

interface SpokeClientProps {
  slug: SpokeConfig["slug"];
}

export function SpokeClient({ slug }: SpokeClientProps) {
  const spoke = SPOKES[slug];
  const recommended = getPlanById(spoke.recommendedPlanId);
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId | null>(null);
  const [qualifierSummary, setQualifierSummary] = useState("");
  const [activeCardIdx, setActiveCardIdx] = useState<number | null>(null);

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
                <p className="mt-5 max-w-xl text-justify text-base leading-relaxed text-[#111315]/75 sm:text-lg">
                  {spoke.subheadline}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openPlan(spoke.recommendedPlanId, `Spoke: ${spoke.slug}`)}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#D94E1F] px-7 py-3 text-[14px] font-semibold text-[#F4F2ED] transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-[#B83E16] motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    {spoke.ctaPrimary} →
                  </button>
                  {spoke.demoExternal ? (
                    <a
                      href={spoke.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] border-[#111315] px-7 py-3 text-[14px] font-semibold text-[#111315] transition-[transform,background-color,color] duration-200 hover:-translate-y-px hover:bg-[#111315] hover:text-[#F4F2ED] motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      {spoke.ctaSecondary} ↗
                    </a>
                  ) : (
                    <a
                      href="#calificador"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-full border-[1.5px] border-[#111315] px-7 py-3 text-[14px] font-semibold text-[#111315] transition-[transform,background-color,color] duration-200 hover:-translate-y-px hover:bg-[#111315] hover:text-[#F4F2ED] motion-reduce:transform-none motion-reduce:transition-none"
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

        {/* Errores habituales vs. Solución Zentrelab */}
        <section className="border-b border-[#DCD8CE] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <RevealOnScroll>
              <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                01 / Errores habituales vs. Zentrelab
              </span>
              <h2 className="mt-2 font-bricolage text-4xl font-bold tracking-tight sm:text-5xl">
                Lo que frena tus ventas. Cómo lo resolvemos.
              </h2>
            </RevealOnScroll>
            <div className="group/pain mt-8 grid gap-5 md:grid-cols-3">
              {spoke.painPoints.map((item, idx) => {
                const isActive = activeCardIdx === idx;
                return (
                  <RevealOnScroll key={item.code} delayMs={idx * 80} className="flex">
                    <article
                      data-dtc-card={item.code}
                      data-active={isActive ? "true" : "false"}
                      tabIndex={0}
                      onClick={() => setActiveCardIdx((prev) => (prev === idx ? null : idx))}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveCardIdx((prev) => (prev === idx ? null : idx));
                        }
                      }}
                      className={`group/card relative isolate flex h-full w-full cursor-pointer flex-col justify-between gap-5 overflow-hidden border border-[#CFC9BC] bg-white/80 p-6 transition-[transform,opacity,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E1F] md:hover:-translate-y-1 md:hover:border-[#111315] md:focus-within:-translate-y-1 md:group-hover/pain:opacity-45 md:hover:!opacity-100 md:focus-within:!opacity-100 motion-reduce:transform-none motion-reduce:transition-none ${
                        isActive ? "-translate-y-1 border-[#111315] md:!opacity-100" : ""
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 -z-10 bg-[#111315] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                          isActive
                            ? "scale-y-100 opacity-100"
                            : "scale-y-95 opacity-0 group-hover/card:scale-y-100 group-hover/card:opacity-100 group-focus-within/card:scale-y-100 group-focus-within/card:opacity-100"
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left bg-[#D94E1F] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover/card:scale-x-100 group-focus-within/card:scale-x-100"
                        }`}
                      />

                      <div>
                        <p
                          className={`font-mono text-[11px] uppercase tracking-wider transition-colors duration-200 ${
                            isActive
                              ? "text-white/55"
                              : "text-[#111315]/50 group-hover/card:text-white/55 group-focus-within/card:text-white/55"
                          }`}
                        >
                          ✕ Error habitual · {item.code}
                        </p>
                        <h3
                          className={`mt-2 font-bricolage text-base font-semibold line-through transition-colors duration-200 ${
                            isActive
                              ? "text-white/60 decoration-white/35"
                              : "text-[#111315]/60 decoration-[#111315]/35 group-hover/card:text-white/60 group-hover/card:decoration-white/35 group-focus-within/card:text-white/60"
                          }`}
                        >
                          {item.problemTitle}
                        </h3>
                        <p
                          className={`mt-1.5 text-sm leading-relaxed transition-colors duration-200 ${
                            isActive
                              ? "text-white/55"
                              : "text-[#111315]/60 group-hover/card:text-white/55 group-focus-within/card:text-white/55"
                          }`}
                        >
                          {item.problemDetail}
                        </p>
                      </div>

                      <div
                        className={`border-t pt-4 transition-colors duration-200 ${
                          isActive
                            ? "border-white/15"
                            : "border-[#DCD8CE] group-hover/card:border-white/15 group-focus-within/card:border-white/15"
                        }`}
                      >
                        <p
                          className={`inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors duration-200 ${
                            isActive
                              ? "text-[#FF6F3C]"
                              : "text-[#D94E1F] group-hover/card:text-[#FF6F3C] group-focus-within/card:text-[#FF6F3C]"
                          }`}
                        >
                          <span
                            className="relative flex h-2 w-2 shrink-0 items-center justify-center"
                            aria-hidden="true"
                          >
                            <span className="brand-pulse-ring absolute inset-0 rounded-full bg-[#D94E1F]" />
                            <span className="relative h-2 w-2 rounded-full bg-[#D94E1F]" />
                          </span>
                          <span>✓ Con Zentrelab</span>
                        </p>
                        <p
                          className={`mt-2 font-bricolage text-[19px] font-bold leading-snug transition-colors duration-200 sm:text-[21px] ${
                            isActive
                              ? "text-[#FF6F3C]"
                              : "text-[#D94E1F] group-hover/card:text-[#FF6F3C] group-focus-within/card:text-[#FF6F3C]"
                          }`}
                        >
                          <span className="relative inline-block">
                            <span>{item.solution}</span>
                            <span
                              aria-hidden="true"
                              style={{ "--gleam-delay": `${idx * 280}ms` } as CSSProperties}
                              className="zentrelab-gleam-fast pointer-events-none absolute inset-0 select-none text-[#FFA574]"
                            >
                              {item.solution}
                            </span>
                          </span>
                        </p>
                      </div>
                    </article>
                  </RevealOnScroll>
                );
              })}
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
                  Original: {formatClp(recommended.listPriceClp, recommended.listPlus)}
                </p>
                <p className="mt-1 text-3xl font-bold">
                  {recommended.pricePrefix ?? ""}
                  {formatClp(recommended.founderPriceClp)}
                </p>
                <p className="mt-1 text-xs text-[#F6B094]">
                  Cupo Fundador · {recommended.depositLabel} (IVA incluido)
                </p>
              </div>
              <FounderCountdown variant="compact" dark className="mt-4" />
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
                  className="inline-flex min-h-[48px] items-center gap-2 border border-white/30 px-5 font-mono text-xs uppercase tracking-wider text-white hover:bg-white/10"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>Consultar por WhatsApp ↗</span>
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
