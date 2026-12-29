"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  FAQS,
  LAB_IDENTITY,
  PLANS,
  SAVINGS_COMPETITORS,
  SCOPE_AGREEMENT_POINTS,
  SITE_CONFIG,
  VAULT_STYLES,
  ZENTRELAB_COMPARE_PLANS,
  formatClp,
  getContrastInk,
  type LabPillarId,
  type PlanId,
} from "@/config/oferta";
import { MediaSlot, type ReelFrameInfo, type ReelSeekRequest } from "@/components/MediaSlot";
import { SocialIconBar, WhatsAppIcon } from "@/components/SocialIcons";
import { NativeDrawer } from "@/components/transitions/NativeDrawer";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";
import { QualifierFlow } from "@/components/conversion/QualifierFlow";
import { FounderCountdown } from "@/components/conversion/FounderCountdown";
import { BrandPlayground } from "@/components/conversion/BrandPlayground";
import {
  CalBookingModal,
  getConfiguredCalUrl,
} from "@/components/conversion/CalBookingModal";
import { EmbeddedCheckoutDrawer } from "@/components/checkout/EmbeddedCheckoutDrawer";

const SYSTEM_CARDS = [
  { code: "01", title: "Atrae", text: "Google, Instagram, TikTok y campañas." },
  { code: "02", title: "Convence", text: "Diseño serio que da confianza al instante." },
  { code: "03", title: "Convierte", text: "Pagos online, agenda y filtro WhatsApp." },
  { code: "04", title: "Controla", text: "Pedidos, avisos y leads en tu panel." },
] as const;

const CASE_CARDS = [
  {
    id: "fwp-24b",
    badge: "E-commerce · Venta directa",
    title: "FWP-24B",
    summary: "Tienda enfocada en cobro directo y carga ágil en celular.",
    image: "/media/demo-fwp24b-poster.webp",
    alt: "Tienda FWP-24B construida por Zentrelab",
    cta: "Explorar tienda ↗",
    href: SITE_CONFIG.demoUrls.fwp24b,
    external: true,
  },
  {
    id: "forjax",
    badge: "Corporativo · Industrial",
    title: "FORJAX",
    summary: "Sitio sobrio B2B con servicios ordenados y filtro a WhatsApp.",
    image: "/media/demo-forjax.webp",
    alt: "Sitio industrial FORJAX en Antofagasta",
    cta: "Explorar proyecto →",
    href: "/servicios-industriales",
    external: false,
  },
] as const;

const DIFF_PILLARS = [
  { label: "Sin arriendo", detail: "Pago único por desarrollo" },
  { label: "Todo a tu nombre", detail: "Dominio y cuentas tuyas" },
  { label: "Rápida en móvil", detail: "Pensada para celular" },
  { label: "MP o Webpay", detail: "Según tu afiliación" },
] as const;

const PLAN_SHORT_LABELS: Record<PlanId, string> = {
  base: "Pack Base",
  pro: "Embudo Pro ★",
  masivo: "Gran Escala",
};

const MOBILE_PLAN_COPY: Record<
  PlanId,
  { subtitle: string; features: readonly string[]; ctaLabel: string }
> = {
  base: {
    subtitle: "Tu negocio listo para vender online.",
    features: [
      "Diseño a medida, rápido en celular",
      "1–15 productos distintos (ventas ilimitadas)",
      "Pagos online integrados en tu web",
      "Correos automáticos y panel Mini-CRM",
    ],
    ctaLabel: "Reservar Pack Base",
  },
  pro: {
    subtitle: "Capta, filtra y cierra clientes en automático.",
    features: [
      "Todo lo del Pack Base",
      "2 landings para Meta, TikTok y Google",
      "Bot + pre-filtro WhatsApp/IG al Mini-CRM",
      "Agenda online de reuniones o reservas",
    ],
    ctaLabel: "Elegir Embudo Pro",
  },
  masivo: {
    subtitle: "Plataforma a medida para grandes catálogos y equipos.",
    features: [
      "Todo lo de Embudo Pro",
      "Hasta 300 productos o múltiples áreas",
      "Cotizaciones filtradas y flujos a medida",
      "Integraciones externas y respuestas automáticas",
    ],
    ctaLabel: "Evaluar mi proyecto",
  },
};

const MOBILE_SPY_SECTIONS = [
  { id: "m-sistema", label: "Sistema" },
  { id: "m-casos", label: "Casos" },
  { id: "m-planes", label: "Planes" },
  { id: "m-estilos", label: "Estilos" },
  { id: "m-ahorro", label: "Ahorro" },
  { id: "m-calificador", label: "Filtro" },
  { id: "m-reserva", label: "Reserva" },
] as const;

