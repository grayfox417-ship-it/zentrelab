"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import {
  LAB_COMPARISON_ROWS,
  LAB_IDENTITY,
  SITE_CONFIG,
  type LabNode,
} from "@/config/oferta";
import { MediaSlot } from "@/components/MediaSlot";
import { RevealOnScroll } from "@/components/transitions/RevealOnScroll";
import { NativeDrawer } from "@/components/transitions/NativeDrawer";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";

export function AboutLabSection() {
  const [activeNodeId, setActiveNodeId] = useState<LabNode["id"]>(LAB_IDENTITY.nodes[0].id);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeNode =
    LAB_IDENTITY.nodes.find((node) => node.id === activeNodeId) ?? LAB_IDENTITY.nodes[0];

  return (
    <section
      id="nosotros"
      className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#EAE6DC]/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Encabezado tipográfico */}
        <RevealOnScroll>
          <div className="flex flex-col gap-5 border-b border-[#111315] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                01 / Nosotros
              </span>
              <h2 className="mt-3 font-bricolage text-4xl font-bold leading-[1.03] tracking-tight sm:text-6xl">
                <span>Zen</span>
                <span className="mx-2 font-mono text-3xl font-normal text-[#D94E1F] sm:text-5xl">
                  +
                </span>
                <span>Central</span>
                <span className="mx-2 font-mono text-3xl font-normal text-[#D94E1F] sm:text-5xl">
                  +
                </span>
                <span>Lab</span>
              </h2>
              <p className="mt-2 font-bricolage text-xl font-medium text-[#111315]/70 sm:text-2xl">
                Sin enredos para ti. Todo listo para vender.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center border border-[#111315] bg-[#F4F2ED] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
            >
              Ver manifiesto →
            </button>
          </div>
        </RevealOnScroll>

        {/* Comparativa destacada + 3 pilares (Zen + Central + Lab) */}
        <div className="mt-10 space-y-6">
          <RevealOnScroll>
            <div className="border border-[#111315] bg-[#F4F2ED]">
              <div className="grid grid-cols-2 border-b border-[#DCD8CE] px-5 py-3 font-mono text-[11px] uppercase tracking-wider sm:px-7">
                <span className="text-[#111315]/50">Lo habitual</span>
                <span className="inline-flex items-center gap-2 font-bold text-[#D94E1F]">
                  <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
                    <span className="brand-pulse-ring absolute inset-0 rounded-full bg-[#D94E1F]" />
                    <span className="relative h-2 w-2 rounded-full bg-[#D94E1F]" />
                  </span>
                  <span className="relative inline-block">
                    <span>Con Zentrelab</span>
                    <span
                      aria-hidden="true"
                      className="zentrelab-gleam-fast pointer-events-none absolute inset-0 select-none text-[#FF9D6E]"
                    >
                      Con Zentrelab
                    </span>
                  </span>
                </span>
              </div>
              <div className="divide-y divide-[#DCD8CE]">
                {LAB_COMPARISON_ROWS.map((row, idx) => (
                  <div
                    key={row.before}
                    className="grid grid-cols-1 gap-1 px-5 py-5 sm:grid-cols-2 sm:items-center sm:gap-6 sm:px-7"
                  >
                    <p className="text-sm text-[#111315]/55 line-through decoration-[#111315]/30 sm:text-base">
                      {row.before}
                    </p>
                    <p className="font-bricolage text-lg font-bold leading-snug text-[#D94E1F] sm:text-xl">
                      <span className="relative inline-block">
                        <span>{row.after}</span>
                        <span
                          aria-hidden="true"
                          style={{ "--gleam-delay": `${idx * 320}ms` } as CSSProperties}
                          className="zentrelab-gleam-fast pointer-events-none absolute inset-0 select-none text-[#FFA574]"
                        >
                          {row.after}
                        </span>
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid gap-4 md:grid-cols-3">
            <RevealOnScroll delayMs={60} className="flex">
              <div className="w-full border border-[#CFC9BC] bg-[#F4F2ED] p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                  {LAB_IDENTITY.duality.zen.label}
                </p>
                <h3 className="mt-1 font-bricolage text-2xl font-bold leading-tight">
                  {LAB_IDENTITY.duality.zen.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#111315]/75">
                  {LAB_IDENTITY.duality.zen.summary}
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={110} className="flex">
              <div className="w-full border border-[#111315] bg-[#111315] p-6 text-[#F4F2ED]">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F6B094]">
                  {LAB_IDENTITY.duality.central.label}
                </p>
                <h3 className="mt-1 font-bricolage text-2xl font-bold leading-tight">
                  {LAB_IDENTITY.duality.central.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                  {LAB_IDENTITY.duality.central.summary}
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={160} className="flex">
              <div className="w-full border border-[#D94E1F] bg-[#FAF9F6] p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                  {LAB_IDENTITY.duality.lab.label}
                </p>
                <h3 className="mt-1 font-bricolage text-2xl font-bold leading-tight">
                  {LAB_IDENTITY.duality.lab.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#111315]/75">
                  {LAB_IDENTITY.duality.lab.summary}
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* 4 piezas interactivas (tipografía limpia) */}
        <RevealOnScroll className="mt-10" delayMs={80}>
          <div className="border border-[#111315] bg-[#111315] text-[#F4F2ED]">
            <div
              role="tablist"
              aria-label="Partes conectadas de una web Zentrelab"
              className="grid grid-cols-2 border-b border-white/15 sm:grid-cols-4"
            >
              {LAB_IDENTITY.nodes.map((node) => {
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
                    <span className="font-mono text-[10px] opacity-75">{node.code}</span>
                    <span className="font-bricolage text-lg font-bold">{node.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeNode.id}
              role="tabpanel"
              className="step-transition grid gap-6 p-6 sm:p-8 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-4">
                <h3 className="font-bricolage text-3xl font-bold leading-tight sm:text-4xl">
                  {activeNode.label}
                </h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 md:col-span-8">
                <div className="border border-white/15 bg-white/5 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                    Zen
                  </p>
                  <p className="mt-1.5 font-bricolage text-lg font-medium leading-snug text-white">
                    {activeNode.zenBenefit}
                  </p>
                </div>
                <div className="border border-[#D94E1F]/55 bg-[#D94E1F]/10 p-5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#F6B094]">
                    Central
                  </p>
                  <p className="mt-1.5 font-bricolage text-lg font-medium leading-snug text-white">
                    {activeNode.centralOutcome}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Visual editorial del estudio (sin dimensiones visibles) */}
        <RevealOnScroll variant="clip" delayMs={60} className="mt-8">
          <figure className="grid border border-[#CFC9BC] bg-[#F4F2ED] lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <MediaSlot
                id="about-lab-static"
                className="border-0 border-b border-[#DCD8CE] lg:border-b-0 lg:border-r"
              />
            </div>
            <figcaption className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                  Estudio Zentrelab
                </p>
                <h3 className="mt-2 font-bricolage text-2xl font-bold leading-tight sm:text-3xl">
                  Diseño limpio. Operación simple.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111315]/75 sm:text-base">
                  Cada sitio sale conectado: diseño, cobros y avisos funcionando desde el día uno.
                </p>
              </div>
              <a
                href="#planes"
                className="inline-flex min-h-[44px] w-fit items-center border border-[#111315] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
              >
                Ver planes →
              </a>
            </figcaption>
          </figure>
        </RevealOnScroll>
      </div>

      {/* Manifiesto completo solo al hacer clic */}
      <NativeDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Manifiesto · Zentrelab"
        subtitle="Cómo trabajamos"
        panelClassName="bg-[#F4F2ED] text-[#111315] border-l border-[#111315]"
        headerClassName="border-b border-[#DCD8CE] bg-[#EAE6DC]"
        closeButtonClassName="border-[#111315] text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
      >
        <div className="space-y-5">
          <figure className="overflow-hidden border border-[#CFC9BC] bg-white">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE6DC]">
              <Image
                src="/media/about-manifesto-portrait.webp"
                alt="Estudio Zentrelab junto a panel de resultados y conversión"
                fill
                sizes="(min-width: 640px) 440px, 92vw"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[#111315]/60">
              Estudio Zentrelab · Chile
            </figcaption>
          </figure>

          <p className="border-l-4 border-[#D94E1F] pl-4 font-bricolage text-lg font-medium leading-relaxed text-[#111315]">
            “{LAB_IDENTITY.manifesto}”
          </p>

          <div className="space-y-3">
            {LAB_IDENTITY.engineeringPrinciples.map((principle) => (
              <div key={principle.code} className="border border-[#CFC9BC] bg-white/80 p-4">
                <p className="font-mono text-[11px] text-[#D94E1F]">{principle.code}</p>
                <h3 className="mt-1 font-bricolage text-lg font-bold">{principle.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#111315]/75">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD8CE] pt-4">
            <CopyToClipboard
              value={SITE_CONFIG.publicContactEmail}
              label="Copiar correo"
              className="border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider hover:bg-[#111315] hover:text-[#F4F2ED]"
            />
            <a
              href="#planes"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex min-h-[44px] items-center bg-[#D94E1F] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#B83E16]"
            >
              Ver planes →
            </a>
          </div>
        </div>
      </NativeDrawer>
    </section>
  );
}
