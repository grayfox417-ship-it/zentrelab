"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import {
  FAQS,
  PLANS,
  SCOPE_AGREEMENT_POINTS,
  SITE_CONFIG,
  VAULT_STYLES,
  getContrastInk,
  type PlanId,
} from "@/config/oferta";
import { SiteFooter } from "@/components/SiteFooter";
import { SocialIconBar, WhatsAppIcon } from "@/components/SocialIcons";
import { MediaSlot, type ReelFrameInfo, type ReelSeekRequest } from "@/components/MediaSlot";
import { ShowcaseSpokeV2 } from "@/components/ShowcaseSpokeV2";
import { AboutLabSection } from "@/components/AboutLabSection";
import { AdaptiveHeroBlend } from "@/components/transitions/AdaptiveHeroBlend";
import { CategoryHoverListing } from "@/components/transitions/CategoryHoverListing";
import {
  FeaturedWorkList,
  type FeaturedWorkItem,
} from "@/components/transitions/FeaturedWorkList";
import { RevealOnScroll } from "@/components/transitions/RevealOnScroll";
import { ScrollProgress } from "@/components/transitions/ScrollProgress";
import { ScrollUnfold } from "@/components/transitions/ScrollUnfold";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";
import { ShopifySavingsCalc } from "@/components/conversion/ShopifySavingsCalc";
import { SavingsCarousel } from "@/components/conversion/SavingsCarousel";
import { QualifierFlow } from "@/components/conversion/QualifierFlow";
import { FounderCountdown } from "@/components/conversion/FounderCountdown";
import { BrandPlayground } from "@/components/conversion/BrandPlayground";
import {
  CalBookingModal,
  getConfiguredCalUrl,
} from "@/components/conversion/CalBookingModal";
import { EmbeddedCheckoutDrawer } from "@/components/checkout/EmbeddedCheckoutDrawer";

const PLAN_PREVIEWS: Record<PlanId, string> = {
  base: "/media/savings-slide-01.webp",
  pro: "/media/savings-slide-03.webp",
  masivo: "/media/about-lab-static.webp",
};

const FEATURED_WORKS: FeaturedWorkItem[] = [
  {
    id: "fwp-24b",
    prefix: "fwp-24b",
    suffix: "DTC",
    href: SITE_CONFIG.demoUrls.fwp24b,
    imageSrc: "/media/demo-fwp24b-poster.webp",
    imageAlt: "fwp-24b tienda directa Zentrelab",
    external: true,
  },
  {
    id: "forjax",
    prefix: "FORJAX",
    suffix: "Industrial",
    href: "/servicios-industriales",
    imageSrc: "/media/demo-forjax.webp",
    imageAlt: "FORJAX servicios industriales Antofagasta",
  },
  {
    id: "tu-marca",
    prefix: "Tu marca",
    suffix: "Próximo",
    href: "#reserva",
    imageSrc: "/media/about-lab-dynamic.webp",
    imageAlt: "Próximo caso Zentrelab",
  },
];

const HOW_IT_WORKS_STEPS = [
  { code: "01", title: "Atrae", hint: "Google, Instagram, TikTok o campañas" },
  { code: "02", title: "Convence", hint: "Estándar profesional para facilitar decisión" },
  { code: "03", title: "Convierte", hint: "Pagos online, agenda y pre-filtro WhatsApp" },
  { code: "04", title: "Controla", hint: "Pedidos, avisos y prospectos en tu panel" },
] as const;

const DIFFERENTIATOR_BLOCKS = [
  {
    code: "01",
    label: "Sin arriendo",
    headline: "Pago único",
    detail: "Sin mensualidades ni comisiones extra por venta.",
  },
  {
    code: "02",
    label: "100% tuya",
    headline: "A tu nombre",
    detail: "Dominio, cuentas, cobros y activos quedan contigo.",
  },
  {
    code: "03",
    label: "Velocidad móvil",
    headline: "Abre al instante",
    detail: "Pensada para no perder visitas desde redes y anuncios.",
  },
  {
    code: "04",
    label: "Cobro libre",
    headline: "Tu pasarela",
    detail: "Mercado Pago o Webpay directo, sin intermediarios.",
  },
] as const;

