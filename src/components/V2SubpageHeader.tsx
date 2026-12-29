"use client";

import Link from "next/link";
import { SITE_CONFIG } from "@/config/oferta";

interface V2SubpageHeaderProps {
  activeRoute: "tiendas" | "empresas" | "rubros";
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export function V2SubpageHeader({
  activeRoute,
  ctaLabel = "Reservar cupo",
  ctaHref = "/#planes",
  onCtaClick,
}: V2SubpageHeaderProps) {
  const linkClass = (active: boolean) =>
    `relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[14px] font-medium transition-[color,background-color,opacity] duration-200 ${
      active
        ? "bg-[#D94E1F]/[0.12] text-[#B83E16] opacity-100"
        : "text-[#111315]/80 hover:text-[#111315]"
    }`;

  return (
    <header
      data-v2-subpage-header="true"
      className="sticky top-0 z-[60] flex h-[72px] items-center justify-between gap-4 border-b border-[#DCD8CE] bg-[#F4F2ED]/[0.94] px-[clamp(16px,3.5vw,56px)] text-[#111315] backdrop-blur-[10px]"
    >
      <div className="flex min-w-0 shrink-0 items-center gap-3">
        <Link
          href="/"
          prefetch={true}
          className="group relative inline-flex shrink-0 items-center gap-2 font-bricolage text-[20px] font-bold tracking-[-0.03em] text-[#111315]"
        >
          <span className="relative flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
            <span className="brand-pulse-ring absolute inset-0 rounded-full bg-[#D94E1F]" />
            <span className="relative h-2 w-2 rounded-full bg-[#D94E1F]" />
          </span>
          <span className="relative inline-block whitespace-nowrap">
            <span>{SITE_CONFIG.brand}</span>
            <span
              aria-hidden="true"
              className="brand-gleam-layer pointer-events-none absolute inset-0 select-none text-[#D94E1F]"
            >
              {SITE_CONFIG.brand}
            </span>
          </span>
        </Link>
        <span className="hidden whitespace-nowrap border-l border-[#CFC9BC] pl-3 font-mono text-[11px] uppercase tracking-wider text-[#111315]/65 sm:inline">
          Chile
        </span>
      </div>

      <nav className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3" aria-label="Navegación Zentrelab">
        <Link
          href="/"
          prefetch={true}
          className="hidden whitespace-nowrap rounded-full px-2.5 py-1.5 text-[14px] font-medium text-[#111315]/75 transition-colors hover:text-[#111315] sm:inline-flex"
        >
          ← Inicio
        </Link>

        <Link
          href="/marcas-dtc"
          prefetch={true}
          data-subnav-id="tiendas"
          aria-current={activeRoute === "tiendas" ? "page" : undefined}
          className={`hidden md:inline-flex ${linkClass(activeRoute === "tiendas")}`}
        >
          {activeRoute === "tiendas" ? (
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#D94E1F]" />
          ) : null}
          <span>Tiendas</span>
        </Link>

        <Link
          href="/servicios-industriales"
          prefetch={true}
          data-subnav-id="empresas"
          aria-current={activeRoute === "empresas" ? "page" : undefined}
          className={`hidden md:inline-flex ${linkClass(activeRoute === "empresas")}`}
        >
          {activeRoute === "empresas" ? (
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#D94E1F]" />
          ) : null}
          <span>Empresas</span>
        </Link>

        <Link
          href="/#planes"
          prefetch={true}
          className="hidden whitespace-nowrap rounded-full px-2.5 py-1.5 text-[14px] font-medium text-[#111315]/75 transition-colors hover:text-[#111315] lg:inline-flex"
        >
          Planes
        </Link>

        {onCtaClick ? (
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full bg-[#D94E1F] px-4 text-[13px] font-semibold text-[#F4F2ED] transition-opacity duration-200 hover:opacity-90"
          >
            {ctaLabel}
          </button>
        ) : (
          <Link
            href={ctaHref}
            prefetch={true}
            className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full bg-[#D94E1F] px-4 text-[13px] font-semibold text-[#F4F2ED] transition-opacity duration-200 hover:opacity-90"
          >
            {ctaLabel}
          </Link>
        )}
      </nav>
    </header>
  );
}
