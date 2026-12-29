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
  microText?: string;
  onPrimaryCtaClick?: () => void;
}

const CROSSFADE_MS = 380;

const SPY_SECTIONS = [
  "como-funciona",
  "casos",
  "planes",
  "estilos",
  "nosotros",
  "calculadora",
  "calificador",
  "reserva",
] as const;

const HEADER_NAV_ITEMS = [
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "casos", label: "Casos" },
  { id: "planes", label: "Planes" },
  { id: "estilos", label: "Estilos" },
  { id: "nosotros", label: "Nosotros" },
] as const;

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
  microText,
  onPrimaryCtaClick,
}: AdaptiveHeroBlendProps) {
  const heroRef = useRef<HTMLElement>(null);
  const v0Ref = useRef<HTMLVideoElement>(null);
  const v1Ref = useRef<HTMLVideoElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const activeIdxRef = useRef<0 | 1>(0);
  const pastHeroRef = useRef(false);
  const activeSectionRef = useRef("");
  const reducedMotionRef = useRef(false);

  const [pastHero, setPastHero] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [videoFailed, setVideoFailed] = useState(false);
  const [secondaryFailed, setSecondaryFailed] = useState(false);
  const [heroFg, setHeroFg] = useState<"#F4F2ED" | "#111315">("#F4F2ED");
  const [scrimOpacity, setScrimOpacity] = useState(0.48);
  const [soundOn, setSoundOn] = useState(false);
  const userMutedRef = useRef(false);
  const wantSoundRef = useRef(true);

  const syncAudioState = (audible: boolean) => {
    const v0 = v0Ref.current;
    const v1 = v1Ref.current;
    const active = activeIdxRef.current === 0 ? v0 : v1;
    const idle = activeIdxRef.current === 0 ? v1 : v0;
    if (idle) {
      idle.muted = true;
      idle.volume = 0;
    }
    if (active) {
      active.muted = !audible;
      active.volume = audible ? 1 : 0;
    }
    setSoundOn(audible);
  };

  const toggleMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const active = activeIdxRef.current === 0 ? v0Ref.current : v1Ref.current;
    const nextAudible = active ? active.muted : !soundOn;
    userMutedRef.current = !nextAudible;
    wantSoundRef.current = nextAudible;
    if (nextAudible && active) {
      active.muted = false;
      active.volume = 1;
      active.play().then(
        () => syncAudioState(true),
        () => syncAudioState(false)
      );
    } else {
      syncAudioState(false);
    }
  };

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
          if (nextPast) {
            syncAudioState(false);
          } else if (wantSoundRef.current && !userMutedRef.current && !reducedMotionRef.current) {
            const active = activeIdxRef.current === 0 ? v0Ref.current : v1Ref.current;
            if (active) {
              active.muted = false;
              active.volume = 1;
              active.play().then(
                () => syncAudioState(true),
                () => syncAudioState(false)
              );
            }
          }
        }
        if (!reducedMotionRef.current) {
          const p = Math.min(1, Math.max(0, y / h));
          const mapped = Math.max(0, (p - 0.15) / 0.85);
          hero.style.setProperty("--mapped-progress", mapped.toFixed(3));
        }

        let nextSection = "";
        if (nextPast) {
          const nearBottom =
            y + window.innerHeight >= document.documentElement.scrollHeight - 72;
          if (nearBottom) {
            nextSection = "reserva";
          } else {
            const anchorY = Math.max(120, Math.round(window.innerHeight * 0.34));
            for (const id of SPY_SECTIONS) {
              const el = document.getElementById(id);
              if (!el) continue;
              const r = el.getBoundingClientRect();
              if (r.top <= anchorY && r.bottom > anchorY) {
                nextSection =
                  id === "calculadora" || id === "calificador" ? "" : id;
                break;
              }
            }
          }
        }
        if (nextSection !== activeSectionRef.current) {
          activeSectionRef.current = nextSection;
          setActiveSection(nextSection);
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
      const audible = wantSoundRef.current && !userMutedRef.current && !pastHeroRef.current;
      toEl.muted = !audible;
      toEl.volume = 0;
      toEl.play().catch(() => {
        toEl.muted = true;
        toEl.play().catch(() => {});
      });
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
        const audible = wantSoundRef.current && !userMutedRef.current && !pastHeroRef.current;
        if (toEl) {
          toEl.style.opacity = p.toFixed(4);
          if (audible && !toEl.muted) toEl.volume = Math.min(1, p);
        }
        if (fromEl && audible && !fromEl.muted) {
          fromEl.volume = Math.max(0, 1 - p);
        }
        if (p >= 1) {
          if (toEl) {
            toEl.style.opacity = "1";
            toEl.style.zIndex = "1";
            toEl.muted = !audible;
            toEl.volume = audible ? 1 : 0;
          }
          if (fromEl) {
            fromEl.style.opacity = "0";
            fromEl.style.zIndex = "0";
            fromEl.muted = true;
            fromEl.volume = 0;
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

    const tryPlayWithDefaultAudio = (el: HTMLVideoElement | null) => {
      if (!el || reducedMotionRef.current) return;
      const shouldUnmute = wantSoundRef.current && !userMutedRef.current && !pastHeroRef.current;
      el.muted = !shouldUnmute;
      el.volume = shouldUnmute ? 1 : 0;
      el.play().then(
        () => setSoundOn(shouldUnmute && !el.muted),
        () => {
          el.muted = true;
          el.volume = 0;
          setSoundOn(false);
          el.play().catch(() => {});
        }
      );
    };

    const unlockOnGesture = () => {
      if (userMutedRef.current || !wantSoundRef.current || pastHeroRef.current || reducedMotionRef.current) {
        return;
      }
      const cur = getEl(activeIdxRef.current);
      if (cur && cur.muted) {
        cur.muted = false;
        cur.volume = 1;
        cur.play().then(
          () => setSoundOn(true),
          () => {
            cur.muted = true;
            cur.volume = 0;
          }
        );
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!reducedMotionRef.current) {
        tryPlayWithDefaultAudio(getEl(activeIdxRef.current));
        startLoop();
      }
    };

    if (!reducedMotionRef.current) {
      tryPlayWithDefaultAudio(getEl(activeIdxRef.current));
      startLoop();
    }
    v0.addEventListener("ended", onEnded0);
    v0.addEventListener("canplay", startLoop);
    v1?.addEventListener("ended", onEnded1);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointerdown", unlockOnGesture, { once: true, passive: true });
    window.addEventListener("keydown", unlockOnGesture, { once: true, passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      v0.removeEventListener("ended", onEnded0);
      v0.removeEventListener("canplay", startLoop);
      v1?.removeEventListener("ended", onEnded1);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
    };
  }, [videoFailed, secondaryFailed, videoMp4, secondaryVideoMp4]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || videoFailed) return;
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 9;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const avgLuma = (data: Uint8ClampedArray, x0: number, x1: number, y0: number, y1: number) => {
      let sum = 0;
      let count = 0;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const i = (y * 16 + x) * 4;
          sum += (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
          count += 1;
        }
      }
      return count > 0 ? sum / count : 0.25;
    };

    let smooth = 0.25;
    let smoothHead = 0.25;
    let smoothSub = 0.25;
    let lastFg: "#F4F2ED" | "#111315" = "#F4F2ED";
    let lastScrim = 0.48;

    const id = window.setInterval(() => {
      const video = activeIdxRef.current === 0 ? v0Ref.current : v1Ref.current;
      if (!video || video.readyState < 2 || pastHeroRef.current || document.hidden || reducedMotionRef.current) {
        return;
      }
      try {
        ctx.drawImage(video, 0, 0, 16, 9);
        const data = ctx.getImageData(0, 0, 16, 9).data;
        smooth = smooth * 0.65 + avgLuma(data, 0, 16, 4, 9) * 0.35;
        smoothHead = smoothHead * 0.65 + avgLuma(data, 0, 11, 3, 6) * 0.35;
        smoothSub = smoothSub * 0.65 + avgLuma(data, 0, 9, 6, 9) * 0.35;

        const hot = Math.max(0, Math.min(1, (Math.max(smoothHead, smoothSub) - 0.14) / 0.48));
        const h1Wght = Math.round(610 + hot * 80);
        const subWght = Math.round(460 + hot * 80);
        const shadowAlpha = (0.48 + hot * 0.38).toFixed(2);
        const halo = (0.48 + hot * 0.34).toFixed(2);

        hero.style.setProperty("--hero-text-fg", smoothHead > 0.24 ? "#FFFFFF" : "#F4F2ED");
        hero.style.setProperty(
          "--hero-sub-fg",
          smoothSub > 0.22 ? "rgba(255, 255, 255, 0.96)" : "rgba(244, 242, 237, 0.92)"
        );
        hero.style.setProperty("--hero-accent", hot > 0.35 ? "#FF6F3C" : "#E65826");
        hero.style.setProperty("--hero-h1-wght", String(h1Wght));
        hero.style.setProperty("--hero-sub-wght", String(subWght));
        hero.style.setProperty("--hero-shadow-alpha", shadowAlpha);
        hero.style.setProperty("--text-halo", halo);
        if (h1Ref.current) h1Ref.current.style.fontWeight = String(h1Wght);
        if (subRef.current) subRef.current.style.fontWeight = String(subWght);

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
            className="group relative inline-flex shrink-0 items-center gap-2 font-bricolage text-[20px] font-bold tracking-[-0.03em] text-inherit"
          >
            <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
              <span className="brand-pulse-ring absolute inset-0 rounded-full bg-[#D94E1F]" />
              <span className="relative h-2 w-2 rounded-full bg-[#D94E1F]" />
            </span>
            <span className="relative inline-block whitespace-nowrap">
              <span>Zentrelab</span>
              <span
                aria-hidden="true"
                className="brand-gleam-layer pointer-events-none absolute inset-0 select-none text-[#D94E1F]"
              >
                Zentrelab
              </span>
            </span>
          </a>
          <span className="hidden whitespace-nowrap border-l border-current/25 pl-3 font-mono text-[11px] uppercase tracking-wider opacity-70 sm:inline">
            Chile
          </span>
        </div>

        <nav
          data-active-nav={activeSection || "hero"}
          className="flex items-center gap-[clamp(6px,1.05vw,14px)] text-[14px] font-medium"
          aria-label="Principal"
        >
          {HEADER_NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-nav-id={item.id}
                data-nav-active={active ? "true" : "false"}
                aria-current={active ? "location" : undefined}
                onClick={() => {
                  activeSectionRef.current = item.id;
                  setActiveSection(item.id);
                }}
                className={`relative hidden items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1.5 transition-[color,background-color,opacity] duration-200 md:inline-flex ${
                  active
                    ? pastHero
                      ? "bg-[#D94E1F]/[0.12] text-[#B83E16] opacity-100"
                      : "bg-white/15 text-white opacity-100"
                    : "opacity-85 hover:opacity-100"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full bg-[#D94E1F] transition-transform duration-200 motion-reduce:transition-none ${
                    active ? "scale-100" : "scale-0"
                  }`}
                />
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-2.5 bottom-0.5 h-[2px] origin-center rounded-full bg-[#D94E1F] transition-transform duration-200 motion-reduce:transition-none ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
          <Link
            href="/rubros"
            data-nav-rubros="true"
            className="hidden whitespace-nowrap px-1.5 opacity-85 transition-opacity hover:opacity-100 lg:inline"
          >
            Por rubro
          </Link>
          <Link href="/marcas-dtc" className="hidden whitespace-nowrap px-1.5 opacity-85 transition-opacity hover:opacity-100 xl:inline">
            Tiendas
          </Link>
          <Link
            href="/servicios-industriales"
            className="hidden whitespace-nowrap px-1.5 opacity-85 transition-opacity hover:opacity-100 xl:inline"
          >
            Empresas
          </Link>
          <a
            href="#reserva"
            data-nav-id="reserva"
            data-nav-active={activeSection === "reserva" ? "true" : "false"}
            aria-current={activeSection === "reserva" ? "location" : undefined}
            onClick={() => {
              activeSectionRef.current = "reserva";
              setActiveSection("reserva");
            }}
            className={`inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full bg-[#D94E1F] px-4 text-[13px] font-semibold text-[#F4F2ED] transition-[opacity,box-shadow] duration-200 hover:opacity-90 ${
              activeSection === "reserva"
                ? "ring-2 ring-[#111315] ring-offset-2 ring-offset-[#F4F2ED]"
                : ""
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
          ["--hero-text-fg" as string]: "#F4F2ED",
          ["--hero-sub-fg" as string]: "rgba(244, 242, 237, 0.92)",
          ["--hero-accent" as string]: "#EF602E",
          ["--hero-h1-wght" as string]: 620,
          ["--hero-sub-wght" as string]: 480,
          ["--hero-shadow-alpha" as string]: 0.55,
          ["--text-halo" as string]: 0.58,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        }}
        className="relative flex h-[100svh] max-h-[980px] min-h-[580px] w-full flex-col justify-end overflow-hidden px-[clamp(20px,3.5vw,56px)] pb-[clamp(36px,5.5vw,76px)] pt-[96px]"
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

          <div
            data-hero-halo
            className="pointer-events-none absolute inset-0 z-[5]"
            style={{
              background:
                "radial-gradient(ellipse 78% 72% at 24% 68%, rgba(17, 19, 21, var(--text-halo, 0.58)) 0%, rgba(17, 19, 21, calc(var(--text-halo, 0.58) * 0.42)) 54%, transparent 82%)",
            }}
          />
        </div>

        <div
          data-hero-content
          style={{ color: "var(--hero-text-fg, #F4F2ED)" }}
          className="relative z-10 max-w-[1120px] transition-[color] duration-200"
        >
          <p
            style={{
              color: "var(--hero-text-fg, #F4F2ED)",
              textShadow: "0 1px 12px rgba(17, 19, 21, var(--hero-shadow-alpha, 0.55))",
            }}
            className="mb-4 inline-flex items-center font-mono text-xs font-medium uppercase tracking-[0.08em] opacity-95 transition-[color] duration-200"
          >
            {eyebrow}
          </p>
          <h1
            ref={h1Ref}
            style={{
              color: "var(--hero-text-fg, #F4F2ED)",
              fontWeight: 620,
              textShadow:
                "0 4px 26px rgba(17, 19, 21, var(--hero-shadow-alpha, 0.55)), 0 1px 4px rgba(17, 19, 21, 0.65)",
            }}
            className="max-w-[14ch] font-bricolage text-[clamp(2.5rem,7.2vw,6.4rem)] leading-[0.96] tracking-[-0.035em] transition-[color] duration-200"
          >
            {titlePrefix}
            <span
              style={{
                color: "var(--hero-accent, #EF602E)",
                textShadow: "0 3px 22px rgba(17, 19, 21, 0.85)",
              }}
              className="transition-[color] duration-200"
            >
              {titleAccent}
            </span>
          </h1>
          <p
            ref={subRef}
            style={{
              color: "var(--hero-sub-fg, rgba(244, 242, 237, 0.92))",
              fontWeight: 480,
              textShadow: "0 2px 16px rgba(17, 19, 21, var(--hero-shadow-alpha, 0.55))",
            }}
            className="mt-4 max-w-[60ch] text-[clamp(14px,1.2vw,16.5px)] leading-relaxed transition-[color] duration-200"
          >
            {subtitle}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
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
          {microText ? (
            <p className="mt-4 font-mono text-[11px] tracking-wide opacity-80">{microText}</p>
          ) : null}
        </div>

        {!videoFailed ? (
          <button
            type="button"
            data-hero-mute
            onClick={toggleMute}
            aria-pressed={!soundOn}
            aria-label={soundOn ? "Silenciar video del hero" : "Activar sonido del hero"}
            title={soundOn ? "Silenciar" : "Activar sonido"}
            className="absolute bottom-[clamp(24px,4vw,52px)] right-[clamp(20px,3.5vw,56px)] z-20 inline-flex h-9 items-center gap-1.5 rounded-full border border-[#F4F2ED]/25 bg-[#111315]/50 px-3 font-mono text-[10px] uppercase tracking-wider text-[#F4F2ED]/90 backdrop-blur-md transition-[background-color,border-color,opacity] duration-200 hover:border-[#F4F2ED]/45 hover:bg-[#111315]/75"
          >
            {soundOn ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                <path d="M19 5a9 9 0 0 1 0 14" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="22" y1="9" x2="16" y2="15" />
                <line x1="16" y1="9" x2="22" y2="15" />
              </svg>
            )}
            <span className="hidden sm:inline">{soundOn ? "Silenciar" : "Sonido"}</span>
          </button>
        ) : null}
      </section>
    </>
  );
}
