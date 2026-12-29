"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { SPOKES, type SpokeConfig } from "@/config/angulos";
import type { PlanId } from "@/config/oferta";
import { MediaSlot } from "@/components/MediaSlot";
import { ScrollUnfold } from "@/components/transitions/ScrollUnfold";

interface ShowcaseSpokeV2Props {
  slug: SpokeConfig["slug"];
  onSelectPlan: (planId: PlanId, summary?: string) => void;
  embedded?: boolean;
  headingAs?: "h1" | "h2";
}

const SLUG_LAYOUT: Record<
  SpokeConfig["slug"],
  {
    sectionId: string;
    sectionBg: string;
    textCol: string;
    mediaCol: string;
    mediaWrapClass: string;
    videoBadge: string;
    detailHref: string;
    detailLabel: string;
    summaryTag: string;
  }
> = {
  "marcas-dtc": {
    sectionId: "tiendas",
    sectionBg: "bg-[#F4F2ED]",
    textCol: "lg:col-span-7",
    mediaCol: "lg:col-span-5",
    mediaWrapClass: "mx-auto w-full max-w-[360px]",
    videoBadge: "Flujo directo · Pago único",
    detailHref: "/marcas-dtc",
    detailLabel: "Ver detalle para tiendas →",
    summaryTag: "Sección Tiendas Online (v2)",
  },
  "servicios-industriales": {
    sectionId: "empresas",
    sectionBg: "bg-[#EAE6DC]/45",
    textCol: "lg:col-span-6",
    mediaCol: "lg:col-span-6",
    mediaWrapClass: "w-full",
    videoBadge: "B2B · WhatsApp filtrado",
    detailHref: "/servicios-industriales",
    detailLabel: "Ver detalle para empresas →",
    summaryTag: "Sección Empresas y Servicios (v2)",
  },
};

export function ShowcaseSpokeV2({
  slug,
  onSelectPlan,
  embedded = false,
  headingAs = "h2",
}: ShowcaseSpokeV2Props) {
  const spoke = SPOKES[slug];
  const layout = SLUG_LAYOUT[slug];
  const [activeCardIdx, setActiveCardIdx] = useState<number | null>(null);
  const HeadingTag = headingAs;

  const innerContent = (
    <>
        {/* Parte A: Split editorial modernizado v2 + bucle animado */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className={layout.textCol}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#111315]/15 bg-[#EAE6DC] px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.09em] text-[#D94E1F]">
              <span
                className="relative flex h-2 w-2 shrink-0 items-center justify-center"
                aria-hidden="true"
              >
                <span className="brand-pulse-ring absolute inset-0 rounded-full bg-[#D94E1F]" />
                <span className="relative h-2 w-2 rounded-full bg-[#D94E1F]" />
              </span>
              {spoke.eyebrow}
            </span>

            <HeadingTag className="mt-5 font-bricolage text-[clamp(2.1rem,4.6vw,3.8rem)] font-semibold leading-[1.01] tracking-[-0.03em] text-[#111315]">
              {spoke.headline}
            </HeadingTag>

            <p className="mt-5 max-w-xl text-justify text-base leading-relaxed text-[#111315]/75 sm:text-lg">
              {spoke.subheadline}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onSelectPlan(spoke.recommendedPlanId, layout.summaryTag)}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#D94E1F] px-7 py-3 text-[14px] font-semibold text-[#F4F2ED] transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-[#B83E16] motion-reduce:transform-none motion-reduce:transition-none"
              >
                {spoke.ctaPrimary} →
              </button>
              {spoke.demoExternal ? (
                <a
                  href={spoke.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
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

            <div className="mt-8 grid grid-cols-3 divide-x divide-[#DCD8CE] border border-[#DCD8CE] bg-[#EAE6DC]/65">
              {spoke.metricsStrip.map((item) => (
                <div key={item.label} className="px-3 py-3 sm:px-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#111315]/60">
                    {item.label}
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-[#111315]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className={layout.mediaCol}>
            <div className={layout.mediaWrapClass}>
              <ScrollUnfold>
                <div className="relative overflow-hidden rounded-2xl border border-[#111315] bg-[#111315] shadow-[0_24px_60px_rgba(17,19,21,0.18)]">
                  <span className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#111315]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#F4F2ED] backdrop-blur-sm">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#D94E1F]" />
                    {layout.videoBadge}
                  </span>
                  <MediaSlot id={spoke.mediaSlotId} className="border-0" />
                </div>
              </ScrollUnfold>
            </div>
          </div>
        </div>

        {/* Parte B: Diagnóstico dinámico v2 (Errores habituales vs. Zentrelab) */}
        <div className="mt-[clamp(56px,7vw,88px)] border-t border-[#DCD8CE] pt-[clamp(40px,5vw,60px)]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.09em] text-[#D94E1F]">
                Errores habituales vs. Zentrelab
              </span>
              <h3 className="mt-2 font-bricolage text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-[#111315]">
                Lo que frena tus ventas. Cómo lo resolvemos.
              </h3>
            </div>
            <Link
              href={layout.detailHref}
              className="inline-flex min-h-[40px] items-center rounded-full border border-[#111315]/30 px-4 font-mono text-[11px] uppercase tracking-wider text-[#111315] transition-colors hover:border-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
            >
              {layout.detailLabel}
            </Link>
          </div>

          <div className="group/pain mt-8 grid gap-5 md:grid-cols-3">
            {spoke.painPoints.map((item, idx) => {
              const isActive = activeCardIdx === idx;
              return (
                <article
                  key={item.code}
                  data-spoke-card={`${slug}-${item.code}`}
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
                  className={`group/card relative isolate flex h-full cursor-pointer flex-col justify-between gap-5 overflow-hidden border border-[#CFC9BC] bg-white/80 p-6 transition-[transform,opacity,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E1F] md:hover:-translate-y-1 md:hover:border-[#111315] md:focus-within:-translate-y-1 md:group-hover/pain:opacity-45 md:hover:!opacity-100 md:focus-within:!opacity-100 motion-reduce:transform-none motion-reduce:transition-none ${
                    isActive ? "-translate-y-1 border-[#111315] md:!opacity-100" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    data-card-invert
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
                    <h4
                      className={`mt-2 font-bricolage text-base font-semibold line-through transition-colors duration-200 ${
                        isActive
                          ? "text-white/60 decoration-white/35"
                          : "text-[#111315]/60 decoration-[#111315]/35 group-hover/card:text-white/60 group-hover/card:decoration-white/35 group-focus-within/card:text-white/60"
                      }`}
                    >
                      {item.problemTitle}
                    </h4>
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
              );
            })}
          </div>
        </div>
    </>
  );

  if (embedded) {
    return (
      <div id={layout.sectionId} className="scroll-mt-[72px] pt-8">
        {innerContent}
      </div>
    );
  }

  return (
    <section
      id={layout.sectionId}
      className={`scroll-mt-[72px] border-t border-[#DCD8CE] ${layout.sectionBg}`}
    >
      <div className="mx-auto max-w-[1380px] px-[clamp(20px,3.5vw,56px)] py-[clamp(64px,9vw,112px)]">
        {innerContent}
      </div>
    </section>
  );
}
