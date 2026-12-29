"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import {
  LAB_COMPARISON_ROWS,
  LAB_IDENTITY,
  SITE_CONFIG,
  type LabNode,
  type LabPillarId,
} from "@/config/oferta";
import { MediaSlot } from "@/components/MediaSlot";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { RevealOnScroll } from "@/components/transitions/RevealOnScroll";
import { NativeDrawer } from "@/components/transitions/NativeDrawer";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";

const HEADER_OFFSET_PX = 73;

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

function PillarIcon({ id }: { id: LabPillarId }) {
  return (
    <span
      className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#111315] bg-[#111315]"
      aria-hidden="true"
    >
      {id === "eficiencia" && (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="miter"
          aria-hidden="true"
        >
          <path d="M4 5v14h16" stroke="#F4F2ED" />
          <path d="M7 9l4 4 3-2 4 3" stroke="#D94E1F" />
          <path d="M18 14h2v2" stroke="#D94E1F" />
          <rect x="6" y="15" width="2.5" height="2.5" fill="#F4F2ED" stroke="none" />
          <rect x="11" y="16" width="8" height="1.5" fill="#D94E1F" stroke="none" />
        </svg>
      )}
      {id === "velocidad" && (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="miter"
          aria-hidden="true"
        >
          <rect x="5" y="3" width="14" height="18" stroke="#F4F2ED" />
          <path d="M10 18h4" stroke="#F4F2ED" />
          <path d="M13 6l-4 6h3.5L11 16l4-6h-3.5L13 6z" fill="#D94E1F" stroke="#D94E1F" strokeWidth="0.75" />
        </svg>
      )}
      {id === "automatizacion" && (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="miter"
          aria-hidden="true"
        >
          <path d="M6 12h4M14 12h4M12 6v4M12 14v4" stroke="#F4F2ED" />
          <rect x="3" y="10" width="4" height="4" stroke="#F4F2ED" />
          <rect x="17" y="10" width="4" height="4" stroke="#F4F2ED" />
          <rect x="10" y="3" width="4" height="4" stroke="#F4F2ED" />
          <rect x="10" y="17" width="4" height="4" stroke="#F4F2ED" />
          <rect x="9.5" y="9.5" width="5" height="5" fill="#D94E1F" stroke="#D94E1F" strokeWidth="0.5" />
        </svg>
      )}
      {id === "autonomia" && (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="miter"
          aria-hidden="true"
        >
          <path d="M12 3L5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3z" stroke="#F4F2ED" />
          <circle cx="12" cy="10.5" r="2" stroke="#D94E1F" />
          <path d="M12 12.5V16M12 14.5h2" stroke="#D94E1F" />
        </svg>
      )}
    </span>
  );
}

