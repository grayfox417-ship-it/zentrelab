"use client";

import { useState } from "react";
import { getContrastInk, type PlanId } from "@/config/oferta";

export interface PlaygroundFont {
  id: string;
  name: string;
  vibe: string;
  fontVar: string;
  motionKind: "glitch" | "morph";
  desktopSize: string;
  mobileSize: string;
}

export const PLAYGROUND_FONTS: readonly PlaygroundFont[] = [
  {
    id: "bricolage",
    name: "Bricolage",
    vibe: "Arquitectónica",
    fontVar: "var(--font-bricolage)",
    motionKind: "morph",
    desktopSize: "text-[clamp(1.7rem,2.6vw,2.35rem)] leading-[1.08]",
    mobileSize: "text-[22px] leading-[1.12]",
  },
  {
    id: "orbitron",
    name: "Orbitron",
    vibe: "Sci-Fi · Cyber",
    fontVar: "var(--font-orbitron)",
    motionKind: "glitch",
    desktopSize: "text-[clamp(1.35rem,2.1vw,1.9rem)] leading-[1.15]",
    mobileSize: "text-[18px] leading-[1.2]",
  },
  {
    id: "unifraktur",
    name: "Blackletter",
    vibe: "Gótica · Rebelde",
    fontVar: "var(--font-unifraktur)",
    motionKind: "morph",
    desktopSize: "text-[clamp(1.9rem,3vw,2.65rem)] leading-[1.08]",
    mobileSize: "text-[25px] leading-[1.12]",
  },
  {
    id: "press-start",
    name: "8-Bit",
    vibe: "Pixel · Arcade",
    fontVar: "var(--font-press-start)",
    motionKind: "glitch",
    desktopSize: "text-[clamp(1rem,1.5vw,1.35rem)] leading-[1.4]",
    mobileSize: "text-[13px] leading-[1.45]",
  },
  {
    id: "marker",
    name: "Plumón",
    vibe: "Urbana · Street",
    fontVar: "var(--font-marker)",
    motionKind: "glitch",
    desktopSize: "text-[clamp(1.65rem,2.5vw,2.25rem)] leading-[1.12]",
    mobileSize: "text-[21px] leading-[1.16]",
  },
  {
    id: "anton",
    name: "Anton",
    vibe: "Poster Brutal",
    fontVar: "var(--font-anton)",
    motionKind: "glitch",
    desktopSize: "text-[clamp(1.85rem,2.9vw,2.6rem)] uppercase tracking-wide leading-[1.04]",
    mobileSize: "text-[24px] uppercase tracking-wide leading-[1.08]",
  },
  {
    id: "pacifico",
    name: "Pacifico",
    vibe: "Script Retro",
    fontVar: "var(--font-pacifico)",
    motionKind: "morph",
    desktopSize: "text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.2]",
    mobileSize: "text-[23px] leading-[1.24]",
  },
  {
    id: "syne",
    name: "Syne",
    vibe: "Avant-Garde",
    fontVar: "var(--font-syne)",
    motionKind: "glitch",
    desktopSize: "text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.08]",
    mobileSize: "text-[21px] leading-[1.12]",
  },
  {
    id: "cormorant",
    name: "Cormorant",
    vibe: "Editorial Lujo",
    fontVar: "var(--font-cormorant)",
    motionKind: "morph",
    desktopSize: "text-[clamp(1.95rem,3vw,2.7rem)] leading-[1.04]",
    mobileSize: "text-[25px] leading-[1.08]",
  },
  {
    id: "playfair",
    name: "Playfair",
    vibe: "Alta Estética",
    fontVar: "var(--font-playfair)",
    motionKind: "morph",
    desktopSize: "text-[clamp(1.75rem,2.7vw,2.4rem)] leading-[1.08]",
    mobileSize: "text-[22px] leading-[1.12]",
  },
] as const;

export const PLAYGROUND_BG_COLORS = [
  { name: "Grafito", hex: "#0B0D10" },
  { name: "Mineral", hex: "#F4F2ED" },
  { name: "Cyber Violeta", hex: "#190B2E" },
  { name: "Bosque", hex: "#0E241C" },
  { name: "Rosa Pastel", hex: "#FDF2F5" },
  { name: "Vainilla", hex: "#FFF9DB" },
  { name: "Azul Noche", hex: "#0F172A" },
  { name: "Terracota", hex: "#2A120A" },
] as const;

