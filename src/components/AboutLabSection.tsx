"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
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

const CYCLE_MS = 6500;

export function AboutLabSection() {
  const [activeNodeId, setActiveNodeId] = useState<LabNode["id"]>(LAB_IDENTITY.nodes[0].id);
  const [activePhase, setActivePhase] = useState<0 | 1>(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const elapsedRef = useRef(0);
  const reducedMotionRef = useRef(false);

  const activeNode =
    LAB_IDENTITY.nodes.find((node) => node.id === activeNodeId) ?? LAB_IDENTITY.nodes[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches && progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(0)";
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isPaused = isHoverPaused || isFocusPaused || drawerOpen || !isInView;

  useEffect(() => {
    if (isPaused || reducedMotionRef.current) return;

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      if (document.hidden || reducedMotionRef.current) {
        lastTs = now;
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const delta = Math.min(250, Math.max(0, now - lastTs));
      lastTs = now;
      elapsedRef.current += delta;

      const ratio = Math.min(1, elapsedRef.current / CYCLE_MS);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (elapsedRef.current >= CYCLE_MS) {
        elapsedRef.current = 0;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = "scaleX(0)";
        }
        setActivePhase((prev) => (prev === 0 ? 1 : 0));
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isPaused, activePhase]);

  const handleSelectPhase = useCallback((phase: 0 | 1) => {
    elapsedRef.current = 0;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "scaleX(0)";
    }
    setActivePhase(phase);
  }, []);

  const handleBlurCapture = useCallback((e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsFocusPaused(false);
    }
  }, []);

  return (
    <section
      id="nosotros"
      ref={sectionRef}
      className="scroll-mt-[68px] border-b border-[#DCD8CE] bg-[#EAE6DC]/45 py-12 sm:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Encabezado tipográfico */}
        <div className="border-b border-[#111315] pb-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-3xl">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F] sm:text-xs">
                01 / Nosotros
              </span>
              <h2 className="mt-1 font-bricolage text-3xl font-bold leading-[1.03] tracking-tight sm:text-5xl">
                <span>Zen</span>
                <span className="mx-1.5 font-mono text-2xl font-normal text-[#D94E1F] sm:mx-2 sm:text-4xl">
                  +
                </span>
                <span>Central</span>
                <span className="mx-1.5 font-mono text-2xl font-normal text-[#D94E1F] sm:mx-2 sm:text-4xl">
                  +
                </span>
                <span>Lab</span>
              </h2>
              <p className="mt-1.5 font-bricolage text-base font-medium text-[#111315]/70 sm:text-lg">
                Sin enredos para ti. Todo listo para vender.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-[44px] w-fit shrink-0 items-center justify-center whitespace-nowrap border border-[#111315] bg-[#F4F2ED] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
            >
              Ver manifiesto →
            </button>
          </div>
        </div>

        {/* Bloque de tabs + paneles superpuestos sin altura fija (CLS = 0, pausa en hover/focus) */}
        <div
          className="mt-6"
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onFocusCapture={() => setIsFocusPaused(true)}
          onBlurCapture={handleBlurCapture}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Vistas de Nosotros"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activePhase === 0}
                onClick={() => handleSelectPhase(0)}
                className={`min-h-[40px] border px-3.5 py-2 transition-colors ${
                  activePhase === 0
                    ? "border-[#D94E1F] bg-[#D94E1F] font-semibold text-white"
                    : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315]/70 hover:border-[#111315] hover:text-[#111315]"
                }`}
              >
                01 Comparativa
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activePhase === 1}
                onClick={() => handleSelectPhase(1)}
                className={`min-h-[40px] border px-3.5 py-2 transition-colors ${
                  activePhase === 1
                    ? "border-[#D94E1F] bg-[#D94E1F] font-semibold text-white"
                    : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315]/70 hover:border-[#111315] hover:text-[#111315]"
                }`}
              >
                02 Sistema
              </button>
            </div>

            <div
              aria-hidden="true"
              className="h-1 w-36 overflow-hidden bg-[#DCD8CE] sm:w-48 motion-reduce:hidden"
            >
              <span
                ref={progressBarRef}
                style={{ transform: "scaleX(0)" }}
                className="block h-full w-full origin-left bg-[#D94E1F] will-change-transform"
              />
            </div>
          </div>

          <div className="relative mt-5 grid">
            {/* Panel 1: 01 Comparativa (cero clipping, centrado vertical simétrico) */}
            <div
              role="tabpanel"
              aria-hidden={activePhase !== 0}
              data-nosotros-stage="1"
              className={`col-start-1 row-start-1 flex flex-col justify-center transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                activePhase === 0
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-2 opacity-0"
              }`}
            >
              <div className="flex flex-col justify-center border border-[#111315] bg-[#F4F2ED]">
                <div className="grid grid-cols-1 gap-1 border-b border-[#DCD8CE] px-5 py-3 font-mono text-[11px] uppercase tracking-wider sm:grid-cols-2 sm:gap-6 sm:px-7">
                  <span className="text-[#111315]/50">Lo habitual</span>
                  <span className="inline-flex items-center gap-2 font-bold text-[#D94E1F]">
                    <span
                      className="relative flex h-2 w-2 shrink-0 items-center justify-center"
                      aria-hidden="true"
                    >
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
                      className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-2 sm:items-center sm:gap-6 sm:px-7 sm:py-5"
                    >
                      <p className="text-sm text-[#111315]/55 line-through decoration-[#111315]/30 sm:text-base">
                        {row.before}
                      </p>
                      <p className="font-bricolage text-lg font-bold leading-snug text-[#D94E1F] sm:text-[21px]">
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
            </div>

            {/* Panel 2: 02 Sistema (3 pilares simétricos + 4 módulos interactivos) */}
            <div
              role="tabpanel"
              aria-hidden={activePhase !== 1}
              data-nosotros-stage="2"
              className={`col-start-1 row-start-1 flex flex-col justify-center space-y-4 transition-all duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                activePhase === 1
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-2 opacity-0"
              }`}
            >
              <div className="grid gap-3 md:grid-cols-3">
                <div className="border border-[#CFC9BC] bg-[#F4F2ED] p-4 sm:p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                    {LAB_IDENTITY.duality.zen.label}
                  </p>
                  <h3 className="mt-1 font-bricolage text-xl font-bold leading-tight">
                    {LAB_IDENTITY.duality.zen.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#111315]/75 sm:text-sm">
                    {LAB_IDENTITY.duality.zen.summary}
                  </p>
                </div>

                <div className="border border-[#111315] bg-[#111315] p-4 text-[#F4F2ED] sm:p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#F6B094]">
                    {LAB_IDENTITY.duality.central.label}
                  </p>
                  <h3 className="mt-1 font-bricolage text-xl font-bold leading-tight">
                    {LAB_IDENTITY.duality.central.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">
                    {LAB_IDENTITY.duality.central.summary}
                  </p>
                </div>

                <div className="border border-[#D94E1F] bg-[#FAF9F6] p-4 sm:p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                    {LAB_IDENTITY.duality.lab.label}
                  </p>
                  <h3 className="mt-1 font-bricolage text-xl font-bold leading-tight">
                    {LAB_IDENTITY.duality.lab.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#111315]/75 sm:text-sm">
                    {LAB_IDENTITY.duality.lab.summary}
                  </p>
                </div>
              </div>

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
                        className={`flex min-h-[46px] flex-col items-start justify-center border-b border-r border-white/10 px-4 py-2.5 text-left transition-colors last:border-r-0 sm:border-b-0 ${
                          active
                            ? "bg-[#D94E1F] text-white"
                            : "bg-[#111315] text-white/75 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span className="font-mono text-[10px] opacity-75">{node.code}</span>
                        <span className="font-bricolage text-base font-bold">{node.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div
                  key={activeNode.id}
                  role="tabpanel"
                  className="step-transition grid gap-3 p-4 sm:gap-4 sm:p-5 md:grid-cols-12 md:items-center"
                >
                  <div className="hidden md:col-span-3 md:block">
                    <h3 className="font-bricolage text-2xl font-bold leading-tight lg:text-3xl">
                      {activeNode.label}
                    </h3>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 md:col-span-9">
                    <div className="border border-white/15 bg-white/5 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                        Zen
                      </p>
                      <p className="mt-1 font-bricolage text-sm font-medium leading-snug text-white sm:text-base">
                        {activeNode.zenBenefit}
                      </p>
                    </div>
                    <div className="border border-[#D94E1F]/55 bg-[#D94E1F]/10 p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#F6B094]">
                        Central
                      </p>
                      <p className="mt-1 font-bricolage text-sm font-medium leading-snug text-white sm:text-base">
                        {activeNode.centralOutcome}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visual editorial del estudio */}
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