export function AboutLabSection({
  eyebrow = "01 / Nosotros",
  variant = "default",
}: {
  eyebrow?: string;
  variant?: "default" | "timeline";
}) {
  const isTimeline = variant === "timeline";
  const [activeNodeId, setActiveNodeId] = useState<LabNode["id"]>(LAB_IDENTITY.nodes[0].id);
  const [activePhase, setActivePhase] = useState<0 | 1>(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const runwayRef = useRef<HTMLDivElement>(null);
  const stage1Ref = useRef<HTMLDivElement>(null);
  const stage2Ref = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const timelineRailRef = useRef<HTMLSpanElement>(null);
  const lumaBoardRef = useRef<HTMLDivElement>(null);
  const lumaVideoRef = useRef<HTMLVideoElement>(null);
  const lumaTitleRef = useRef<HTMLHeadingElement>(null);
  const lumaZenRef = useRef<HTMLParagraphElement>(null);
  const lumaCentralRef = useRef<HTMLParagraphElement>(null);
  const activePhaseRef = useRef<0 | 1>(0);
  const activeNodeIdxRef = useRef<number>(0);

  const activeNode =
    LAB_IDENTITY.nodes.find((node) => node.id === activeNodeId) ?? LAB_IDENTITY.nodes[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const clearInlineStyles = () => {
      for (const el of [stage1Ref.current, stage2Ref.current]) {
        if (!el) continue;
        el.style.opacity = "";
        el.style.transform = "";
        el.style.pointerEvents = "";
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "";
      }
      if (timelineRailRef.current) {
        timelineRailRef.current.style.transform = "";
      }
    };

    const apply = () => {
      rafId = 0;
      if (mq.matches) {
        clearInlineStyles();
        return;
      }
      const runway = runwayRef.current;
      const stage1 = stage1Ref.current;
      const stage2 = stage2Ref.current;
      if (!runway || !stage1 || !stage2) return;

      const travel = Math.max(
        1,
        runway.offsetHeight - Math.max(320, window.innerHeight - HEADER_OFFSET_PX)
      );
      const raw = clamp((HEADER_OFFSET_PX - runway.getBoundingClientRect().top) / travel, 0, 1);
      const t = isTimeline
        ? smoothstep(clamp((raw - 0.16) / 0.12, 0, 1))
        : smoothstep(clamp((raw - 0.22) / 0.46, 0, 1));

      const s1Opacity = clamp(1 - t * 1.45, 0, 1);
      const s2Opacity = clamp((t - 0.22) / 0.78, 0, 1);

      stage1.style.opacity = s1Opacity.toFixed(4);
      stage1.style.transform = `translate3d(0, ${(-22 * t).toFixed(2)}px, 0)`;
      stage1.style.pointerEvents = t < 0.5 ? "auto" : "none";

      stage2.style.opacity = s2Opacity.toFixed(4);
      stage2.style.transform = `translate3d(0, ${(22 * (1 - t)).toFixed(2)}px, 0)`;
      stage2.style.pointerEvents = t >= 0.5 ? "auto" : "none";

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${raw.toFixed(4)})`;
      }

      if (isTimeline) {
        const timelineP = clamp((raw - 0.28) / 0.72, 0, 1);
        if (timelineRailRef.current) {
          timelineRailRef.current.style.transform = `scaleX(${timelineP.toFixed(4)})`;
        }
        const nextIdx =
          timelineP < 0.25 ? 0 : timelineP < 0.5 ? 1 : timelineP < 0.75 ? 2 : 3;
        if (nextIdx !== activeNodeIdxRef.current) {
          activeNodeIdxRef.current = nextIdx;
          setActiveNodeId(LAB_IDENTITY.nodes[nextIdx].id);
        }
      }

      const nextPhase: 0 | 1 = t >= 0.5 ? 1 : 0;
      if (nextPhase !== activePhaseRef.current) {
        activePhaseRef.current = nextPhase;
        setActivePhase(nextPhase);
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(apply);
      }
    };

    apply();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    mq.addEventListener("change", apply);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mq.removeEventListener("change", apply);
    };
  }, [isTimeline]);

  useEffect(() => {
    if (!isTimeline) return;
    const video = lumaVideoRef.current;
    const board = lumaBoardRef.current;
    if (!video || !board) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPlayback = () => {
      if (mq.matches || document.hidden || activePhase !== 1) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    mq.addEventListener("change", syncPlayback);

    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 9;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let smooth = 0.24;

    const id = ctx
      ? window.setInterval(() => {
          if (mq.matches || document.hidden || activePhaseRef.current !== 1 || video.readyState < 2) {
            return;
          }
          try {
            ctx.drawImage(video, 0, 0, 16, 9);
            const data = ctx.getImageData(0, 0, 16, 9).data;
            let sum = 0;
            let count = 0;
            for (let y = 3; y < 9; y++) {
              for (let x = 0; x < 16; x++) {
                const i = (y * 16 + x) * 4;
                sum += (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
                count += 1;
              }
            }
            const luma = count > 0 ? sum / count : 0.24;
            smooth = smooth * 0.65 + luma * 0.35;

            const hot = clamp((smooth - 0.14) / 0.48, 0, 1);
            const titleWght = String(Math.round(620 + hot * 140));
            const copyWght = String(Math.round(460 + hot * 120));

            board.style.setProperty("--luma-fg", smooth > 0.22 ? "#FFFFFF" : "#F4F2ED");
            board.style.setProperty("--luma-accent", hot > 0.35 ? "#FFA37A" : "#FF8A5C");
            board.style.setProperty("--luma-halo", (0.5 + hot * 0.36).toFixed(2));
            board.style.setProperty("--luma-shadow", (0.48 + hot * 0.4).toFixed(2));
            if (lumaTitleRef.current) lumaTitleRef.current.style.fontWeight = titleWght;
            if (lumaZenRef.current) lumaZenRef.current.style.fontWeight = copyWght;
            if (lumaCentralRef.current) lumaCentralRef.current.style.fontWeight = copyWght;
          } catch {}
        }, 150)
      : 0;

    return () => {
      if (id) window.clearInterval(id);
      document.removeEventListener("visibilitychange", syncPlayback);
      mq.removeEventListener("change", syncPlayback);
    };
  }, [isTimeline, activePhase]);

  const jumpToPhase = useCallback(
    (phase: 0 | 1) => {
      const runway = runwayRef.current;
      if (!runway) return;
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mq.matches) {
        activePhaseRef.current = phase;
        setActivePhase(phase);
        return;
      }
      const travel = Math.max(
        1,
        runway.offsetHeight - Math.max(320, window.innerHeight - HEADER_OFFSET_PX)
      );
      const runwayTop = runway.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET_PX;
      const targetRaw = phase === 0 ? 0.04 : isTimeline ? 0.36 : 0.84;
      window.scrollTo({
        top: Math.max(0, runwayTop + targetRaw * travel),
        behavior: "smooth",
      });
    },
    [isTimeline]
  );

  const jumpToNode = useCallback(
    (idx: number) => {
      const node = LAB_IDENTITY.nodes[idx];
      if (!node) return;
      if (!isTimeline || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        activeNodeIdxRef.current = idx;
        setActiveNodeId(node.id);
        return;
      }
      const runway = runwayRef.current;
      if (!runway) return;
      const targets = [0.36, 0.54, 0.72, 0.9] as const;
      const targetRaw = targets[idx] ?? 0.36;
      const travel = Math.max(
        1,
        runway.offsetHeight - Math.max(320, window.innerHeight - HEADER_OFFSET_PX)
      );
      const runwayTop = runway.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET_PX;
      window.scrollTo({
        top: Math.max(0, runwayTop + targetRaw * travel),
        behavior: "smooth",
      });
    },
    [isTimeline]
  );

  return (
    <section
      id="nosotros"
      className="scroll-mt-[73px] border-b border-[#DCD8CE] bg-[#EAE6DC]/45"
    >
      {/* Runway sticky controlado por scroll (GPU opacity + translate3d + scaleX) */}
      <div
        ref={runwayRef}
        className={`relative motion-reduce:min-h-0 ${
          isTimeline ? "min-h-[320vh] sm:min-h-[340vh]" : "min-h-[205vh] sm:min-h-[215vh]"
        }`}
      >
        <div className="sticky top-[73px] flex min-h-[calc(100svh-73px)] flex-col justify-center py-2 sm:py-3 motion-reduce:static motion-reduce:min-h-0 motion-reduce:py-12">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            {/* Encabezado compacto dentro del bloque sticky */}
            <div className="border-b border-[#111315] pb-2 sm:pb-2.5">
              <div className="flex flex-row items-center justify-between gap-2 sm:items-end sm:gap-3">
                <div className="min-w-0 max-w-3xl">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#D94E1F] sm:text-[11px]">
                    {eyebrow}
                  </span>
                  <h2 className="mt-0.5 font-bricolage text-[26px] font-bold leading-[1.02] tracking-tight sm:text-3xl lg:text-[38px]">
                    <span>Zen</span>
                    <span className="mx-1 font-mono text-xl font-normal text-[#D94E1F] sm:mx-1.5 sm:text-2xl lg:text-3xl">
                      +
                    </span>
                    <span>Central</span>
                    <span className="mx-1 font-mono text-xl font-normal text-[#D94E1F] sm:mx-1.5 sm:text-2xl lg:text-3xl">
                      +
                    </span>
                    <span>Lab</span>
                  </h2>
                  <p className="mt-0.5 hidden font-bricolage text-sm font-medium text-[#111315]/70 sm:block sm:text-[15px]">
                    Sin enredos para ti. Todo listo para vender.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-[40px] w-fit shrink-0 items-center justify-center whitespace-nowrap border border-[#111315] bg-[#F4F2ED] px-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED] sm:min-h-[42px] sm:px-4 sm:text-xs"
                >
                  <span className="hidden sm:inline">Ver&nbsp;</span>manifiesto →
                </button>
              </div>

              {/* Indicador compacto de fase + barra de progreso GPU */}
              <div className="mt-1.5 flex items-center justify-between gap-2 sm:mt-2 motion-reduce:hidden">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider sm:text-[11px]">
                  <button
                    type="button"
                    onClick={() => jumpToPhase(0)}
                    aria-current={activePhase === 0 ? "step" : undefined}
                    className={`min-h-[30px] border px-2.5 py-0.5 transition-colors ${
                      activePhase === 0
                        ? "border-[#D94E1F] bg-[#D94E1F] font-semibold text-white"
                        : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315]/65 hover:border-[#111315]"
                    }`}
                  >
                    01 Comparativa
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToPhase(1)}
                    aria-current={activePhase === 1 ? "step" : undefined}
                    className={`min-h-[30px] border px-2.5 py-0.5 transition-colors ${
                      activePhase === 1
                        ? "border-[#D94E1F] bg-[#D94E1F] font-semibold text-white"
                        : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315]/65 hover:border-[#111315]"
                    }`}
                  >
                    02 Sistema
                  </button>
                </div>

                <div
                  aria-hidden="true"
                  className="h-1 w-28 shrink-0 overflow-hidden bg-[#DCD8CE] sm:w-44"
                >
                  <span
                    ref={progressBarRef}
                    style={{ transform: "scaleX(0)" }}
                    className="block h-full w-full origin-left bg-[#D94E1F] will-change-transform"
                  />
                </div>
              </div>
            </div>

            {/* Escenario superpuesto: Fase 1 (Comparativa) -> Fase 2 (Zen + Central + Lab y módulos) */}
            <div className="relative mt-2.5 grid items-center sm:mt-3.5 motion-reduce:block motion-reduce:space-y-6">
              {/* Fase 1: Lo habitual vs. Con Zentrelab */}
              <div
                ref={stage1Ref}
                aria-hidden={activePhase === 1}
                data-nosotros-stage="1"
                style={{ opacity: 1, transform: "translate3d(0, 0px, 0)" }}
                className="col-start-1 row-start-1 will-change-[opacity,transform] motion-reduce:!opacity-100 motion-reduce:!transform-none"
              >
                <div className="border border-[#111315] bg-[#F4F2ED]">
                  <div className="grid grid-cols-1 gap-0.5 border-b border-[#DCD8CE] px-4 py-2 font-mono text-[10px] uppercase tracking-wider sm:grid-cols-2 sm:gap-6 sm:px-6 sm:py-2.5 sm:text-[11px]">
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
                        className="grid grid-cols-1 gap-0.5 px-4 py-2.5 sm:grid-cols-2 sm:items-center sm:gap-6 sm:px-6 sm:py-3.5"
                      >
                        <p className="text-sm text-[#111315]/55 line-through decoration-[#111315]/30 sm:text-[15px]">
                          {row.before}
                        </p>
                        <p className="font-bricolage text-[17px] font-bold leading-snug text-[#D94E1F] sm:text-[19px]">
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
                <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-wider text-[#111315]/55 motion-reduce:hidden">
                  Desliza para ver el sistema ↓
                </p>
              </div>

              {/* Fase 2: Zen + Central + Lab y sus 4 módulos */}
              <div
                ref={stage2Ref}
                aria-hidden={activePhase === 0}
                data-nosotros-stage="2"
                style={{ opacity: 0, transform: "translate3d(0, 22px, 0)", pointerEvents: "none" }}
                className="col-start-1 row-start-1 space-y-2 will-change-[opacity,transform] sm:space-y-2.5 motion-reduce:!opacity-100 motion-reduce:!transform-none motion-reduce:!pointer-events-auto"
              >
                <div className="grid gap-1.5 md:grid-cols-3 md:gap-2.5">
                  <div className="border border-[#CFC9BC] bg-[#F4F2ED] p-2.5 sm:p-3.5">
                    <div className="flex items-baseline justify-between gap-2 md:block">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#D94E1F] sm:text-[11px]">
                        {LAB_IDENTITY.duality.zen.label}
                      </p>
                      <h3 className="font-bricolage text-base font-bold leading-tight sm:mt-0.5 sm:text-lg">
                        {LAB_IDENTITY.duality.zen.title}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-xs leading-snug text-[#111315]/75 sm:text-[13px]">
                      {LAB_IDENTITY.duality.zen.summary}
                    </p>
                  </div>

                  <div className="border border-[#111315] bg-[#111315] p-2.5 text-[#F4F2ED] sm:p-3.5">
                    <div className="flex items-baseline justify-between gap-2 md:block">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#F6B094] sm:text-[11px]">
                        {LAB_IDENTITY.duality.central.label}
                      </p>
                      <h3 className="font-bricolage text-base font-bold leading-tight sm:mt-0.5 sm:text-lg">
                        {LAB_IDENTITY.duality.central.title}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-xs leading-snug text-white/80 sm:text-[13px]">
                      {LAB_IDENTITY.duality.central.summary}
                    </p>
                  </div>

                  <div className="border border-[#D94E1F] bg-[#FAF9F6] p-2.5 sm:p-3.5">
                    <div className="flex items-baseline justify-between gap-2 md:block">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#D94E1F] sm:text-[11px]">
                        {LAB_IDENTITY.duality.lab.label}
                      </p>
                      <h3 className="font-bricolage text-base font-bold leading-tight sm:mt-0.5 sm:text-lg">
                        {LAB_IDENTITY.duality.lab.title}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-xs leading-snug text-[#111315]/75 sm:text-[13px]">
                      {LAB_IDENTITY.duality.lab.summary}
                    </p>
                  </div>
                </div>

                {/* 4 piezas interactivas compactas (+ escenario dinámico Luma-Type en v2w) */}
                <div
                  ref={lumaBoardRef}
                  data-luma-type={isTimeline ? "true" : undefined}
                  data-timeline-step={isTimeline ? activeNode.code : undefined}
                  style={
                    isTimeline
                      ? ({
                          ["--luma-fg" as string]: "#F4F2ED",
                          ["--luma-accent" as string]: "#FF8A5C",
                          ["--luma-halo" as string]: 0.62,
                          ["--luma-shadow" as string]: 0.56,
                        } as CSSProperties)
                      : undefined
                  }
                  className={`border border-[#111315] bg-[#111315] text-[#F4F2ED] ${
                    isTimeline ? "relative overflow-hidden" : ""
                  }`}
                >
                  {isTimeline ? (
                    <>
                      <video
                        ref={lumaVideoRef}
                        autoPlay
                        loop
                        muted
                        playsInline
                        disablePictureInPicture
                        preload="metadata"
                        poster="/media/about-lab-reel-poster.webp"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-45 contrast-[1.08] saturate-[0.9] motion-reduce:hidden"
                      >
                        <source src="/media/about-lab-nodes.mp4" type="video/mp4" />
                      </video>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-[1] bg-[#111315]/55"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-[2]"
                        style={{
                          background:
                            "radial-gradient(ellipse 75% 80% at 24% 62%, rgba(17, 19, 21, var(--luma-halo, 0.62)) 0%, rgba(17, 19, 21, calc(var(--luma-halo, 0.62) * 0.45)) 56%, rgba(17, 19, 21, 0.28) 100%)",
                        }}
                      />
                    </>
                  ) : null}

                  <div
                    role="tablist"
                    aria-label="Partes conectadas de una web Zentrelab"
                    className={`grid grid-cols-2 border-b border-white/15 sm:grid-cols-4 ${
                      isTimeline ? "relative z-10" : ""
                    }`}
                  >
                    {LAB_IDENTITY.nodes.map((node, idx) => {
                      const active = node.id === activeNode.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => jumpToNode(idx)}
                          className={`flex min-h-[40px] flex-col items-start justify-center border-b border-r border-white/10 px-3 py-1.5 text-left transition-colors last:border-r-0 sm:min-h-[42px] sm:border-b-0 sm:px-4 ${
                            active
                              ? "bg-[#D94E1F] text-white"
                              : isTimeline
                              ? "bg-[#111315]/70 text-white/75 hover:bg-[#111315]/45 hover:text-white"
                              : "bg-[#111315] text-white/75 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          <span className="font-mono text-[10px] opacity-75">{node.code}</span>
                          <span className="font-bricolage text-sm font-bold sm:text-[15px]">
                            {node.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {isTimeline ? (
                    <div
                      aria-hidden="true"
                      className="relative z-10 h-1 w-full bg-white/15 motion-reduce:hidden"
                    >
                      <span
                        ref={timelineRailRef}
                        style={{ transform: "scaleX(0)" }}
                        className="block h-full w-full origin-left bg-[#D94E1F] will-change-transform"
                      />
                    </div>
                  ) : null}

                  <div
                    key={activeNode.id}
                    role="tabpanel"
                    className={`step-transition grid gap-2.5 p-3 sm:gap-3 sm:p-3.5 md:grid-cols-12 md:items-center ${
                      isTimeline ? "relative z-10 sm:p-5" : ""
                    }`}
                  >
                    <div className={isTimeline ? "md:col-span-4" : "hidden md:col-span-3 md:block"}>
                      {isTimeline ? (
                        <p
                          className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
                          style={{ color: "var(--luma-accent, #FF8A5C)" }}
                        >
                          Paso {activeNode.code} / 04
                        </p>
                      ) : null}
                      <h3
                        ref={lumaTitleRef}
                        style={
                          isTimeline
                            ? {
                                color: "var(--luma-fg, #F4F2ED)",
                                fontWeight: 620,
                                textShadow:
                                  "0 3px 20px rgba(17, 19, 21, var(--luma-shadow, 0.56))",
                              }
                            : undefined
                        }
                        className="font-bricolage text-xl font-bold leading-tight lg:text-2xl"
                      >
                        {activeNode.label}
                      </h3>
                    </div>

                    <div
                      className={`grid gap-2.5 sm:grid-cols-2 ${
                        isTimeline ? "md:col-span-8" : "md:col-span-9"
                      }`}
                    >
                      <div
                        className={`border border-white/15 p-2.5 sm:p-3 ${
                          isTimeline ? "bg-[#111315]/55 backdrop-blur-[2px]" : "bg-white/5"
                        }`}
                      >
                        <p className="font-mono text-[10px] uppercase tracking-wider text-white/65">
                          Zen
                        </p>
                        <p
                          ref={lumaZenRef}
                          style={
                            isTimeline
                              ? {
                                  color: "var(--luma-fg, #F4F2ED)",
                                  fontWeight: 480,
                                  textShadow:
                                    "0 2px 12px rgba(17, 19, 21, var(--luma-shadow, 0.56))",
                                }
                              : undefined
                          }
                          className="mt-0.5 font-bricolage text-xs font-medium leading-snug text-white sm:text-sm"
                        >
                          {activeNode.zenBenefit}
                        </p>
                      </div>
                      <div
                        className={`border border-[#D94E1F]/60 p-2.5 sm:p-3 ${
                          isTimeline
                            ? "bg-[#D94E1F]/20 backdrop-blur-[2px]"
                            : "bg-[#D94E1F]/10"
                        }`}
                      >
                        <p
                          className="font-mono text-[10px] uppercase tracking-wider"
                          style={isTimeline ? { color: "var(--luma-accent, #FF8A5C)" } : undefined}
                        >
                          {isTimeline ? "Central" : <span className="text-[#F6B094]">Central</span>}
                        </p>
                        <p
                          ref={lumaCentralRef}
                          style={
                            isTimeline
                              ? {
                                  color: "var(--luma-fg, #F4F2ED)",
                                  fontWeight: 480,
                                  textShadow:
                                    "0 2px 12px rgba(17, 19, 21, var(--luma-shadow, 0.56))",
                                }
                              : undefined
                          }
                          className="mt-0.5 font-bricolage text-xs font-medium leading-snug text-white sm:text-sm"
                        >
                          {activeNode.centralOutcome}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual editorial del estudio (continúa el flujo normal hacia 02 / Planes) */}
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-4 sm:px-8 sm:pb-24">
        <RevealOnScroll variant="clip" delayMs={60}>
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
        layout={isTimeline ? "modal" : "drawer"}
        title="Manifiesto · Zentrelab"
        subtitle="Cómo trabajamos"
        panelClassName={
          isTimeline
            ? "bg-[#F4F2ED] text-[#111315] border border-[#111315] shadow-[0_28px_80px_rgba(17,19,21,0.38)]"
            : "bg-[#F4F2ED] text-[#111315] border-l border-[#111315]"
        }
        headerClassName="border-b border-[#DCD8CE] bg-[#EAE6DC]"
        closeButtonClassName="border-[#111315] text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
      >
        {isTimeline ? (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Columna izquierda: retrato editorial + cita + canales directos */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="space-y-4">
                <figure className="overflow-hidden border border-[#CFC9BC] bg-white">
                  <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#111315]">
                    <Image
                      src="/media/about-manifesto-v2.webp"
                      alt="Fundador de Zentrelab con curva de crecimiento y bloques arquitectónicos"
                      fill
                      sizes="(min-width: 1024px) 380px, 92vw"
                      className="object-cover object-[50%_22%]"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[#111315]/60">
                    <span>Estudio Zentrelab · Chile</span>
                    <span className="text-[#D94E1F]">100% remoto</span>
                  </figcaption>
                </figure>

                <p
                  data-manifesto-quote
                  className="border-l-[3px] border-[#D94E1F] pl-4 text-justify font-bricolage text-[15px] font-medium leading-relaxed text-[#111315]"
                >
                  “{LAB_IDENTITY.manifesto}”
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-[#DCD8CE] pt-3.5">
                <CopyToClipboard
                  value={SITE_CONFIG.publicContactEmail}
                  label="Copiar correo"
                  className="border border-[#111315] px-3.5 font-mono text-[11px] uppercase tracking-wider hover:bg-[#111315] hover:text-[#F4F2ED]"
                />
                <Link
                  href="/wa?src=prefiltro&plan=Manifiesto+Zentrelab"
                  prefetch={false}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-[#111315] bg-[#111315] px-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F4F2ED] transition-colors hover:border-[#D94E1F] hover:bg-[#D94E1F]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>WhatsApp ↗</span>
                </Link>
              </div>
            </div>

            {/* Columna derecha: 4 pilares fusionados con compromisos de entrega (0 scroll, z-vault hover) */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-7">
              <div className="space-y-3.5" data-manifesto-pillars="true">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-bricolage text-xl font-bold tracking-tight text-[#111315]">
                    Los 4 pilares · Compromiso real
                  </h3>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D94E1F]">
                    Sin letra chica
                  </span>
                </div>
                <div className="group/pillars grid gap-3 sm:grid-cols-2">
                  {LAB_IDENTITY.pillars.map((pillar) => (
                    <article
                      key={pillar.id}
                      className="group/pcard relative flex flex-col justify-between gap-3 overflow-hidden border border-[#CFC9BC] bg-white p-4 transition-[transform,opacity,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.5,0,0,1)] hover:-translate-y-0.5 hover:border-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED] group-hover/pillars:opacity-60 hover:!opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#D94E1F] transition-transform duration-300 ease-out group-hover/pcard:scale-x-100 motion-reduce:transition-none"
                      />
                      <div className="flex items-start gap-3">
                        <PillarIcon id={pillar.id} />
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-[10px] font-semibold text-[#D94E1F] transition-colors group-hover/pcard:text-[#FF8A5C]">
                            {pillar.code}
                          </span>
                          <h4 className="font-bricolage text-[15px] font-bold leading-tight text-[#111315] transition-colors group-hover/pcard:text-white">
                            {pillar.title}
                          </h4>
                        </div>
                      </div>
                      <p className="text-[13px] leading-snug text-[#111315]/75 transition-colors group-hover/pcard:text-white/80">
                        {pillar.description}
                      </p>
                      {pillar.tag ? (
                        <span className="w-fit border border-[#DCD8CE] bg-[#F4F2ED] px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#111315]/75 transition-colors group-hover/pcard:border-white/20 group-hover/pcard:bg-white/10 group-hover/pcard:text-[#FF8A5C]">
                          {pillar.tag}
                        </span>
                      ) : null}
                    </article>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border border-[#111315] bg-[#111315] px-4 py-3 text-[#F4F2ED]">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] uppercase tracking-wider text-white/80">
                  <span>
                    <strong className="text-[#FF8A5C]">10–30 días</strong> entrega
                  </span>
                  <span>
                    <strong className="text-[#FF8A5C]">2 rondas</strong> ajustes
                  </span>
                  <span>
                    <strong className="text-[#FF8A5C]">100%</strong> a tu nombre
                  </span>
                </div>
                <a
                  href="#planes"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex min-h-[40px] items-center rounded-full bg-[#D94E1F] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B83E16]"
                >
                  Ver planes →
                </a>
              </div>
            </div>
          </div>
        ) : (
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

            <div className="space-y-3" data-manifesto-pillars="true">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D94E1F]">
                  01 · Fundamentos
                </p>
                <h3 className="mt-1 font-bricolage text-xl font-bold tracking-tight text-[#111315]">
                  Los cuatro pilares de Zentrelab
                </h3>
              </div>
              <div className="space-y-2.5">
                {LAB_IDENTITY.pillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="flex items-start gap-3.5 border border-[#CFC9BC] bg-white p-3.5 transition-colors hover:border-[#111315]"
                  >
                    <PillarIcon id={pillar.id} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-[10px] font-semibold text-[#D94E1F]">
                          {pillar.code}
                        </span>
                        <h4 className="font-bricolage text-base font-bold text-[#111315]">
                          {pillar.title}
                        </h4>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#111315]/75">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#111315]/55">
                02 · Compromiso de entrega
              </p>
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
        )}
      </NativeDrawer>
    </section>
  );
}
