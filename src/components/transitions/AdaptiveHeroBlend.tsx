"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type HeroMode = "p1" | "difference";

interface AdaptiveHeroBlendProps {
  videoMp4: string;
  poster: string;
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  onPrimaryCtaClick?: () => void;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

const FADE_OUT_SEC = 0.7;
const HOLD_END_SEC = 0.08;
const HOLD_START_SEC = 0.08;
const FADE_IN_SEC = 0.65;

export function AdaptiveHeroBlend({
  videoMp4,
  poster,
  eyebrow,
  titlePrefix,
  titleAccent,
  subtitle,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  onPrimaryCtaClick,
}: AdaptiveHeroBlendProps) {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeOverlayRef = useRef<HTMLDivElement>(null);
  const hasWrappedRef = useRef(false);
  const pastHeroRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const [mode, setMode] = useState<HeroMode>("p1");
  const [pastHero, setPastHero] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [heroFg, setHeroFg] = useState<"#F4F2ED" | "#111315">("#F4F2ED");
  const [scrimOpacity, setScrimOpacity] = useState(0.48);
  const [lumaPct, setLumaPct] = useState<number | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;

    const applyReduced = () => {
      reducedMotionRef.current = mq.matches;
      const v = videoRef.current;
      if (mq.matches) {
        if (v) v.pause();
        if (fadeOverlayRef.current) fadeOverlayRef.current.style.opacity = "0";
        hero.style.setProperty("--mapped-progress", "0");
      } else if (v && !pastHeroRef.current && !document.hidden) {
        v.play().catch(() => {});
      }
    };

    let rafScroll = 0;
    const onScroll = () => {
      if (rafScroll) return;
      rafScroll = window.requestAnimationFrame(() => {
        const h = hero.offsetHeight || window.innerHeight;
        const y = window.scrollY;
        const nextPast = y >= h - 80;
        if (nextPast !== pastHeroRef.current) {
          pastHeroRef.current = nextPast;
          setPastHero(nextPast);
        }
        if (!reducedMotionRef.current) {
          const p = Math.min(1, Math.max(0, y / h));
          const mapped = Math.max(0, (p - 0.15) / 0.85);
          hero.style.setProperty("--mapped-progress", mapped.toFixed(3));
        }
        rafScroll = 0;
      });
    };

    applyReduced();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    mq.addEventListener("change", applyReduced);
    return () => {
      if (rafScroll) window.cancelAnimationFrame(rafScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", applyReduced);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    hasWrappedRef.current = false;
    if (fadeOverlayRef.current) fadeOverlayRef.current.style.opacity = "0";

    let rafId = 0;
    let prevCur = video.currentTime;
    let lastWrapAt = 0;

    const syncFade = (cur: number, dur: number) => {
      const overlay = fadeOverlayRef.current;
      if (!overlay) return;
      if (reducedMotionRef.current || !Number.isFinite(dur) || dur <= 2) {
        overlay.style.opacity = "0";
        return;
      }
      const fadeOutStart = dur - (FADE_OUT_SEC + HOLD_END_SEC);
      const fadeOutEnd = dur - HOLD_END_SEC;
      let alpha = 0;
      if (cur >= fadeOutEnd) alpha = 1;
      else if (cur >= fadeOutStart) alpha = smoothstep((cur - fadeOutStart) / FADE_OUT_SEC);
      else if (hasWrappedRef.current && cur <= HOLD_START_SEC) alpha = 1;
      else if (hasWrappedRef.current && cur < HOLD_START_SEC + FADE_IN_SEC) {
        alpha = 1 - smoothstep((cur - HOLD_START_SEC) / FADE_IN_SEC);
      }
      overlay.style.opacity = alpha.toFixed(4);
    };

    const tick = (now: number) => {
      if (document.hidden || reducedMotionRef.current) {
        rafId = 0;
        return;
      }
      const dur = video.duration;
      const cur = video.currentTime;
      if (!video.paused && Number.isFinite(dur) && dur > 2 && cur >= dur - 0.06 && now - lastWrapAt > 500) {
        lastWrapAt = now;
        hasWrappedRef.current = true;
        if (fadeOverlayRef.current) fadeOverlayRef.current.style.opacity = "1";
        video.currentTime = 0;
        prevCur = 0;
      } else {
        if (Number.isFinite(dur) && dur > 2 && prevCur > dur - 0.5 && cur < 0.5) {
          hasWrappedRef.current = true;
        }
        syncFade(cur, dur);
        prevCur = cur;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && !document.hidden && !reducedMotionRef.current) {
        prevCur = video.currentTime;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onEnded = () => {
      hasWrappedRef.current = true;
      if (fadeOverlayRef.current) fadeOverlayRef.current.style.opacity = "1";
      video.currentTime = 0;
      if (!reducedMotionRef.current) video.play().catch(() => {});
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!reducedMotionRef.current) {
        video.play().catch(() => {});
        startLoop();
      }
    };

    if (!reducedMotionRef.current) {
      video.play().catch(() => {});
      startLoop();
    }
    video.addEventListener("ended", onEnded);
    video.addEventListener("canplay", startLoop);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (fadeOverlayRef.current) fadeOverlayRef.current.style.opacity = "0";
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("canplay", startLoop);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [videoFailed, videoMp4]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 9;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let smooth = 0.25;
    let lastPct = -1;
    let lastFg: "#F4F2ED" | "#111315" = "#F4F2ED";
    let lastScrim = 0.48;

    const id = window.setInterval(() => {
      if (video.readyState < 2 || pastHeroRef.current || document.hidden || reducedMotionRef.current) {
        return;
      }
      try {
        ctx.drawImage(video, 0, 0, 16, 9);
        const data = ctx.getImageData(0, 4, 16, 5).data;
        let sum = 0;
        for (let i = 0; i < data.length; i += 4) {
          sum += (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
        }
        smooth = smooth * 0.65 + (sum / (data.length / 4)) * 0.35;
        const pct = Math.round(smooth * 100);
        if (pct !== lastPct) {
          lastPct = pct;
          setLumaPct(pct);
        }
        const isLight = smooth > 0.62;
        const nextFg: "#F4F2ED" | "#111315" = isLight ? "#111315" : "#F4F2ED";
        const nextScrim = isLight ? 0.06 : smooth > 0.32 ? 0.72 : 0.42;
        if (nextFg !== lastFg) {
          lastFg = nextFg;
          setHeroFg(nextFg);
        }
        if (nextScrim !== lastScrim) {
          lastScrim = nextScrim;
          setScrimOpacity(nextScrim);
        }
      } catch {}
    }, 120);

    return () => window.clearInterval(id);
  }, [videoFailed]);

  const isDiff = mode === "difference";
  const headerDiff = isDiff && !pastHero;

  return (
    <>
      <header
        data-adaptive-header
        data-past-hero={pastHero ? "true" : "false"}
        data-hero-mode={mode}
        style={
          pastHero
            ? undefined
            : headerDiff
            ? { mixBlendMode: "difference", color: "#FFFFFF" }
            : { color: heroFg }
        }
        className={`fixed inset-x-0 top-0 z-[60] flex h-[72px] items-center justify-between gap-5 px-[clamp(20px,3.5vw,56px)] transition-[color,background-color,border-color] duration-200 ${
          pastHero
            ? "border-b border-[#DCD8CE] bg-[#F4F2ED]/[0.92] text-[#111315] backdrop-blur-[10px]"
            : ""
        }`}
      >
        <div className="flex min-w-0 shrink-0 items-center gap-3">
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-bricolage text-[20px] font-bold tracking-[-0.03em] text-inherit"
          >
            <span
              aria-hidden="true"
              className={`h-[9px] w-[9px] shrink-0 rounded-full ${
                headerDiff ? "bg-white" : "bg-[#D94E1F]"
              }`}
            />
            <span>Zentrelab</span>
          </a>
          <span className="hidden whitespace-nowrap border-l border-current/25 pl-3 font-mono text-[11px] uppercase tracking-wider opacity-70 sm:inline">
            Chile
          </span>
        </div>

        <nav className="flex items-center gap-[clamp(14px,2.2vw,26px)] text-[14px] font-medium" aria-label="Principal">
          <a href="#nosotros" className="hidden opacity-90 transition-opacity hover:opacity-100 md:inline">
            Nosotros
          </a>
          <a href="#planes" className="hidden opacity-90 transition-opacity hover:opacity-100 md:inline">
            Planes
          </a>
          <a href="#casos" className="hidden opacity-90 transition-opacity hover:opacity-100 md:inline">
            Casos
          </a>
          <Link href="/marcas-dtc" className="hidden opacity-90 transition-opacity hover:opacity-100 lg:inline">
            Tiendas
          </Link>
          <Link
            href="/servicios-industriales"
            className="hidden opacity-90 transition-opacity hover:opacity-100 lg:inline"
          >
            Empresas
          </Link>
          <a
            href="#planes"
            className={`inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-4 text-[13px] font-semibold transition-opacity hover:opacity-90 ${
              headerDiff
                ? "border-[1.5px] border-white bg-transparent text-white"
                : "bg-[#D94E1F] text-[#F4F2ED]"
            }`}
          >
            Reservar cupo
          </a>
        </nav>
      </header>

      <section
        id="top"
        ref={heroRef}
        style={{
          ["--mapped-progress" as string]: 0,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        }}
        className="relative flex h-[100svh] max-h-[980px] min-h-[580px] w-full flex-col justify-end overflow-hidden px-[clamp(20px,3.5vw,56px)] pb-[clamp(82px,9vw,112px)] pt-[96px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[#111315] will-change-transform motion-reduce:!transform-none"
          style={{ transform: "translate3d(0, calc(-20vh * var(--mapped-progress, 0)), 0)" }}
        >
          {videoFailed ? (
            <img src={poster} alt="" className="h-full w-full object-cover" />
          ) : (
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              disablePictureInPicture
              preload="auto"
              poster={poster}
              className={`block h-full w-full object-cover ${
                isDiff ? "contrast-[1.22] saturate-[1.18]" : "contrast-[1.06] saturate-[0.95]"
              }`}
            >
              <source src={videoMp4} type="video/mp4" onError={() => setVideoFailed(true)} />
            </video>
          )}

          <div
            ref={fadeOverlayRef}
            data-hero-fade-overlay="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-[1] bg-black will-change-[opacity] motion-reduce:hidden"
          />

          <div
            className="absolute inset-0 z-[2] transition-opacity duration-300"
            style={{
              background:
                "linear-gradient(to top, rgba(17, 19, 21, 0.78) 0%, rgba(17, 19, 21, 0.36) 48%, rgba(17, 19, 21, 0.24) 100%)",
              opacity: isDiff ? 0.08 : scrimOpacity,
            }}
          />

          <div
            className="absolute inset-0 z-[3] bg-[#111315]"
            style={{ opacity: "calc(var(--mapped-progress, 0) * 0.68)" }}
          />
        </div>

        <div
          data-hero-content
          style={isDiff ? { mixBlendMode: "difference", color: "#FFFFFF" } : { color: heroFg }}
          className="relative z-10 max-w-[1120px] transition-colors duration-200"
        >
          <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] opacity-90">
            <span
              aria-hidden="true"
              className={`h-[7px] w-[7px] rounded-full ${isDiff ? "bg-white" : "bg-[#D94E1F]"}`}
            />
            {eyebrow}
          </p>
          <h1 className="max-w-[14ch] font-bricolage text-[clamp(2.5rem,7.2vw,6.4rem)] font-semibold leading-[0.96] tracking-[-0.035em]">
            {titlePrefix}
            <span className={isDiff ? "text-white" : "text-[#D94E1F]"}>{titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-[50ch] text-[clamp(15px,1.35vw,18px)] leading-relaxed opacity-90">
            {subtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={primaryCtaHref}
              onClick={onPrimaryCtaClick}
              className={`inline-flex min-h-[46px] items-center justify-center rounded-full px-[22px] text-[14px] font-semibold transition-[transform,opacity] duration-200 hover:-translate-y-px hover:opacity-90 ${
                isDiff ? "bg-white text-[#111315]" : "bg-[#D94E1F] text-[#F4F2ED]"
              }`}
            >
              {primaryCtaLabel}
            </a>
            <a
              href={secondaryCtaHref}
              className={`inline-flex min-h-[46px] items-center justify-center rounded-full border-[1.5px] px-[22px] text-[14px] font-semibold transition-[transform,opacity] duration-200 hover:-translate-y-px hover:opacity-90 ${
                isDiff ? "border-white/75 text-white" : "border-current text-inherit"
              }`}
            >
              {secondaryCtaLabel}
            </a>
          </div>
        </div>
      </section>

      <aside
        aria-label="Modo visual del Hero"
        data-hero-switch
        className={`fixed bottom-4 right-4 z-[90] isolate inline-flex items-center gap-1 rounded-full border border-[#F4F2ED]/[0.16] bg-[#111315]/[0.88] p-[5px] shadow-[0_12px_30px_rgba(0,0,0,0.32)] backdrop-blur-[12px] transition-[opacity,transform] duration-200 ${
          pastHero ? "pointer-events-none translate-y-2.5 opacity-0" : "opacity-100"
        }`}
      >
        <button
          type="button"
          onClick={() => setMode("p1")}
          aria-pressed={mode === "p1"}
          className={`whitespace-nowrap rounded-full px-3 py-[7px] font-mono text-[11px] font-medium transition-colors ${
            mode === "p1" ? "bg-[#D94E1F] text-[#F4F2ED]" : "text-[#F4F2ED]/80 hover:text-white"
          }`}
        >
          Zentrelab P1
        </button>
        <button
          type="button"
          onClick={() => setMode("difference")}
          aria-pressed={mode === "difference"}
          className={`whitespace-nowrap rounded-full px-3 py-[7px] font-mono text-[11px] font-medium transition-colors ${
            mode === "difference"
              ? "bg-[#D94E1F] text-[#F4F2ED]"
              : "text-[#F4F2ED]/80 hover:text-white"
          }`}
        >
          Difference puro
        </button>
        <span className="hidden px-2.5 font-mono text-[10.5px] text-[#F4F2ED]/65 sm:inline">
          luma {lumaPct !== null ? `${lumaPct}%` : "--"}
        </span>
      </aside>
    </>
  );
}