export const PLAYGROUND_ACCENT_COLORS = [
  { name: "Naranja Lab", hex: "#D94E1F" },
  { name: "Lima Neón", hex: "#C6FF00" },
  { name: "Fucsia Pop", hex: "#FF2E88" },
  { name: "Cian Eléctrico", hex: "#38BDF8" },
  { name: "Oro Ámbar", hex: "#F59E0B" },
  { name: "Violeta Neón", hex: "#A855F7" },
  { name: "Esmeralda", hex: "#10B981" },
  { name: "Tinta", hex: "#111315" },
] as const;

interface BrandPlaygroundProps {
  variant: "desktop" | "mobile";
  onApplyStyle?: (planId: PlanId, summary: string) => void;
}

export function BrandPlayground({ variant, onApplyStyle }: BrandPlaygroundProps) {
  const [brandName, setBrandName] = useState("");
  const [fontIdx, setFontIdx] = useState(1); // Start on Orbitron so it feels bold immediately
  const [bgHex, setBgHex] = useState<string>(PLAYGROUND_BG_COLORS[0].hex);
  const [accentHex, setAccentHex] = useState<string>(PLAYGROUND_ACCENT_COLORS[1].hex);
  const [pulseKey, setPulseKey] = useState(0);

  const activeFont = PLAYGROUND_FONTS[fontIdx] ?? PLAYGROUND_FONTS[0];
  const displayBrand = brandName.trim() || "Tu Marca";
  const fgInk = getContrastInk(bgHex);
  const isDarkBg = fgInk === "#F4F2ED";
  const mutedInk = isDarkBg ? "rgba(244,242,237,0.72)" : "rgba(17,19,21,0.68)";
  const cardBorder = isDarkBg ? "rgba(244,242,237,0.18)" : "rgba(17,19,21,0.16)";
  const surfaceBg = isDarkBg ? "rgba(255,255,255,0.07)" : "rgba(17,19,21,0.05)";
  const accentInk = getContrastInk(accentHex);
  const animClass =
    activeFont.motionKind === "glitch" ? "style-anim-glitch" : "style-anim-morph";

  const nextFont = () => {
    setFontIdx((prev) => (prev + 1) % PLAYGROUND_FONTS.length);
    setPulseKey((k) => k + 1);
  };

  const nextColorCombo = () => {
    const curBgIdx = PLAYGROUND_BG_COLORS.findIndex(
      (c) => c.hex.toLowerCase() === bgHex.toLowerCase()
    );
    const curAccIdx = PLAYGROUND_ACCENT_COLORS.findIndex(
      (c) => c.hex.toLowerCase() === accentHex.toLowerCase()
    );
    const nextBg = PLAYGROUND_BG_COLORS[(curBgIdx + 1) % PLAYGROUND_BG_COLORS.length].hex;
    const nextAcc =
      PLAYGROUND_ACCENT_COLORS[(curAccIdx + 1) % PLAYGROUND_ACCENT_COLORS.length].hex;
    setBgHex(nextBg);
    setAccentHex(nextAcc);
    setPulseKey((k) => k + 1);
  };

  const randomize = () => {
    const f = Math.floor(Math.random() * PLAYGROUND_FONTS.length);
    const b = PLAYGROUND_BG_COLORS[Math.floor(Math.random() * PLAYGROUND_BG_COLORS.length)].hex;
    let a =
      PLAYGROUND_ACCENT_COLORS[Math.floor(Math.random() * PLAYGROUND_ACCENT_COLORS.length)].hex;
    if (a.toLowerCase() === b.toLowerCase()) {
      a = PLAYGROUND_ACCENT_COLORS[0].hex;
    }
    setFontIdx(f === fontIdx ? (f + 1) % PLAYGROUND_FONTS.length : f);
    setBgHex(b);
    setAccentHex(a);
    setPulseKey((k) => k + 1);
  };

  const buildSummary = () =>
    `Estilo creado: "${displayBrand}" · Fuente ${activeFont.name} (${activeFont.vibe}) · Fondo ${bgHex} · Acento ${accentHex}`;

  if (variant === "mobile") {
    return (
      <div
        data-brand-playground="mobile"
        data-pg-font={activeFont.id}
        data-pg-bg={bgHex}
        data-pg-accent={accentHex}
        className="mt-4 overflow-hidden rounded-2xl border border-[#111315] bg-white"
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#DCD8CE] bg-[#EAE6DC]/70 px-4 py-3">
          <div>
            <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#D94E1F]">
              Mini-juego · 10 tipografías
            </p>
            <h3 className="font-bricolage text-base font-bold leading-tight text-[#111315]">
              Arma tu estilo tocando
            </h3>
          </div>
          <button
            type="button"
            data-pg-random
            onClick={randomize}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-full bg-[#111315] px-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F4F2ED] active:bg-[#D94E1F]"
          >
            <span aria-hidden="true">↻</span>
            <span>Azar</span>
          </button>
        </div>

        {/* Preview interactivo táctil (toca el bloque para rotar tipografía) */}
        <div
          role="button"
          tabIndex={0}
          onClick={nextFont}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              nextFont();
            }
          }}
          aria-label="Toca para cambiar a la siguiente tipografía"
          data-pg-preview
          style={{ backgroundColor: bgHex, color: fgInk }}
          className="cursor-pointer select-none px-4 py-5 transition-colors duration-200 motion-reduce:transition-none"
        >
          <div className="flex items-center justify-between gap-2 border-b pb-2.5" style={{ borderColor: cardBorder }}>
            <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: accentHex }}
                aria-hidden="true"
              />
              <span className="truncate">{displayBrand}</span>
            </span>
            <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-wider" style={{ color: mutedInk }}>
              {fontIdx + 1}/10 · Toca aquí
            </span>
          </div>

          <p
            key={`${activeFont.id}-${pulseKey}`}
            style={{ fontFamily: `${activeFont.fontVar}, sans-serif` }}
            className={`mt-3.5 break-words font-bold ${activeFont.mobileSize} ${animClass}`}
          >
            {displayBrand}
          </p>
          <p className="mt-1.5 text-xs leading-snug" style={{ color: mutedInk }}>
            {activeFont.name} ({activeFont.vibe}) · Tu web lista para vender.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span
              style={{
                backgroundColor: accentHex,
                color: accentInk,
                fontFamily: `${activeFont.fontVar}, sans-serif`,
              }}
              className="inline-flex min-h-[34px] items-center rounded-full px-3.5 text-[11px] font-bold"
            >
              Comprar ahora →
            </span>
            <span
              style={{
                backgroundColor: surfaceBg,
                borderColor: cardBorder,
                color: fgInk,
              }}
              className="inline-flex min-h-[34px] items-center rounded-full border px-3 font-mono text-[9.5px] uppercase"
            >
              {bgHex} · {accentHex}
            </span>
          </div>
        </div>

        {/* Controles rápidos táctiles */}
        <div className="space-y-3 p-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              data-pg-next-font
              onClick={nextFont}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#111315] bg-[#111315] px-3 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#F4F2ED] active:bg-[#D94E1F]"
            >
              <span>Tipografía ↻</span>
            </button>
            <button
              type="button"
              data-pg-next-color
              onClick={nextColorCombo}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#111315] bg-[#F4F2ED] px-3 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#111315] active:bg-[#EAE6DC]"
            >
              <span>Colores ↻</span>
            </button>
          </div>

          <input
            type="text"
            maxLength={24}
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            placeholder="Escribe el nombre de tu marca..."
            aria-label="Nombre de tu marca para vista previa"
            className="h-11 w-full rounded-xl border border-[#CFC9BC] bg-[#F4F2ED]/60 px-3.5 text-sm font-medium text-[#111315] placeholder:text-[#111315]/45 focus:border-[#111315] focus:bg-white focus:outline-none"
          />

          {/* 10 tipografías visibles en grilla táctil sin scrollbar */}
          <div>
            <p className="mb-1.5 font-mono text-[9.5px] uppercase tracking-wider text-[#111315]/60">
              10 tipografías ({activeFont.name} · {activeFont.vibe})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PLAYGROUND_FONTS.map((f, idx) => {
                const active = idx === fontIdx;
                return (
                  <button
                    key={f.id}
                    type="button"
                    data-pg-font-btn={f.id}
                    aria-pressed={active}
                    onClick={() => {
                      setFontIdx(idx);
                      setPulseKey((k) => k + 1);
                    }}
                    style={{ fontFamily: `${f.fontVar}, sans-serif` }}
                    className={`min-h-[36px] rounded-lg border px-2.5 transition-colors ${
                      f.id === "press-start" ? "text-[10px]" : "text-xs"
                    } ${
                      active
                        ? "border-[#D94E1F] bg-[#111315] text-[#F4F2ED]"
                        : "border-[#CFC9BC] bg-[#F4F2ED]/50 text-[#111315]"
                    }`}
                  >
                    {f.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Swatches de Fondo y Acento + selector de color libre */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-1">
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#111315]/60">
                  Fondo
                </p>
                <label className="inline-flex cursor-pointer items-center gap-1 font-mono text-[9px] uppercase text-[#D94E1F]">
                  <span>Libre</span>
                  <input
                    type="color"
                    aria-label="Elegir color de fondo personalizado"
                    value={bgHex}
                    onChange={(e) => setBgHex(e.target.value.toUpperCase())}
                    className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {PLAYGROUND_BG_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    aria-label={`Fondo ${c.name}`}
                    onClick={() => setBgHex(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`h-7 w-7 rounded-full border transition-transform ${
                      bgHex.toLowerCase() === c.hex.toLowerCase()
                        ? "scale-110 border-[#D94E1F] ring-2 ring-[#D94E1F]/40"
                        : "border-black/20"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-1">
                <p className="font-mono text-[9.5px] uppercase tracking-wider text-[#111315]/60">
                  Acento
                </p>
                <label className="inline-flex cursor-pointer items-center gap-1 font-mono text-[9px] uppercase text-[#D94E1F]">
                  <span>Libre</span>
                  <input
                    type="color"
                    aria-label="Elegir color de acento personalizado"
                    value={accentHex}
                    onChange={(e) => setAccentHex(e.target.value.toUpperCase())}
                    className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {PLAYGROUND_ACCENT_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    aria-label={`Acento ${c.name}`}
                    onClick={() => setAccentHex(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`h-7 w-7 rounded-full border transition-transform ${
                      accentHex.toLowerCase() === c.hex.toLowerCase()
                        ? "scale-110 border-[#111315] ring-2 ring-[#111315]/30"
                        : "border-black/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {onApplyStyle ? (
            <button
              type="button"
              onClick={() => onApplyStyle("pro", buildSummary())}
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#D94E1F] px-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-white active:bg-[#B83E16]"
            >
              Quiero mi web con este estilo →
            </button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div
      data-brand-playground="desktop"
      data-pg-font={activeFont.id}
      data-pg-bg={bgHex}
      data-pg-accent={accentHex}
      className="mt-8 border border-[#111315] bg-white"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCD8CE] bg-[#EAE6DC]/65 px-6 py-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D94E1F]">
            LABORATORIO INTERACTIVO · 10 TIPOGRAFÍAS + COLORES EN VIVO
          </p>
          <h3 className="mt-0.5 font-bricolage text-xl font-bold tracking-tight text-[#111315] sm:text-2xl">
            Prueba tu propia marca en 10 segundos.
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-pg-next-font
            onClick={nextFont}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#111315] bg-white px-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111315] transition-colors hover:bg-[#111315] hover:text-[#F4F2ED]"
          >
            <span>Siguiente fuente ↻</span>
          </button>
          <button
            type="button"
            data-pg-random
            onClick={randomize}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#111315] px-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F4F2ED] transition-colors hover:bg-[#D94E1F]"
          >
            <span aria-hidden="true">✦</span>
            <span>Sorpréndeme</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 p-6 lg:grid-cols-12">
        {/* Columna izquierda: controles */}
        <div className="space-y-5 lg:col-span-6">
          <div>
            <label
              htmlFor="pg-brand-input"
              className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111315]/75"
            >
              1. Nombre de tu marca
            </label>
            <input
              id="pg-brand-input"
              type="text"
              maxLength={28}
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="Ej. Kuro Coffee, Fuerza Sur, Studio Aura..."
              className="h-11 w-full border border-[#CFC9BC] bg-[#F4F2ED]/50 px-3.5 text-sm font-medium text-[#111315] placeholder:text-[#111315]/45 focus:border-[#111315] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111315]/75">
                2. Elige tipografía ({fontIdx + 1}/10)
              </span>
              <span className="font-mono text-[11px] text-[#D94E1F]">
                {activeFont.name} · {activeFont.vibe}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {PLAYGROUND_FONTS.map((f, idx) => {
                const active = idx === fontIdx;
                return (
                  <button
                    key={f.id}
                    type="button"
                    data-pg-font-btn={f.id}
                    aria-pressed={active}
                    onClick={() => {
                      setFontIdx(idx);
                      setPulseKey((k) => k + 1);
                    }}
                    className={`flex min-h-[48px] flex-col items-start justify-center border px-2.5 py-1.5 text-left transition-colors ${
                      active
                        ? "border-[#111315] border-t-2 border-t-[#D94E1F] bg-[#111315] text-[#F4F2ED]"
                        : "border-[#CFC9BC] bg-[#F4F2ED]/45 text-[#111315] hover:border-[#111315] hover:bg-white"
                    }`}
                  >
                    <span
                      style={{ fontFamily: `${f.fontVar}, sans-serif` }}
                      className={`w-full truncate font-bold leading-tight ${
                        f.id === "press-start" ? "text-[10px]" : "text-[13px]"
                      }`}
                    >
                      {f.name}
                    </span>
                    <span
                      className={`mt-0.5 w-full truncate font-mono text-[9px] uppercase tracking-wider ${
                        active ? "text-[#FF8A5C]" : "text-[#111315]/55"
                      }`}
                    >
                      {f.vibe}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111315]/75">
                  3. Color de fondo
                </span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] uppercase text-[#111315]/70 hover:text-[#D94E1F]">
                  <span>{bgHex}</span>
                  <input
                    type="color"
                    aria-label="Elegir color de fondo personalizado"
                    value={bgHex}
                    onChange={(e) => setBgHex(e.target.value.toUpperCase())}
                    className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {PLAYGROUND_BG_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    title={c.name}
                    aria-label={`Fondo ${c.name}`}
                    onClick={() => setBgHex(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`h-8 w-8 rounded-full border transition-transform hover:scale-105 ${
                      bgHex.toLowerCase() === c.hex.toLowerCase()
                        ? "scale-110 border-[#D94E1F] ring-2 ring-[#D94E1F]/40"
                        : "border-black/20"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#111315]/75">
                  4. Color acento / CTA
                </span>
                <label className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10px] uppercase text-[#111315]/70 hover:text-[#D94E1F]">
                  <span>{accentHex}</span>
                  <input
                    type="color"
                    aria-label="Elegir color de acento personalizado"
                    value={accentHex}
                    onChange={(e) => setAccentHex(e.target.value.toUpperCase())}
                    className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                {PLAYGROUND_ACCENT_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    title={c.name}
                    aria-label={`Acento ${c.name}`}
                    onClick={() => setAccentHex(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    className={`h-8 w-8 rounded-full border transition-transform hover:scale-105 ${
                      accentHex.toLowerCase() === c.hex.toLowerCase()
                        ? "scale-110 border-[#111315] ring-2 ring-[#111315]/30"
                        : "border-black/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Columna derecha: preview mini-web en vivo (clic rota tipografía) */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div
            role="button"
            tabIndex={0}
            onClick={nextFont}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                nextFont();
              }
            }}
            aria-label="Haz clic para probar la siguiente tipografía"
            data-pg-preview
            style={{ backgroundColor: bgHex, color: fgInk, borderColor: cardBorder }}
            className="flex min-h-[290px] cursor-pointer select-none flex-col justify-between overflow-hidden border p-6 transition-colors duration-200 motion-reduce:transition-none"
          >
            <div
              className="flex items-center justify-between gap-3 border-b pb-3"
              style={{ borderColor: cardBorder }}
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: accentHex }}
                  aria-hidden="true"
                />
                <span
                  style={{ fontFamily: `${activeFont.fontVar}, sans-serif` }}
                  className="truncate text-sm font-bold"
                >
                  {displayBrand}
                </span>
              </div>
              <span
                className="shrink-0 font-mono text-[10px] uppercase tracking-wider"
                style={{ color: mutedInk }}
              >
                Clic aquí para rotar fuente ↻
              </span>
            </div>

            <div className="my-5">
              <span
                className="inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
                style={{ borderColor: cardBorder, backgroundColor: surfaceBg, color: mutedInk }}
              >
                {activeFont.name} · {activeFont.vibe}
              </span>
              <p
                key={`${activeFont.id}-${pulseKey}`}
                style={{ fontFamily: `${activeFont.fontVar}, sans-serif` }}
                className={`mt-3 break-words font-bold ${activeFont.desktopSize} ${animClass}`}
              >
                {displayBrand}
              </p>
              <p className="mt-2 max-w-[44ch] text-sm leading-relaxed" style={{ color: mutedInk }}>
                Tu catálogo, pagos integrados y clientes ordenados bajo tu propia identidad visual.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <span
                style={{
                  backgroundColor: accentHex,
                  color: accentInk,
                  fontFamily: `${activeFont.fontVar}, sans-serif`,
                }}
                className="inline-flex min-h-[40px] items-center rounded-full px-5 text-xs font-bold"
              >
                Comprar en {displayBrand} →
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: mutedInk }}>
                {bgHex} · {accentHex}
              </span>
            </div>
          </div>

          {onApplyStyle ? (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-[#111315]/65">
                ¿Te gustó esta combinación? La guardamos directo en tu solicitud.
              </p>
              <button
                type="button"
                onClick={() => onApplyStyle("pro", buildSummary())}
                className="inline-flex min-h-[42px] items-center rounded-full bg-[#D94E1F] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B83E16]"
              >
                Quiero mi web con este estilo →
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