function PillarIcon({ id }: { id: LabPillarId }) {
  return (
    <span
      className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#111315] bg-[#111315]"
      aria-hidden="true"
    >
      {id === "eficiencia" && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter">
          <path d="M4 5v14h16" stroke="#F4F2ED" />
          <path d="M7 9l4 4 3-2 4 3" stroke="#D94E1F" />
          <path d="M18 14h2v2" stroke="#D94E1F" />
          <rect x="6" y="15" width="2.5" height="2.5" fill="#F4F2ED" stroke="none" />
          <rect x="11" y="16" width="8" height="1.5" fill="#D94E1F" stroke="none" />
        </svg>
      )}
      {id === "velocidad" && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter">
          <rect x="5" y="3" width="14" height="18" stroke="#F4F2ED" />
          <path d="M10 18h4" stroke="#F4F2ED" />
          <path d="M13 6l-4 6h3.5L11 16l4-6h-3.5L13 6z" fill="#D94E1F" stroke="#D94E1F" strokeWidth="0.75" />
        </svg>
      )}
      {id === "automatizacion" && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter">
          <path d="M6 12h4M14 12h4M12 6v4M12 14v4" stroke="#F4F2ED" />
          <rect x="3" y="10" width="4" height="4" stroke="#F4F2ED" />
          <rect x="17" y="10" width="4" height="4" stroke="#F4F2ED" />
          <rect x="10" y="3" width="4" height="4" stroke="#F4F2ED" />
          <rect x="10" y="17" width="4" height="4" stroke="#F4F2ED" />
          <rect x="9.5" y="9.5" width="5" height="5" fill="#D94E1F" stroke="#D94E1F" strokeWidth="0.5" />
        </svg>
      )}
      {id === "autonomia" && (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter">
          <path d="M12 3L5 6v6c0 4.5 3 7.8 7 9 4-1.2 7-4.5 7-9V6l-7-3z" stroke="#F4F2ED" />
          <circle cx="12" cy="10.5" r="2" stroke="#D94E1F" />
          <path d="M12 12.5V16M12 14.5h2" stroke="#D94E1F" />
        </svg>
      )}
    </span>
  );
}