export function HubV2Client() {
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId | null>(null);
  const [qualifierSummary, setQualifierSummary] = useState("");
  const [calModalOpen, setCalModalOpen] = useState(false);
  const [activeReelStep, setActiveReelStep] = useState<0 | 1 | 2 | 3>(0);
  const [seekStepRequest, setSeekStepRequest] = useState<ReelSeekRequest | null>(null);
  const stepBarRefs = useRef<Array<HTMLSpanElement | null>>([null, null, null, null]);
  const [selectedStyleId, setSelectedStyleId] = useState<string>(VAULT_STYLES[0].id);

  const handleReelFrame = useCallback((info: ReelFrameInfo) => {
    for (let i = 0; i < 4; i++) {
      const el = stepBarRefs.current[i];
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
  const [hoveredStyleId, setHoveredStyleId] = useState<string | null>(null);
  const [activeVertical, setActiveVertical] = useState<"marcas-dtc" | "servicios-industriales">(
    "marcas-dtc"
  );
  const calUrl = getConfiguredCalUrl();

  const displayedStyleId = hoveredStyleId ?? selectedStyleId;
  const activeStyle =
    VAULT_STYLES.find((style) => style.id === displayedStyleId) ?? VAULT_STYLES[0];
  const [bgHex, surfaceHex, accentHex, inkHex] = activeStyle.swatches;
  const previewText = getContrastInk(bgHex);
  const darkPreview = previewText === "#F4F2ED";
  const previewMuted = darkPreview ? "rgba(244, 242, 237, 0.72)" : "rgba(17, 19, 21, 0.68)";
  const previewBorder = darkPreview ? "rgba(244, 242, 237, 0.16)" : "rgba(17, 19, 21, 0.14)";
  const surfaceText = getContrastInk(surfaceHex);
  const surfaceBorder =
    surfaceText === "#F4F2ED" ? "rgba(244, 242, 237, 0.24)" : "rgba(17, 19, 21, 0.18)";
  const accentText = getContrastInk(accentHex);
  const activeMotionClass =
    activeStyle.motionKind === "glitch" ? "style-anim-glitch" : "style-anim-morph";

  const openPlan = (planId: PlanId, summary = "") => {
    setDrawerPlanId(planId);
    setQualifierSummary(summary);
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315]">
      <ScrollProgress wrapperClassName="z-[70]" className="bg-[#D94E1F]" />

      {/* 1. HERO */}
      <AdaptiveHeroBlend
        videoMp4="/media/hero-main.mp4"
        secondaryVideoMp4="/media/about-lab-nodes.mp4"
        poster="/media/hero-main-poster.webp"
        eyebrow="ESTUDIO WEB · 100% REMOTO"
        titlePrefix="Páginas web hechas para "
        titleAccent="vender."
        subtitle="Una web rápida que vende por ti: catálogo, pagos online, seguimiento de prospectos y reuniones en un solo lugar. Inversión única, activos 100% tuyos."
        primaryCtaLabel="Ver planes Fundador"
        primaryCtaHref="#planes"
        secondaryCtaLabel="Explorar proyectos reales"
        secondaryCtaHref="#casos"
        microText="Dominio y cuentas a tu nombre · Alcance definido · 2 rondas de ajustes"
      />

      <main className="relative z-20 bg-[#F4F2ED] text-[#111315]">
        {/* 2. ASÍ FUNCIONA ZENTRELAB (subido y simplificado) */}
        <section
          id="como-funciona"
          aria-label="Así funciona Zentrelab"
          className="scroll-mt-[73px] border-b border-[#DCD8CE] bg-[#F4F2ED] py-8 sm:py-6 lg:flex lg:min-h-[calc(100svh-73px)] lg:flex-col lg:justify-center lg:py-3"
        >
          <span id="reel" className="scroll-mt-[73px]" />
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                  DE LA VISITA A LA VENTA
                </span>
                <h2 className="mt-0.5 font-bricolage text-xl font-bold leading-tight tracking-tight sm:text-2xl lg:text-[26px]">
                  Tu web no solo muestra tu negocio. Lo pone en movimiento.
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#111315]/60 sm:text-[11px]">
                  4 pasos conectados · Todo en un lugar
                </span>
                <a
                  href="#planes"
                  className="inline-flex min-h-[34px] items-center rounded-full border border-[#111315] px-3.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED] sm:text-[11px]"
                >
                  Ver qué plan incluye esto →
                </a>
              </div>
            </div>

            <ScrollUnfold className="mt-2.5 sm:mt-3 lg:mt-2">
              <MediaSlot
                id="about-lab-dynamic"
                preferSoundOn
                onReelStepChange={setActiveReelStep}
                onReelFrame={handleReelFrame}
                seekStepRequest={seekStepRequest}
                className="border-[#111315]"
              />
            </ScrollUnfold>

            <div
              data-w-sistema-bar="true"
              data-active-step={HOW_IT_WORKS_STEPS[activeReelStep].code}
              role="tablist"
              aria-label="Etapas del sistema Zentrelab"
              className="mt-2.5 grid grid-cols-2 divide-y divide-white/10 border border-[#111315] bg-[#111315] text-[#F4F2ED] md:grid-cols-4 md:divide-x md:divide-y-0 lg:mt-2"
            >
              {HOW_IT_WORKS_STEPS.map((step, idx) => {
                const isActive = idx === activeReelStep;
                return (
                  <button
                    key={step.code}
                    type="button"
                    role="tab"
                    data-w-step={step.code}
                    aria-selected={isActive}
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => {
                      const s = idx as 0 | 1 | 2 | 3;
                      setActiveReelStep(s);
                      setSeekStepRequest((prev) => ({ step: s, seq: (prev?.seq ?? 0) + 1 }));
                    }}
                    className={`relative flex items-start gap-2.5 px-4 py-3 text-left transition-colors hover:bg-white/[0.06] md:px-5 md:py-3.5 lg:py-2.5 ${
                      isActive ? "bg-[#D94E1F]/15" : "bg-transparent"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-white/10"
                    >
                      <span
                        ref={(el) => {
                          stepBarRefs.current[idx] = el;
                        }}
                        style={{
                          transform: idx < activeReelStep ? "scaleX(1)" : "scaleX(0)",
                          opacity: idx < activeReelStep ? 0.4 : idx === activeReelStep ? 1 : 0,
                        }}
                        className="block h-full w-full origin-left bg-[#D94E1F] will-change-transform motion-reduce:hidden"
                      />
                    </span>
                    <span
                      className={`shrink-0 font-mono text-xs font-semibold leading-5 ${
                        isActive ? "text-[#FF8A5C]" : "text-[#D94E1F]"
                      }`}
                    >
                      {step.code} —
                    </span>
                    <div className="min-w-0 leading-snug">
                      <p className="font-bricolage text-sm font-bold leading-tight text-white">
                        {step.title}
                      </p>
                      <p
                        className={`mt-0.5 font-mono text-[11px] leading-tight ${
                          isActive ? "text-white/90" : "text-white/60"
                        }`}
                      >
                        {step.hint}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-center font-mono text-xs font-medium text-[#111315]/75">
              Una web. Tu operación conectada. Tu negocio bajo control.
            </p>
          </div>
        </section>

        {/* 3. CASOS REALES (subido antes de Planes) */}
        <section
          id="casos"
          className="scroll-mt-[72px] border-b border-[#DCD8CE] py-[clamp(64px,8vw,108px)]"
        >
          <span id="demos" className="scroll-mt-[72px]" />
          <div className="mx-auto max-w-[1380px] px-[clamp(20px,3.5vw,56px)]">
            <FeaturedWorkList
              eyebrow="CASOS REALES"
              title="Mira cómo se ve tu próxima web."
              hint="Proyectos funcionando hoy para marcas que venden directo y empresas de servicios."
              items={FEATURED_WORKS}
            />

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="flex flex-col justify-between gap-4 border border-[#CFC9BC] bg-white/75 p-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                    CASO 01 — FWP-24B
                  </p>
                  <h3 className="mt-1 font-bricolage text-2xl font-bold text-[#111315]">
                    E-commerce · Venta directa
                  </h3>
                </div>
                <a
                  href={SITE_CONFIG.demoUrls.fwp24b}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-fit items-center rounded-full bg-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#D94E1F]"
                >
                  Explorar tienda en vivo →
                </a>
              </article>

              <article className="flex flex-col justify-between gap-4 border border-[#CFC9BC] bg-white/75 p-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#D94E1F]">
                    CASO 02 — FORJAX
                  </p>
                  <h3 className="mt-1 font-bricolage text-2xl font-bold text-[#111315]">
                    Sitio corporativo · Servicios industriales
                  </h3>
                </div>
                <Link
                  href="/servicios-industriales"
                  className="inline-flex min-h-[44px] w-fit items-center rounded-full border-[1.5px] border-[#111315] px-5 font-mono text-xs uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
                >
                  Explorar proyecto →
                </Link>
              </article>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="font-bricolage text-lg font-semibold text-[#111315]/85">
                Tu negocio puede ser el próximo proyecto en producción.
              </p>
              <CopyToClipboard
                value={SITE_CONFIG.publicContactEmail}
                label="Copiar correo"
                className="rounded-full border border-[#111315] px-4 font-mono text-xs uppercase tracking-wider hover:bg-[#111315] hover:text-[#F4F2ED]"
              />
            </div>
          </div>
        </section>

        {/* 4. PLANES FUNDADOR (bajado ligeramente tras Casos reales) */}
        <section
          id="planes"
          className="scroll-mt-[72px] border-b border-[#DCD8CE] bg-[#F4F2ED] py-[clamp(64px,8vw,112px)]"
        >
          <div className="mx-auto max-w-[1380px] px-[clamp(20px,3.5vw,56px)]">
            <div className="mb-[clamp(24px,3.2vw,36px)]">
              <p className="mb-2.5 font-mono text-xs font-medium uppercase tracking-[0.09em] text-[#D94E1F]">
                SOLUCIONES CON ALCANCE DEFINIDO
              </p>
              <h2 className="font-bricolage text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                Elige la solución que necesita tu negocio.
              </h2>
            </div>

            <FounderCountdown variant="banner" className="mb-5" />

            <CategoryHoverListing
              plans={PLANS}
              previewMap={PLAN_PREVIEWS}
              onSelectPlan={(planId) => openPlan(planId)}
            />

            <div className="mt-6 grid gap-2.5 border border-[#DCD8CE] bg-[#EAE6DC]/55 p-4 text-xs text-[#111315]/80 sm:grid-cols-2 lg:grid-cols-4">
              {SCOPE_AGREEMENT_POINTS.map((point) => (
                <p key={point} className="flex items-start gap-2 font-mono leading-snug">
                  <span aria-hidden="true" className="font-bold text-[#D94E1F]">
                    ✓
                  </span>
                  <span>{point}</span>
                </p>
              ))}
            </div>

            <p className="mt-3 text-center font-mono text-[11px] leading-relaxed text-[#111315]/65">
              Plazos corren al recibir tu material · Pasarela, dominio y servicios externos van directo a tu nombre.
            </p>
          </div>
        </section>

        {/* 5. ESTILOS Y PERSONALIZACIÓN */}
        <section
          id="estilos"
          className="scroll-mt-[72px] border-b border-[#DCD8CE] bg-[#EAE6DC]/40 py-[clamp(64px,8vw,112px)]"
        >
          <div className="mx-auto max-w-[1380px] px-[clamp(20px,3.5vw,56px)]">
            <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.09em] text-[#D94E1F]">
                  DISEÑO CON IDENTIDAD PROPIA
                </p>
                <h2 className="mt-2 font-bricolage text-[clamp(2rem,4.4vw,3.4rem)] font-semibold leading-[1.03] tracking-[-0.03em]">
                  Diseño a la medida de tu marca.
                </h2>
              </div>
              <p className="max-w-[38ch] text-sm leading-relaxed text-[#4f5258] lg:col-span-5 lg:ml-auto lg:text-right">
                Cada paleta incluye su propia tipografía y tono visual. Pasa el mouse o toca una
                dirección para verla cobrar vida.
              </p>
            </div>

            {/* A) Selector interactivo de 6 paletas + tipografía propia (Efecto 3 híbrido) */}
            <div
              className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              onMouseLeave={() => setHoveredStyleId(null)}
            >
              {VAULT_STYLES.map((style) => {
                const isSelected = style.id === selectedStyleId;
                const isPreviewed = style.id === activeStyle.id;
                const animClass =
                  style.motionKind === "glitch" ? "style-anim-glitch" : "style-anim-morph";
                return (
                  <button
                    key={style.id}
                    type="button"
                    aria-pressed={isSelected}
                    data-style-card={style.id}
                    onMouseEnter={() => setHoveredStyleId(style.id)}
                    onFocus={() => setHoveredStyleId(style.id)}
                    onBlur={() => setHoveredStyleId(null)}
                    onClick={() => setSelectedStyleId(style.id)}
                    className={`flex items-center justify-between gap-4 border px-4 py-3.5 text-left transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none ${
                      isSelected
                        ? "border-[#111315] bg-[#111315] text-[#F4F2ED]"
                        : isPreviewed
                        ? "border-[#111315] bg-white text-[#111315]"
                        : "border-[#CFC9BC] bg-[#F4F2ED] text-[#111315] hover:border-[#111315]"
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        key={`${style.id}-${isPreviewed ? "on" : "off"}`}
                        style={
                          isPreviewed
                            ? { fontFamily: `${style.fontVar}, sans-serif` }
                            : undefined
                        }
                        className={`text-lg font-bold leading-tight ${
                          isPreviewed ? animClass : "font-bricolage"
                        }`}
                      >
                        {style.name}
                      </p>
                      <p
                        className={`mt-0.5 text-xs ${
                          isSelected ? "text-white/75" : "text-[#111315]/70"
                        }`}
                      >
                        {style.idealFor}
                      </p>
                      <p
                        className={`mt-1 truncate font-mono text-[10px] ${
                          isSelected ? "text-[#FF8A5C]" : "text-[#D94E1F]/90"
                        }`}
                      >
                        {style.fontLabel}
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      {style.swatches.map((hex) => (
                        <span
                          key={hex}
                          className={`h-5 w-5 border ${
                            isSelected ? "border-white/30" : "border-black/15"
                          }`}
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              data-style-preview
              style={{
                backgroundColor: bgHex,
                color: previewText,
                borderColor: previewBorder,
              }}
              className="mt-5 grid grid-cols-1 items-center gap-5 overflow-hidden border p-5 transition-colors duration-300 motion-reduce:transition-none sm:px-7 lg:min-h-[122px] lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8"
            >
              <div className="min-w-0">
                <p
                  className="truncate font-mono text-[10px] uppercase tracking-wider"
                  style={{ color: previewMuted }}
                >
                  Vista previa · {activeStyle.name} · Tipografía: {activeStyle.fontLabel}
                </p>
                <p
                  key={activeStyle.id}
                  style={{ fontFamily: `${activeStyle.fontVar}, sans-serif` }}
                  className={`mt-1.5 text-[clamp(1.3rem,2.05vw,1.75rem)] font-bold leading-[1.15] ${activeMotionClass}`}
                >
                  Tu negocio con identidad propia, lista para vender.
                </p>
                <p className="mt-1 text-xs" style={{ color: previewMuted }}>
                  {activeStyle.idealFor} · Paleta {activeStyle.swatches.join(" · ")}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3 lg:flex-nowrap lg:justify-end">
                <span
                  key={`${activeStyle.id}-surface`}
                  data-style-btn="surface"
                  style={{
                    backgroundColor: surfaceHex,
                    color: surfaceText,
                    borderColor: surfaceBorder,
                    fontFamily: `${activeStyle.fontVar}, sans-serif`,
                  }}
                  className={`inline-flex min-h-[38px] items-center whitespace-nowrap border px-3 text-xs font-semibold uppercase tracking-wider ${activeMotionClass}`}
                >
                  Superficie
                </span>
                <span
                  key={`${activeStyle.id}-accent`}
                  data-style-btn="accent"
                  style={{
                    backgroundColor: accentHex,
                    color: accentText,
                    fontFamily: `${activeStyle.fontVar}, sans-serif`,
                  }}
                  className={`inline-flex min-h-[38px] items-center whitespace-nowrap rounded-full px-4 text-xs font-semibold ${activeMotionClass}`}
                >
                  Botón principal →
                </span>
                <span
                  style={{ backgroundColor: inkHex }}
                  className="h-6 w-6 shrink-0 rounded-full border border-black/15"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Mini-juego interactivo: crea tu propia marca (10 tipografías + colores) */}
            <BrandPlayground
              variant="desktop"
              onApplyStyle={(planId, summary) => openPlan(planId, summary)}
            />

            {/* B) Conmutador de ejemplos dinámicos por rubro */}
            <div className="mt-12 border-t border-[#DCD8CE] pt-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs uppercase tracking-wider text-[#111315]/70">
                  Ejemplos en movimiento por rubro
                </p>
                <div
                  role="tablist"
                  aria-label="Rubro de ejemplo"
                  className="inline-flex items-center gap-1 rounded-full border border-[#111315]/20 bg-[#F4F2ED] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeVertical === "marcas-dtc"}
                    onClick={() => setActiveVertical("marcas-dtc")}
                    className={`min-h-[38px] whitespace-nowrap rounded-full px-4 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                      activeVertical === "marcas-dtc"
                        ? "bg-[#111315] text-[#F4F2ED]"
                        : "text-[#111315]/70 hover:text-[#111315]"
                    }`}
                  >
                    Tiendas online
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeVertical === "servicios-industriales"}
                    onClick={() => setActiveVertical("servicios-industriales")}
                    className={`min-h-[38px] whitespace-nowrap rounded-full px-4 font-mono text-xs font-medium uppercase tracking-wider transition-colors ${
                      activeVertical === "servicios-industriales"
                        ? "bg-[#111315] text-[#F4F2ED]"
                        : "text-[#111315]/70 hover:text-[#111315]"
                    }`}
                  >
                    Empresas y servicios
                  </button>
                </div>
              </div>

              <ShowcaseSpokeV2
                slug={activeVertical}
                embedded
                onSelectPlan={(planId, summary) => openPlan(planId, summary)}
              />
            </div>
          </div>
        </section>

        {/* 6. DIFERENCIADORES Y AHORRO (NO usar overflow-hidden para preservar sticky de AboutLabSection) */}
        <div id="diferenciadores" className="scroll-mt-[72px]">
          <AboutLabSection eyebrow="UNA INVERSIÓN, NO OTRO ARRIENDO" variant="timeline" />

          <section
            id="calculadora"
            className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#F4F2ED] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <RevealOnScroll>
                <div className="mb-8">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                    UNA INVERSIÓN, NO OTRO ARRIENDO
                  </span>
                  <h2 className="mt-2 font-bricolage text-4xl font-bold tracking-tight sm:text-5xl">
                    Deja de pagar por mantener una web alquilada.
                  </h2>
                </div>

                <div
                  data-diff-grid
                  className="group/diff mb-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {DIFFERENTIATOR_BLOCKS.map((item, idx) => (
                    <article
                      key={item.code}
                      style={{ ["--stg-delay" as string]: `${idx * 70}ms` }}
                      className="group/card relative flex flex-col overflow-hidden border border-[#CFC9BC] bg-white p-5 transition-[transform,opacity,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.5,0,0,1)] hover:-translate-y-1 hover:border-[#111315] hover:bg-[#111315] hover:text-[#F4F2ED] group-hover/diff:opacity-55 hover:!opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#D94E1F] transition-transform duration-300 ease-out group-hover/card:scale-x-100 motion-reduce:transition-none"
                      />
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#D94E1F] transition-colors group-hover/card:text-[#FF8A5C]">
                          {item.code} · {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-[#D94E1F] opacity-0 transition-opacity duration-200 group-hover/card:opacity-100"
                        >
                          ↗
                        </span>
                      </div>
                      <h3 className="mt-3 font-bricolage text-2xl font-bold leading-tight tracking-tight text-[#111315] transition-colors group-hover/card:text-white">
                        {item.headline}
                      </h3>
                      <p className="mt-2 text-sm leading-snug text-[#111315]/70 transition-colors group-hover/card:text-white/80">
                        {item.detail}
                      </p>
                    </article>
                  ))}
                </div>

                <article className="group/auto mb-10 flex flex-col justify-between gap-5 border border-[#111315] border-l-[3px] border-l-[#D94E1F] bg-[#111315] p-5 text-[#F4F2ED] transition-colors duration-300 hover:border-[#D94E1F] sm:p-6 md:flex-row md:items-center">
                  <div className="min-w-0 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#FF8A5C]">
                        <span
                          className="relative flex h-2 w-2 shrink-0 items-center justify-center"
                          aria-hidden="true"
                        >
                          <span className="brand-pulse-ring absolute inset-0 rounded-full bg-[#D94E1F]" />
                          <span className="relative h-2 w-2 rounded-full bg-[#D94E1F]" />
                        </span>
                        05 · Automatización comercial
                      </span>
                      <span className="rounded-full bg-[#D94E1F] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                        Desde Embudo Pro
                      </span>
                    </div>
                    <h3 className="mt-2 font-bricolage text-xl font-bold tracking-tight text-white sm:text-2xl">
                      Tu embudo responde, filtra y agenda solo.
                    </h3>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      {["Agenda 15 min", "Bot WhatsApp / IG", "Mini-CRM conectado"].map((tag) => (
                        <span
                          key={tag}
                          className="border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[10.5px] text-white/85"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="font-mono text-[10.5px] text-white/55">
                        · Exclusivo Embudo Pro y Gran Escala
                      </span>
                    </div>
                  </div>
                  <a
                    href="#planes"
                    className="inline-flex min-h-[44px] w-fit shrink-0 items-center rounded-full bg-[#D94E1F] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-[#B83E16] motion-reduce:transform-none"
                  >
                    Ver Embudo Pro →
                  </a>
                </article>

                <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCD8CE] pt-8">
                  <h3 className="font-bricolage text-2xl font-bold tracking-tight sm:text-3xl">
                    ¿Cuánto te cuesta mantener tu web durante dos años?
                  </h3>
                  <a
                    href="#comparador-inversion"
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#111315] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
                  >
                    Comparar mi inversión →
                  </a>
                </div>

                <div id="comparador-inversion" className="scroll-mt-24">
                  <ShopifySavingsCalc theme="mineral" />
                </div>
                <SavingsCarousel className="mt-10" />
              </RevealOnScroll>
            </div>
          </section>
        </div>

        {/* 7. RECOMENDADOR Y PREGUNTAS FRECUENTES */}
        <section
          id="calificador"
          className="scroll-mt-20 border-b border-[#DCD8CE] bg-[#EAE6DC]/55 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <RevealOnScroll>
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                    RECOMENDADOR Y DUDAS
                  </span>
                  <h2 className="mt-2 font-bricolage text-4xl font-bold tracking-tight sm:text-5xl">
                    ¿Qué plan necesita realmente tu negocio?
                  </h2>
                </div>
                <a
                  href="#qualifier-box"
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[#111315] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#D94E1F]"
                >
                  Encontrar mi plan →
                </a>
              </div>
              <div id="qualifier-box" className="scroll-mt-24">
                <QualifierFlow
                  theme="mineral"
                  onSelectPlan={(planId, summary) => openPlan(planId, summary)}
                />
              </div>
            </RevealOnScroll>

            <div id="faqs" className="scroll-mt-20 mt-16 border-t border-[#CFC9BC] pt-12">
              <RevealOnScroll>
                <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
                  Preguntas frecuentes
                </span>
                <h3 className="mt-2 font-bricolage text-3xl font-bold tracking-tight sm:text-4xl">
                  Respuestas claras antes de partir.
                </h3>
              </RevealOnScroll>
              <div className="mt-6 divide-y divide-[#CFC9BC] border-y border-[#CFC9BC]">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group py-5">
                    <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left font-bricolage text-xl font-bold">
                      <span>{faq.question}</span>
                      <span className="shrink-0 font-mono text-xl text-[#D94E1F] transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 pr-8 text-base leading-relaxed text-[#111315]/75">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. RESERVA (Cierre comercial) */}
        <section
          id="reserva"
          className="scroll-mt-[72px] bg-[#111315] py-[clamp(72px,9vw,124px)] text-[#F4F2ED]"
        >
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.09em] text-[#FF8A5C]">
              <span
                className="relative flex h-2 w-2 shrink-0 items-center justify-center"
                aria-hidden="true"
              >
                <span className="brand-pulse-ring absolute inset-0 rounded-full bg-[#D94E1F]" />
                <span className="relative h-2 w-2 rounded-full bg-[#D94E1F]" />
              </span>
              TU NEGOCIO PUEDE DAR EL SIGUIENTE PASO
            </span>
            <h2 className="mt-5 font-bricolage text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1.01] tracking-[-0.03em]">
              Construyamos una web que trabaje para tu negocio.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Agenda una evaluación de 15 minutos o cuéntanos qué vendes y cómo operas.
              Definiremos el plan adecuado y un alcance claro antes de comenzar.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => openPlan("pro", "Cierre 08 / Reserva")}
                className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#D94E1F] px-7 text-[14px] font-semibold text-[#F4F2ED] transition-[transform,background-color] duration-200 hover:-translate-y-px hover:bg-[#B83E16] motion-reduce:transform-none motion-reduce:transition-none"
              >
                Quiero mi web →
              </button>
              <button
                type="button"
                onClick={() => {
                  if (calUrl) {
                    setCalModalOpen(true);
                  } else {
                    openPlan("pro", "Solicitud evaluación de 15 min");
                  }
                }}
                className="inline-flex min-h-[50px] items-center justify-center rounded-full border-[1.5px] border-white/40 px-6 text-[14px] font-semibold text-[#F4F2ED] transition-colors hover:border-white hover:bg-white/10"
              >
                Agendar evaluación de 15 min →
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/wa?src=prefiltro&plan=Evaluaci%C3%B3n+15+min"
                prefetch={false}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-5 font-mono text-xs uppercase tracking-wider text-white/85 transition-colors hover:border-[#D94E1F] hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp directo ↗</span>
              </Link>
              <CopyToClipboard
                value={SITE_CONFIG.publicContactEmail}
                label="Copiar correo"
                className="rounded-full border border-white/20 px-5 font-mono text-xs uppercase tracking-wider text-white/80 hover:border-white hover:text-white"
              />
            </div>

            <div className="mt-6 flex flex-col items-center gap-2">
              <SocialIconBar variant="dark" waPlan="Cierre Reserva" />
            </div>

            <p className="mt-6 font-mono text-[11px] text-white/55">
              Reserva tu proyecto con el 50% en Base y Pro. El saldo se paga cuando apruebas la
              entrega.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />

      <CalBookingModal
        open={calModalOpen}
        calUrl={calUrl}
        onClose={() => setCalModalOpen(false)}
        onFallbackContact={() => openPlan("pro", "Solicitud evaluación de 15 min")}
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
