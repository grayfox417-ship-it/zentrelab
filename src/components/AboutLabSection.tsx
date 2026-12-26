"use client";

import { useState } from "react";
import { LAB_IDENTITY, SITE_CONFIG, type LabNode } from "@/config/oferta";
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
      className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#EAE6DC]/45 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Encabezado + Dualidad Zen / Central */}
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
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center border border-[#111315] bg-[#F4F2ED] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
            >
              Manifiesto técnico →
            </button>
          </div>
        </RevealOnScroll>

        {/* Manifiesto oficial + Bloques duales */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <RevealOnScroll className="lg:col-span-7">
            <blockquote className="border-l-4 border-[#D94E1F] bg-[#F4F2ED] p-6 sm:p-8">
              <p className="font-bricolage text-lg font-medium leading-relaxed text-[#111315] sm:text-[21px]">
                “{LAB_IDENTITY.manifesto}”
              </p>
              <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCD8CE] pt-3 font-mono text-[11px] uppercase tracking-wider text-[#111315]/60">
                <span>{SITE_CONFIG.brand} · Antofagasta, Chile</span>
                <span>{SITE_CONFIG.jsBudgetLabel} · {SITE_CONFIG.hostingLabel}</span>
              </footer>
            </blockquote>
          </RevealOnScroll>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <RevealOnScroll delayMs={80}>
              <div className="border border-[#CFC9BC] bg-[#F4F2ED] p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                  {LAB_IDENTITY.duality.zen.label} · {LAB_IDENTITY.duality.zen.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#111315]/80">
                  {LAB_IDENTITY.duality.zen.summary}
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={140}>
              <div className="border border-[#111315] bg-[#111315] p-5 text-[#F4F2ED]">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F6B094]">
                  {LAB_IDENTITY.duality.central.label} · {LAB_IDENTITY.duality.central.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {LAB_IDENTITY.duality.central.summary}
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* Central interactiva de 4 nodos (reutiliza primitivas GPU de ZVault) */}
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
              aria-label="Nodos de la central operativa Zentrelab"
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

        {/* Slots duales: Estático (4:3) + Reel dinámico (16:9) */}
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

      <NativeDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Manifiesto técnico · Zentrelab"
        subtitle="Principios de ingeniería web y conversión directa"
        panelClassName="bg-[#F4F2ED] text-[#111315] border-l border-[#111315]"
        headerClassName="border-b border-[#DCD8CE] bg-[#EAE6DC]"
        closeButtonClassName="border-[#111315] text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
      >
        <div className="space-y-5">
          <p className="text-sm leading-relaxed text-[#111315]/80">
            {LAB_IDENTITY.manifesto}
          </p>

          <div className="space-y-3">
            {LAB_IDENTITY.engineeringPrinciples.map((principle) => (
              <div key={principle.code} className="border border-[#CFC9BC] bg-white/80 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                  {principle.code}
                </p>
                <h3 className="mt-1 font-bricolage text-lg font-bold">{principle.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#111315]/75">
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