export function MobilePreviewClient({
  embeddedLive = false,
}: {
  embeddedLive?: boolean;
}) {
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const heroUserMutedRef = useRef(false);
  const heroPastRef = useRef(false);
  const [heroVideoFailed, setHeroVideoFailed] = useState(false);
  const [heroSoundOn, setHeroSoundOn] = useState(false);
  const [activeReelStep, setActiveReelStep] = useState<0 | 1 | 2 | 3>(0);
  const [seekStepRequest, setSeekStepRequest] = useState<ReelSeekRequest | null>(null);
  const mStepBarRefs = useRef<Array<HTMLSpanElement | null>>([null, null, null, null]);
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>("pro");

  const handleReelFrame = useCallback((info: ReelFrameInfo) => {
    for (let i = 0; i < 4; i++) {
      const el = mStepBarRefs.current[i];
      if (!el) continue;
      if (i < info.step) {
        el.style.transform = "scaleX(1)";
        el.style.opacity = "0.4";
      } else if (i === info.step) {
        el.style.transform = `scaleX(${info.stepProgress.toFixed(4)})`;
        el.style.opacity = "1";
      } else {
        el.style.transform = "scaleX(0)";
        el.style.opacity = "0";
      }
    }
  }, []);
  const [selectedStyleId, setSelectedStyleId] = useState<string>(VAULT_STYLES[0].id);
  const [comparePlanId, setComparePlanId] = useState<"base" | "pro">("pro");
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId | null>(null);
  const [qualifierSummary, setQualifierSummary] = useState("");
  const [manifestoOpen, setManifestoOpen] = useState(false);
  const [calModalOpen, setCalModalOpen] = useState(false);
  const [showDock, setShowDock] = useState(false);
  const [activeMobileSection, setActiveMobileSection] = useState<string>("");
  const activeMobileSectionRef = useRef<string>("");

  const calUrl = getConfiguredCalUrl();
  const activePlan = PLANS.find((p) => p.id === selectedPlanId) ?? PLANS[1];
  const activeMobilePlanCopy = MOBILE_PLAN_COPY[activePlan.id];
  const activeStyle = VAULT_STYLES.find((s) => s.id === selectedStyleId) ?? VAULT_STYLES[0];
  const [bgHex, surfaceHex, accentHex, inkHex] = activeStyle.swatches;
  const previewText = getContrastInk(bgHex);
  const darkPreview = previewText === "#F4F2ED";
  const previewMuted = darkPreview ? "rgba(244,242,237,0.72)" : "rgba(17,19,21,0.65)";
  const previewBorder = darkPreview ? "rgba(244,242,237,0.18)" : "rgba(17,19,21,0.14)";
  const surfaceText = getContrastInk(surfaceHex);
  const surfaceBorder =
    surfaceText === "#F4F2ED" ? "rgba(244,242,237,0.22)" : "rgba(17,19,21,0.16)";
  const accentText = getContrastInk(accentHex);
  const activeMotionClass =
    activeStyle.motionKind === "glitch" ? "style-anim-glitch" : "style-anim-morph";

  const comparePlan =
    ZENTRELAB_COMPARE_PLANS.find((p) => p.id === comparePlanId) ?? ZENTRELAB_COMPARE_PLANS[1];
  const shopify2y =
    SAVINGS_COMPETITORS[0].year1Clp + SAVINGS_COMPETITORS[0].year2ExtraClp;
  const agency2y =
    SAVINGS_COMPETITORS[1].year1Clp + SAVINGS_COMPETITORS[1].year2ExtraClp;
  const maxBarCost = Math.max(comparePlan.oneTimeClp, shopify2y, agency2y, 1);
  const maxSaving2y = Math.max(shopify2y, agency2y) - comparePlan.oneTimeClp;

  const openPlan = (planId: PlanId, summary = "") => {
    setDrawerPlanId(planId);
    setQualifierSummary(summary);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = heroVideoRef.current;

    const playWithAudioPreference = () => {
      if (!video) return;
      if (mq.matches) {
        video.pause();
        video.muted = true;
        setHeroSoundOn(false);
        return;
      }
      const wantAudio = !heroUserMutedRef.current && !heroPastRef.current;
      video.muted = !wantAudio;
      video.volume = wantAudio ? 1 : 0;
      video.play().then(
        () => setHeroSoundOn(wantAudio && !video.muted),
        () => {
          video.muted = true;
          video.volume = 0;
          setHeroSoundOn(false);
          video.play().catch(() => {});
        }
      );
    };

    const unlockMobileHeroAudio = () => {
      if (!video || mq.matches || heroUserMutedRef.current || heroPastRef.current) return;
      if (video.muted) {
        video.muted = false;
        video.volume = 1;
        video.play().then(
          () => setHeroSoundOn(true),
          () => {
            video.muted = true;
            video.volume = 0;
          }
        );
      }
    };

    playWithAudioPreference();
    mq.addEventListener("change", playWithAudioPreference);
    window.addEventListener("pointerdown", unlockMobileHeroAudio, { once: true, passive: true });
    window.addEventListener("touchstart", unlockMobileHeroAudio, { once: true, passive: true });
    return () => {
      mq.removeEventListener("change", playWithAudioPreference);
      window.removeEventListener("pointerdown", unlockMobileHeroAudio);
      window.removeEventListener("touchstart", unlockMobileHeroAudio);
    };
  }, [heroVideoFailed]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const next = y > 320;
      setShowDock((prev) => (prev === next ? prev : next));
      const nextPastHero = y > 460;
      if (nextPastHero !== heroPastRef.current) {
        heroPastRef.current = nextPastHero;
        const video = heroVideoRef.current;
        if (video) {
          if (nextPastHero) {
            video.muted = true;
            video.volume = 0;
            setHeroSoundOn(false);
          } else if (!heroUserMutedRef.current) {
            video.muted = false;
            video.volume = 1;
            video.play().then(
              () => setHeroSoundOn(true),
              () => {
                video.muted = true;
                video.volume = 0;
                setHeroSoundOn(false);
              }
            );
          }
        }
      }

      let nextSec = "";
      if (y > 260) {
        const nearBottom =
          y + window.innerHeight >= document.documentElement.scrollHeight - 72;
        if (nearBottom) {
          nextSec = "m-reserva";
        } else {
          const anchorY = Math.max(100, Math.round(window.innerHeight * 0.32));
          for (const sec of MOBILE_SPY_SECTIONS) {
            const el = document.getElementById(sec.id);
            if (!el) continue;
            const r = el.getBoundingClientRect();
            if (r.top <= anchorY && r.bottom > anchorY) {
              nextSec = sec.id;
              break;
            }
          }
        }
      }
      if (nextSec !== activeMobileSectionRef.current) {
        activeMobileSectionRef.current = nextSec;
        setActiveMobileSection(nextSec);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleHeroMute = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const video = heroVideoRef.current;
    const nextAudio = video ? video.muted : !heroSoundOn;
    heroUserMutedRef.current = !nextAudio;
    if (!video) {
      setHeroSoundOn(false);
      return;
    }
    if (nextAudio) {
      video.muted = false;
      video.volume = 1;
      video.play().then(
        () => setHeroSoundOn(true),
        () => {
          video.muted = true;
          video.volume = 0;
          setHeroSoundOn(false);
        }
      );
    } else {
      video.muted = true;
      video.volume = 0;
      setHeroSoundOn(false);
    }
  };

  return (
    <div
      className={
        embeddedLive
          ? "min-h-screen w-full overflow-x-clip bg-[#F4F2ED] font-jakarta text-[#111315]"
          : "min-h-screen overflow-x-clip bg-[#EAE6DC] font-jakarta text-[#111315] sm:py-4"
      }
    >
      {/* Aviso discreto solo en escritorio */}
      {!embeddedLive ? (
        <div className="mx-auto mb-3 hidden max-w-[430px] items-center justify-between gap-2 rounded-full border border-[#CFC9BC] bg-[#F4F2ED] px-4 py-2 text-[11px] text-[#111315]/75 sm:flex">
          <span className="truncate font-mono">
            Vista previa móvil · Abre DevTools (F12) o tu celular
          </span>
          <Link
            href="/"
            className="shrink-0 font-mono font-semibold uppercase tracking-wider text-[#D94E1F] hover:underline"
          >
            Ver /
          </Link>
        </div>
      ) : null}

      {/* Marco tipo app: edge-to-edge en live o <640px; max 430px centrado en /m-preview desktop */}
      <div
        className={
          embeddedLive
            ? "relative min-h-screen w-full overflow-x-clip bg-[#F4F2ED] pb-32"
            : "relative mx-auto min-h-screen w-full max-w-[430px] overflow-x-clip bg-[#F4F2ED] pb-32 sm:rounded-[32px] sm:border sm:border-[#CFC9BC] sm:shadow-[0_24px_70px_rgba(17,19,21,0.16)]"
        }
      >
        {/* Header compacto sticky */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-[#DCD8CE] bg-[#F4F2ED]/95 px-4 backdrop-blur-md">
          <a
            href="#m-top"
            className="inline-flex min-w-0 shrink-0 items-center gap-2 font-bricolage text-lg font-bold tracking-[-0.03em] text-[#111315]"
          >
            <span
              className="relative flex h-2 w-2 shrink-0 items-center justify-center"
              aria-hidden="true"
            >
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
            <span
              data-m-active-section={activeMobileSection || "hero"}
              className={`border-l border-[#CFC9BC] pl-2 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                activeMobileSection ? "text-[#D94E1F]" : "font-medium text-[#111315]/60"
              }`}
            >
              {MOBILE_SPY_SECTIONS.find((s) => s.id === activeMobileSection)?.label ?? "Chile"}
            </span>
          </a>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setManifestoOpen(true)}
              className="inline-flex min-h-[36px] items-center rounded-full border border-[#CFC9BC] bg-white px-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111315] transition-colors active:bg-[#EAE6DC]"
            >
              Manifiesto
            </button>
            <a
              href="#m-planes"
              data-m-header-planes-active={activeMobileSection === "m-planes" ? "true" : "false"}
              className={`inline-flex min-h-[36px] items-center rounded-full bg-[#D94E1F] px-3.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white transition-[background-color,box-shadow] active:bg-[#B83E16] ${
                activeMobileSection === "m-planes"
                  ? "ring-2 ring-[#111315] ring-offset-1 ring-offset-[#F4F2ED]"
                  : ""
              }`}
            >
              Planes
            </a>
          </div>
        </header>

        <main className="space-y-8">
          {/* HERO APP */}
          <section
            id="m-top"
            className="relative flex min-h-[82svh] flex-col justify-end overflow-hidden bg-[#111315] px-5 pb-7 pt-16 text-[#F4F2ED]"
          >
            {heroVideoFailed ? (
              <img
                src="/media/hero-main-poster.webp"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <video
                ref={heroVideoRef}
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
                preload="metadata"
                poster="/media/hero-main-poster.webp"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover contrast-[1.06] saturate-[0.95]"
              >
                <source
                  src="/media/hero-main.mp4"
                  type="video/mp4"
                  onError={() => setHeroVideoFailed(true)}
                />
              </video>
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111315] via-[#111315]/75 to-[#111315]/25"
            />

            {!heroVideoFailed ? (
              <button
                type="button"
                data-hero-mute
                onClick={toggleHeroMute}
                aria-pressed={!heroSoundOn}
                aria-label={heroSoundOn ? "Silenciar video del hero" : "Activar sonido del hero"}
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#111315]/55 text-white/90 backdrop-blur-md transition-colors active:bg-[#111315]/80"
              >
                {heroSoundOn ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                    <path d="M19 5a9 9 0 0 1 0 14" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <line x1="22" y1="9" x2="16" y2="15" />
                    <line x1="16" y1="9" x2="22" y2="15" />
                  </svg>
                )}
              </button>
            ) : null}

            <div className="relative z-10 space-y-4">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-[#111315]/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.09em] text-white/90 backdrop-blur-sm">
                Estudio web · Remoto
              </span>

              <h1 className="font-bricolage text-[36px] font-bold leading-[0.98] tracking-[-0.03em] text-white">
                Páginas web hechas para <span className="text-[#FF6F3C]">vender.</span>
              </h1>

              <p className="max-w-[34ch] text-[15px] leading-snug text-white/90">
                Web rápida, pagos integrados, Mini-CRM y agenda. Pago único, 100% a tu nombre.
              </p>

              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {["Sin arriendo", "Pago único", "100% tuya"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 backdrop-blur-sm"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href="#m-planes"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#D94E1F] px-5 text-sm font-semibold text-white transition-transform active:scale-[0.99] motion-reduce:transform-none"
                >
                  Ver planes Fundador →
                </a>
                <a
                  href="#m-casos"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/35 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-colors active:bg-white/20"
                >
                  Proyectos reales
                </a>
              </div>
            </div>
          </section>

          {/* 01 · ASÍ FUNCIONA (avance automático 01–04) */}
          <section id="m-sistema" className="scroll-mt-16 px-4">
            <div className="mb-3 flex items-end justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D94E1F]">
                  01 · Sistema
                </p>
                <h2 className="mt-0.5 font-bricolage text-2xl font-bold leading-tight tracking-tight">
                  Tu web en movimiento.
                </h2>
              </div>
              <span
                data-m-sistema-counter
                className="font-mono text-[11px] font-semibold tabular-nums text-[#D94E1F]"
              >
                {SYSTEM_CARDS[activeReelStep].code} / 04
              </span>
            </div>

            <MediaSlot
              id="about-lab-dynamic"
              preferSoundOn
              onReelStepChange={setActiveReelStep}
              onReelFrame={handleReelFrame}
              seekStepRequest={seekStepRequest}
              className="overflow-hidden rounded-2xl border-[#111315]"
            />

            <div
              data-m-sistema-auto="true"
              data-active-step={SYSTEM_CARDS[activeReelStep].code}
              className="mt-3 overflow-hidden rounded-2xl border border-[#111315] bg-[#111315] text-[#F4F2ED]"
            >
              <div
                role="tablist"
                aria-label="Etapas del sistema Zentrelab"
                className="grid grid-cols-4 divide-x divide-white/10 border-b border-white/10"
              >
                {SYSTEM_CARDS.map((card, idx) => {
                  const isActive = idx === activeReelStep;
                  return (
                    <button
                      key={card.code}
                      type="button"
                      role="tab"
                      data-m-step={card.code}
                      aria-selected={isActive}
                      onClick={() => {
                        const s = idx as 0 | 1 | 2 | 3;
                        setActiveReelStep(s);
                        setSeekStepRequest((prev) => ({ step: s, seq: (prev?.seq ?? 0) + 1 }));
                      }}
                      className={`relative flex flex-col items-start px-2 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-[#D94E1F]/20 text-white"
                          : "bg-transparent text-white/55"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-white/10"
                      >
                        <span
                          ref={(el) => {
                            mStepBarRefs.current[idx] = el;
                          }}
                          style={{
                            transform: idx < activeReelStep ? "scaleX(1)" : "scaleX(0)",
                            opacity: idx < activeReelStep ? 0.4 : idx === activeReelStep ? 1 : 0,
                          }}
                          className="block h-full w-full origin-left bg-[#D94E1F] will-change-transform motion-reduce:hidden"
                        />
                      </span>
                      <span
                        className={`font-mono text-[9px] font-semibold uppercase tracking-wider ${
                          isActive ? "text-[#FF8A5C]" : "text-white/45"
                        }`}
                      >
                        {card.code}
                      </span>
                      <span className="mt-0.5 truncate font-bricolage text-[11px] font-bold leading-tight">
                        {card.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid px-4 py-3.5">
                {SYSTEM_CARDS.map((card, idx) => {
                  const isActive = idx === activeReelStep;
                  return (
                    <div
                      key={card.code}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none ${
                        isActive
                          ? "pointer-events-auto translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-1.5 opacity-0"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FF8A5C]">
                          {card.code} — {card.title}
                        </span>
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#D94E1F]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1.5 text-[13px] leading-snug text-white/85">
                        {card.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 02 · CASOS REALES (swipe horizontal) */}
          <section id="m-casos" className="scroll-mt-16 px-4">
            <div className="mb-3 flex items-end justify-between gap-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D94E1F]">
                  02 · En producción
                </p>
                <h2 className="mt-0.5 font-bricolage text-2xl font-bold leading-tight tracking-tight">
                  Proyectos reales.
                </h2>
              </div>
              <span className="font-mono text-[10px] text-[#111315]/55">Desliza →</span>
            </div>

            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1">
              {CASE_CARDS.map((item) => (
                <article
                  key={item.id}
                  className="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#CFC9BC] bg-white"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE6DC]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#111315]/85 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-white">
                      {item.badge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div>
                      <h3 className="font-bricolage text-xl font-bold text-[#111315]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-snug text-[#111315]/70">
                        {item.summary}
                      </p>
                    </div>
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#111315] px-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F4F2ED]"
                      >
                        {item.cta}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#111315] px-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111315]"
                      >
                        {item.cta}
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 03 · PLANES FUNDADOR (1 solo plan visible a la vez) */}
          <section id="m-planes" className="scroll-mt-16 px-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D94E1F]">
              03 · Planes Fundador
            </p>
            <h2 className="mt-0.5 font-bricolage text-2xl font-bold leading-tight tracking-tight">
              Elige la solución para tu negocio.
            </h2>

            {/* Control segmentado */}
            <div
              role="tablist"
              aria-label="Seleccionar plan Fundador"
              className="mt-3 grid grid-cols-3 gap-1 rounded-2xl border border-[#CFC9BC] bg-[#EAE6DC] p-1"
            >
              {PLANS.map((plan) => {
                const active = plan.id === activePlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-m-plan-tab={plan.id}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`min-h-[42px] rounded-xl px-1.5 font-mono text-[10px] font-semibold leading-tight transition-colors ${
                      active
                        ? "bg-[#111315] text-[#F4F2ED]"
                        : "text-[#111315]/75 active:bg-white/60"
                    }`}
                  >
                    {PLAN_SHORT_LABELS[plan.id]}
                  </button>
                );
              })}
            </div>

            {/* Tarjeta única compacta y clara */}
            <article
              data-m-plan-card={activePlan.id}
              className={`mt-3 rounded-2xl border p-4 ${
                activePlan.anchorRole
                  ? "border-[#111315] bg-[#111315] text-[#F4F2ED]"
                  : "border-[#CFC9BC] bg-white text-[#111315]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[10px] uppercase tracking-wider ${
                    activePlan.anchorRole ? "text-white/65" : "text-[#111315]/60"
                  }`}
                >
                  Entrega {activePlan.deliveryEstimate}
                </span>
                {activePlan.badge ? (
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider ${
                      activePlan.featured
                        ? "bg-[#D94E1F] text-white"
                        : "border border-white/30 bg-white/10 text-[#F4F2ED]"
                    }`}
                  >
                    {activePlan.badge}
                  </span>
                ) : null}
              </div>

              <h3 className="mt-2 font-bricolage text-2xl font-bold leading-tight">
                {activePlan.name}
              </h3>
              <p
                className={`mt-0.5 text-[13px] leading-snug ${
                  activePlan.anchorRole ? "text-white/80" : "text-[#111315]/75"
                }`}
              >
                {activeMobilePlanCopy.subtitle}
              </p>

              <div
                className={`my-3.5 border-y py-3 ${
                  activePlan.anchorRole ? "border-white/15" : "border-[#EAE6DC]"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <p className="font-mono text-2xl font-bold tracking-tight">
                    {activePlan.pricePrefix ?? ""}
                    {formatClp(activePlan.founderPriceClp)}
                  </p>
                  <p
                    className={`font-mono text-[11px] line-through ${
                      activePlan.anchorRole ? "text-white/45" : "text-[#111315]/45"
                    }`}
                  >
                    Original {formatClp(activePlan.listPriceClp, activePlan.listPlus)}
                  </p>
                </div>
                <p
                  className={`mt-1 font-mono text-[10.5px] font-semibold ${
                    activePlan.anchorRole ? "text-[#FF8A5C]" : "text-[#D94E1F]"
                  }`}
                >
                  Cupo Fundador · IVA incl. · {activePlan.depositLabel}
                </p>
              </div>

              <ul className="space-y-2 text-[13px] leading-snug">
                {activeMobilePlanCopy.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span aria-hidden="true" className="font-mono font-bold text-[#D94E1F]">
                      →
                    </span>
                    <span
                      className={activePlan.anchorRole ? "text-white/90" : "text-[#111315]/85"}
                    >
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <FounderCountdown
                variant="mobile"
                dark={Boolean(activePlan.anchorRole)}
                className="mt-3.5"
              />

              <button
                type="button"
                onClick={() => openPlan(activePlan.id, `Vista móvil (${activePlan.name})`)}
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#D94E1F] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-transform active:scale-[0.99] motion-reduce:transform-none"
              >
                {activeMobilePlanCopy.ctaLabel} →
              </button>
            </article>

            <details className="mt-3 rounded-2xl border border-[#CFC9BC] bg-[#EAE6DC]/60 px-4 py-3">
              <summary className="flex min-h-[32px] cursor-pointer list-none items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111315]/80">
                <span>Condiciones y mantención opcional</span>
                <span aria-hidden="true" className="text-[#D94E1F]">+</span>
              </summary>
              <div className="mt-2.5 space-y-1.5 border-t border-[#CFC9BC] pt-2.5 text-xs leading-relaxed text-[#111315]/75">
                {SCOPE_AGREEMENT_POINTS.map((pt) => (
                  <p key={pt}>✓ {pt}</p>
                ))}
                <p className="pt-1 font-mono text-[10.5px] text-[#111315]/60">
                  Plazos corren al recibir tu material · Pasarela, dominio y servicios externos a tu nombre.
                </p>
              </div>
            </details>
          </section>

          {/* 04 · ESTILOS Y RUBROS */}
          <section id="m-estilos" className="scroll-mt-16 px-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D94E1F]">
              04 · Identidad
            </p>
            <h2 className="mt-0.5 font-bricolage text-2xl font-bold leading-tight tracking-tight">
              Tu marca, sin plantillas.
            </h2>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {VAULT_STYLES.map((style) => {
                const selected = style.id === activeStyle.id;
                const chipAnim =
                  style.motionKind === "glitch" ? "style-anim-glitch" : "style-anim-morph";
                return (
                  <button
                    key={style.id}
                    type="button"
                    aria-pressed={selected}
                    data-m-style={style.id}
                    onClick={() => setSelectedStyleId(style.id)}
                    className={`flex min-h-[68px] flex-col justify-between gap-1.5 rounded-xl border p-2.5 text-left transition-colors ${
                      selected
                        ? "border-[#111315] border-t-2 border-t-[#D94E1F] bg-[#111315] text-[#F4F2ED]"
                        : "border-[#CFC9BC] bg-white text-[#111315]"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-1">
                      <span
                        key={selected ? `${style.id}-chip-on` : `${style.id}-chip-off`}
                        style={
                          selected ? { fontFamily: `${style.fontVar}, sans-serif` } : undefined
                        }
                        className={`truncate text-[12px] font-bold leading-tight ${
                          selected ? chipAnim : "font-bricolage"
                        }`}
                      >
                        {style.name}
                      </span>
                      <span className="flex shrink-0 gap-0.5" aria-hidden="true">
                        {style.swatches.map((hex) => (
                          <span
                            key={hex}
                            className={`h-2.5 w-2.5 rounded-full border ${
                              selected ? "border-white/30" : "border-black/15"
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                    </div>
                    <span
                      className={`truncate font-mono text-[9px] uppercase tracking-wider ${
                        selected ? "text-[#FF8A5C]" : "text-[#D94E1F]"
                      }`}
                    >
                      {style.fontLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              data-m-style-preview
              style={{
                backgroundColor: bgHex,
                color: previewText,
                borderColor: previewBorder,
              }}
              className="mt-2.5 overflow-hidden rounded-2xl border p-4 transition-colors duration-300 motion-reduce:transition-none"
            >
              <p
                className="truncate font-mono text-[9.5px] uppercase tracking-wider"
                style={{ color: previewMuted }}
              >
                {activeStyle.name} · {activeStyle.fontLabel}
              </p>
              <p
                key={activeStyle.id}
                style={{ fontFamily: `${activeStyle.fontVar}, sans-serif` }}
                className={`mt-1 text-lg font-bold leading-tight ${activeMotionClass}`}
              >
                Identidad propia, lista para vender.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span
                  key={`${activeStyle.id}-m-surface`}
                  data-m-style-btn="surface"
                  style={{
                    backgroundColor: surfaceHex,
                    color: surfaceText,
                    borderColor: surfaceBorder,
                    fontFamily: `${activeStyle.fontVar}, sans-serif`,
                  }}
                  className={`inline-flex min-h-[32px] items-center rounded-full border px-3 text-[10px] font-semibold uppercase ${activeMotionClass}`}
                >
                  Superficie
                </span>
                <span
                  key={`${activeStyle.id}-m-accent`}
                  data-m-style-btn="accent"
                  style={{
                    backgroundColor: accentHex,
                    color: accentText,
                    fontFamily: `${activeStyle.fontVar}, sans-serif`,
                  }}
                  className={`inline-flex min-h-[32px] items-center rounded-full px-3.5 text-[11px] font-semibold ${activeMotionClass}`}
                >
                  Acción →
                </span>
                <span
                  aria-hidden="true"
                  className="ml-auto h-5 w-5 rounded-full border border-black/15"
                  style={{ backgroundColor: inkHex }}
                />
              </div>
            </div>

            {/* Mini-juego interactivo: crea tu propia marca (10 tipografías + colores) */}
            <BrandPlayground
              variant="mobile"
              onApplyStyle={(planId, summary) => openPlan(planId, summary)}
            />

            {/* Acceso directo a página dedicada de ejemplos por rubro */}
            <Link
              href="/rubros"
              className="mt-4 flex min-h-[48px] items-center justify-between gap-3 rounded-2xl border border-[#111315] bg-[#111315] px-4 py-3 text-[#F4F2ED] active:bg-[#D94E1F]"
            >
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#FF8A5C]">
                  Tiendas · Empresas
                </p>
                <p className="font-bricolage text-sm font-bold leading-tight">
                  Ver ejemplos en movimiento por rubro
                </p>
              </div>
              <span aria-hidden="true" className="font-mono text-sm text-[#FF8A5C]">
                →
              </span>
            </Link>
          </section>

          {/* 05 · DIFERENCIADORES Y AHORRO */}
          <section id="m-ahorro" className="scroll-mt-16 px-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D94E1F]">
              05 · Ahorro real
            </p>
            <h2 className="mt-0.5 font-bricolage text-2xl font-bold leading-tight tracking-tight">
              Inversión, no arriendo.
            </h2>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {DIFF_PILLARS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#CFC9BC] bg-white p-3.5"
                >
                  <p className="font-bricolage text-sm font-bold text-[#111315]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#111315]/65">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-2xl border border-[#111315] bg-[#111315] p-4 text-[#F4F2ED]">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF8A5C]">
                  Estimado a 2 años
                </p>
                <div className="inline-flex rounded-full bg-white/10 p-0.5 font-mono text-[10px]">
                  {ZENTRELAB_COMPARE_PLANS.map((cp) => (
                    <button
                      key={cp.id}
                      type="button"
                      onClick={() => setComparePlanId(cp.id)}
                      className={`min-h-[30px] rounded-full px-2.5 font-semibold transition-colors ${
                        cp.id === comparePlan.id
                          ? "bg-[#D94E1F] text-white"
                          : "text-white/70"
                      }`}
                    >
                      {cp.id === "base" ? "Base" : "Pro"}
                    </button>
                  ))}
                </div>
              </div>

              <p className="mt-2 font-bricolage text-2xl font-bold leading-tight">
                Ahorras hasta {formatClp(maxSaving2y)}
              </p>

              <div className="mt-3 space-y-2.5 font-mono text-[11px]">
                <div>
                  <div className="mb-1 flex justify-between">
                    <span className="text-white">Zentrelab ({comparePlan.name})</span>
                    <strong className="text-[#FF8A5C]">{formatClp(comparePlan.oneTimeClp)}</strong>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-[#D94E1F]"
                      style={{
                        width: `${Math.max(12, Math.round((comparePlan.oneTimeClp / maxBarCost) * 100))}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-white/75">
                    <span>Shopify / Jumpseller</span>
                    <span>{formatClp(shopify2y)}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-white/45"
                      style={{
                        width: `${Math.round((shopify2y / maxBarCost) * 100)}%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-white/75">
                    <span>Agencia mensual</span>
                    <span>{formatClp(agency2y)}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                    <div
                      className="h-full rounded-full bg-white/30"
                      style={{
                        width: `${Math.round((agency2y / maxBarCost) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-3 text-[10px] leading-snug text-white/55">
                Referencial. Dominio, pasarela e infraestructura externa corren a tu nombre.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setManifestoOpen(true)}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#111315] bg-transparent px-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111315]"
            >
              Ver Manifiesto y 4 pilares →
            </button>
          </section>

          {/* 06 · RECOMENDADOR Y FAQS */}
          <section id="m-calificador" className="scroll-mt-16 px-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D94E1F]">
              06 · ¿Cuál te sirve?
            </p>
            <h2 className="mb-3 mt-0.5 font-bricolage text-2xl font-bold leading-tight tracking-tight">
              Descúbrelo en 3 toques.
            </h2>

            <QualifierFlow
              theme="mineral"
              onSelectPlan={(planId, summary) => openPlan(planId, summary)}
            />

            <div id="m-faqs" className="mt-6 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D94E1F]">
                Preguntas frecuentes
              </p>
              <div className="divide-y divide-[#DCD8CE] overflow-hidden rounded-2xl border border-[#CFC9BC] bg-white">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group px-4 py-3">
                    <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between gap-3 text-left font-bricolage text-[15px] font-bold leading-snug">
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 font-mono text-lg text-[#D94E1F] transition-transform group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-2 pb-1 text-justify text-xs leading-relaxed text-[#111315]/75">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* 07 · CIERRE COMERCIAL */}
          <section id="m-reserva" className="scroll-mt-16 px-4">
            <div className="rounded-2xl bg-[#111315] p-6 text-center text-[#F4F2ED]">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#FF8A5C]">
                07 · Siguiente paso
              </span>
              <h2 className="mt-2 font-bricolage text-3xl font-bold leading-[1.02] tracking-tight">
                Construyamos tu web.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                Agenda 15 min o reserva con 50%. Saldo al aprobar.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => openPlan("pro", "Cierre vista móvil")}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#D94E1F] px-5 text-sm font-semibold text-white"
                >
                  Quiero mi web →
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (calUrl) {
                      setCalModalOpen(true);
                    } else {
                      openPlan("pro", "Evaluación 15 min (m-preview)");
                    }
                  }}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/35 px-5 text-sm font-semibold text-white"
                >
                  Agendar 15 min →
                </button>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                <CopyToClipboard
                  value={SITE_CONFIG.publicContactEmail}
                  label="Copiar correo"
                  className="rounded-full border border-white/20 px-4 font-mono text-[10px] uppercase tracking-wider text-white/80"
                />
              </div>
              <div className="mt-4 flex justify-center">
                <SocialIconBar variant="mobile" waPlan="Cierre Movil" />
              </div>
            </div>
          </section>
        </main>

        {/* Bottom App Dock flotante */}
        <nav
          aria-label="Accesos rápidos móviles"
          className={`fixed bottom-3 left-1/2 z-40 flex w-[calc(100%-24px)] ${
            embeddedLive ? "max-w-[440px]" : "max-w-[406px]"
          } -translate-x-1/2 items-center justify-between gap-1 rounded-full border border-white/15 bg-[#111315]/95 p-1.5 text-[#F4F2ED] shadow-[0_14px_34px_rgba(17,19,21,0.35)] backdrop-blur-md transition-[opacity,transform] duration-300 motion-reduce:transition-none ${
            showDock
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-4 opacity-0"
          }`}
        >
          <a
            href="#m-planes"
            data-m-dock-active={activeMobileSection === "m-planes" ? "true" : "false"}
            aria-current={activeMobileSection === "m-planes" ? "location" : undefined}
            className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-full font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
              activeMobileSection === "m-planes"
                ? "bg-white/15 text-[#FF8A5C]"
                : "text-white/85 active:bg-white/10"
            }`}
          >
            {activeMobileSection === "m-planes" ? (
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#D94E1F]" />
            ) : null}
            <span>Planes</span>
          </a>
          <a
            href="#m-calificador"
            data-m-dock-active={activeMobileSection === "m-calificador" ? "true" : "false"}
            aria-current={activeMobileSection === "m-calificador" ? "location" : undefined}
            className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-1 rounded-full font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
              activeMobileSection === "m-calificador"
                ? "bg-white/15 text-[#FF8A5C]"
                : "text-white/85 active:bg-white/10"
            }`}
          >
            {activeMobileSection === "m-calificador" ? (
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#D94E1F]" />
            ) : null}
            <span>Filtro</span>
          </a>
          <button
            type="button"
            onClick={() => openPlan("pro", "Dock móvil")}
            className={`inline-flex min-h-[40px] flex-[1.2] items-center justify-center rounded-full bg-[#D94E1F] px-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-white transition-shadow ${
              activeMobileSection === "m-reserva" ? "ring-2 ring-white/85" : ""
            }`}
          >
            Reservar
          </button>
          <Link
            href="/wa?src=prefiltro&plan=Preview+Movil"
            prefetch={false}
            aria-label="WhatsApp Zentrelab"
            title="WhatsApp"
            className="group/social inline-flex min-h-[40px] min-w-[44px] items-center justify-center rounded-full border-[1.5px] border-[#FF5A26] bg-[#0B0D10] text-white shadow-[0_0_12px_rgba(255,90,38,0.32)] transition-colors active:bg-[#FF5A26] active:text-[#0B0D10]"
          >
            <WhatsAppIcon className="h-[20px] w-[20px]" />
          </Link>
        </nav>
      </div>

      {/* Manifiesto con los 4 pilares y SVG inline P1 */}
      <NativeDrawer
        open={manifestoOpen}
        onClose={() => setManifestoOpen(false)}
        title="Manifiesto · Zentrelab"
        subtitle="Los cuatro pilares"
        panelClassName="bg-[#F4F2ED] text-[#111315] border-l border-[#111315]"
        headerClassName="border-b border-[#DCD8CE] bg-[#EAE6DC]"
        closeButtonClassName="border-[#111315] text-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED]"
      >
        <div className="space-y-3.5">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#CFC9BC] bg-[#111315]">
            <Image
              src="/media/about-manifesto-v2.webp"
              alt="Fundador de Zentrelab"
              fill
              sizes="(min-width: 640px) 420px, 92vw"
              className="object-cover object-[50%_20%]"
            />
          </div>
          <p
            data-m-manifesto-quote
            className="border-l-[3px] border-[#D94E1F] pl-3 text-justify font-bricolage text-[13.5px] font-medium leading-snug text-[#111315]"
          >
            “{LAB_IDENTITY.manifesto}”
          </p>
          <div data-manifesto-pillars="true" className="space-y-2">
            <h3 className="font-bricolage text-base font-bold text-[#111315]">
              Los 4 pilares · Compromiso real
            </h3>
            {LAB_IDENTITY.pillars.map((pillar) => (
              <div
                key={pillar.id}
                className="flex items-start gap-3 border border-[#CFC9BC] bg-white p-3"
              >
                <PillarIcon id={pillar.id} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <p className="font-bricolage text-sm font-bold text-[#111315]">
                      {pillar.code} · {pillar.title}
                    </p>
                    {pillar.tag ? (
                      <span className="border border-[#DCD8CE] bg-[#F4F2ED] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-wider text-[#D94E1F]">
                        {pillar.tag}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-0.5 text-xs leading-snug text-[#111315]/75">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <a
            href="#m-planes"
            onClick={() => setManifestoOpen(false)}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#D94E1F] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-white"
          >
            Ver planes →
          </a>
        </div>
      </NativeDrawer>

      <CalBookingModal
        open={calModalOpen}
        calUrl={calUrl}
        onClose={() => setCalModalOpen(false)}
        onFallbackContact={() => openPlan("pro", "Evaluación 15 min (m-preview)")}
      />

      <EmbeddedCheckoutDrawer
        open={Boolean(drawerPlanId)}
        planId={drawerPlanId}
        qualifierSummary={qualifierSummary}
        onClose={() => setDrawerPlanId(null)}
      />
    </div>
  );
}
