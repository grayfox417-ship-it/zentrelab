"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface AdaptiveHeroBlendProps {
  videoMp4: string;
  secondaryVideoMp4?: string;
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

const CROSSFADE_MS = 380;

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export function AdaptiveHeroBlend({
  videoMp4,
  secondaryVideoMp4,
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
  const v0Ref = useRef<HTMLVideoElement>(null);
  const v1Ref = useRef<HTMLVideoElement>(null);
  const activeIdxRef = useRef<0 | 1>(0);
  const pastHeroRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const [pastHero, setPastHero] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [secondaryFailed, setSecondaryFailed] = useState(false);
  const [heroFg, setHeroFg] = useState<"#F4F2ED" | "#111315">("#F4F2ED");
  const [scrimOpacity, setScrimOpacity] = useState(0.48);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;

    const applyReduced = () => {
      reducedMotionRef.current = mq.matches;
      const v0 = v0Ref.current;
      const v1 = v1Ref.current;
      if (mq.matches) {
        if (v0) {
          v0.pause();
          v0.style.opacity = "1";
          v0.style.zIndex = "1";
        }
        if (v1) {
          v1.pause();
          v1.style.opacity = "0";
          v1.style.zIndex = "0";
        }
        activeIdxRef.current = 0;
        hero.style.setProperty("--mapped-progress", "0");
      } else if (!pastHeroRef.current && !document.hidden) {
        const cur = activeIdxRef.current === 0 ? v0 : v1;
        cur?.play().catch(() => {});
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
    const v0 = v0Ref.current;
    const v1 = v1Ref.current;
    if (!v0 || videoFailed) return;

    const hasDual = Boolean(secondaryVideoMp4 && v1 && !secondaryFailed);
    if (hasDual && v1 && v1.networkState === 0) {
      v1.load();
    }

    const getEl = (idx: 0 | 1) => (idx === 0 ? v0 : v1);
    let rafId = 0;
    let fadeStart = 0;
    let fading = false;
    let fadeFrom: 0 | 1 = 0;
    let fadeTo: 0 | 1 = 1;
    let lastSwitchAt = 0;

    const startCrossfade = (toIdx: 0 | 1) => {
      if (fading) return;
      const fromIdx = activeIdxRef.current;
      const fromEl = getEl(fromIdx);
      const toEl = getEl(toIdx);
      if (!hasDual || !fromEl || !toEl || fromIdx === toIdx || toEl.readyState < 2) {
        if (fromEl) {
          fromEl.currentTime = 0;
          if (!reducedMotionRef.current) fromEl.play().catch(() => {});
        }
        return;
      }
      fading = true;
      fadeFrom = fromIdx;
      fadeTo = toIdx;
      fadeStart = performance.now();
      lastSwitchAt = fadeStart;
      toEl.currentTime = 0;
      toEl.style.opacity = "0";
      toEl.style.zIndex = "2";
      fromEl.style.opacity = "1";
      fromEl.style.zIndex = "1";
      toEl.play().catch(() => {});
    };

    const tick = (now: number) => {
      if (document.hidden || reducedMotionRef.current) {
        rafId = 0;
        return;
      }
      if (fading) {
        const fromEl = getEl(fadeFrom);
        const toEl = getEl(fadeTo);
        const p = smoothstep((now - fadeStart) / CROSSFADE_MS);
        if (toEl) toEl.style.opacity = p.toFixed(4);
        if (p >= 1) {
          if (toEl) {
            toEl.style.opacity = "1";
            toEl.style.zIndex = "1";
          }
          if (fromEl) {
            fromEl.style.opacity = "0";
            fromEl.style.zIndex = "0";
            fromEl.pause();
          }
          activeIdxRef.current = fadeTo;
          fading = false;
        }
      } else if (hasDual && now - lastSwitchAt > 800) {
        const activeEl = getEl(activeIdxRef.current);
        if (activeEl && !activeEl.paused) {
          const dur = activeEl.duration;
          if (Number.isFinite(dur) && dur > 2 && activeEl.currentTime >= dur - 0.5) {
            startCrossfade(activeIdxRef.current === 0 ? 1 : 0);
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && !document.hidden && !reducedMotionRef.current) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onEnded0 = () => startCrossfade(hasDual ? 1 : 0);
    const onEnded1 = () => startCrossfade(0);

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!reducedMotionRef.current) {
        const cur = getEl(activeIdxRef.current);
        cur?.play().catch(() => {});
        startLoop();
      }
    };

    if (!reducedMotionRef.current) {
      const cur = getEl(activeIdxRef.current);
      cur?.play().catch(() => {});
      startLoop();
    }
    v0.addEventListener("ended", onEnded0);
    v0.addEventListener("canplay", startLoop);
    v1?.addEventListener("ended", onEnded1);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      v0.removeEventListener("ended", onEnded0);
      v0.removeEventListener("canplay", startLoop);
      v1?.removeEventListener("ended", onEnded1);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [videoFailed, secondaryFailed, videoMp4, secondaryVideoMp4]);

  useEffect(() => {
    if (videoFailed) return;
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 9;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let smooth = 0.25;
    let lastFg: "#F4F2ED" | "#111315" = "#F4F2ED";
    let lastScrim = 0.48;

    const id = window.setInterval(() => {
      const video = activeIdxRef.current === 0 ? v0Ref.current : v1Ref.current;
      if (!video || video.readyState < 2 || pastHeroRef.current || document.hidden || reducedMotionRef.current) {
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

  return (
    <>
      <header
        data-adaptive-header
        data-past-hero={pastHero ? "true" : "false"}
        data-hero-mode="p1"
        style={pastHero ? undefined : { color: heroFg }}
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
            <span aria-hidden="true" className="h-[9px] w-[9px] shrink-0 rounded-full bg-[#D94E1F]" />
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
            className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full bg-[#D94E1F] px-4 text-[13px] font-semibold text-[#F4F2ED] transition-opacity hover:opacity-90"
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
            <>
              <video
                ref={v0Ref}
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
                preload="auto"
                poster={poster}
                style={{ opacity: 1, zIndex: 1 }}
                className="absolute inset-0 block h-full w-full object-cover contrast-[1.06] saturate-[0.95] will-change-[opacity]"
              >
                <source src={videoMp4} type="video/mp4" onError={() => setVideoFailed(true)} />
              </video>
              {secondaryVideoMp4 && !secondaryFailed ? (
                <video
                  ref={v1Ref}
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                  preload="auto"
                  style={{ opacity: 0, zIndex: 0 }}
                  className="absolute inset-0 block h-full w-full object-cover contrast-[1.06] saturate-[0.95] will-change-[opacity]"
                >
                  <source
                    src={secondaryVideoMp4}
                    type="video/mp4"
                    onError={() => setSecondaryFailed(true)}
                  />
                </video>
              ) : null}
            </>
          )}

          <div
            className="absolute inset-0 z-[3] transition-opacity duration-300"
            style={{
              background:
                "linear-gradient(to top, rgba(17, 19, 21, 0.78) 0%, rgba(17, 19, 21, 0.36) 48%, rgba(17, 19, 21, 0.24) 100%)",
              opacity: scrimOpacity,
            }}
          />

          <div
            className="absolute inset-0 z-[4] bg-[#111315]"
            style={{ opacity: "calc(var(--mapped-progress, 0) * 0.68)" }}
          />
        </div>

        <div
          data-hero-content
          style={{ color: heroFg }}
          className="relative z-10 max-w-[1120px] transition-colors duration-200"
        >
          <p className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.08em] opacity-90">
            <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-[#D94E1F]" />
            {eyebrow}
          </p>
          <h1 className="max-w-[14ch] font-bricolage text-[clamp(2.5rem,7.2vw,6.4rem)] font-semibold leading-[0.96] tracking-[-0.035em]">
            {titlePrefix}
            <span className="text-[#D94E1F]">{titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-[50ch] text-[clamp(15px,1.35vw,18px)] leading-relaxed opacity-90">
            {subtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={primaryCtaHref}
              onClick={onPrimaryCtaClick}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#D94E1F] px-[22px] text-[14px] font-semibold text-[#F4F2ED] transition-[transform,opacity] duration-200 hover:-translate-y-px hover:opacity-90"
            >
              {primaryCtaLabel}
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border-[1.5px] border-current px-[22px] text-[14px] font-semibold text-inherit transition-[transform,opacity] duration-200 hover:-translate-y-px hover:opacity-90"
            >
              {secondaryCtaLabel}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
