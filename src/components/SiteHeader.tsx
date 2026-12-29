import Link from "next/link";
import { SITE_CONFIG } from "@/config/oferta";

interface SiteHeaderProps {
  ctaHref?: string;
  ctaLabel?: string;
}

export function SiteHeader({
  ctaHref = "/#calificador",
  ctaLabel = "Evaluar cupo",
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DCD8CE] bg-[#F4F2ED]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <div className="flex min-w-0 shrink-0 items-center gap-3">
          <Link
            href="/"
            className="group relative inline-flex shrink-0 items-center gap-2 font-bricolage text-xl font-bold tracking-tight text-[#111315]"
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

        <nav className="flex items-center gap-2 sm:gap-5 md:gap-4 lg:gap-5" aria-label="Navegación principal">
          <Link
            href="/#nosotros"
            className="hidden min-h-[44px] items-center whitespace-nowrap font-mono text-xs uppercase tracking-wider text-[#111315]/75 transition-colors hover:text-[#D94E1F] md:inline-flex"
          >
            Nosotros
          </Link>
          <Link
            href="/#planes"
            className="hidden min-h-[44px] items-center whitespace-nowrap font-mono text-xs uppercase tracking-wider text-[#111315]/75 transition-colors hover:text-[#D94E1F] md:inline-flex"
          >
            Planes
          </Link>
          <Link
            href="/rubros"
            className="hidden min-h-[44px] items-center whitespace-nowrap font-mono text-xs uppercase tracking-wider text-[#111315]/75 transition-colors hover:text-[#D94E1F] md:inline-flex"
          >
            Por rubro
          </Link>
          <Link
            href="/marcas-dtc"
            className="hidden min-h-[44px] items-center whitespace-nowrap font-mono text-xs uppercase tracking-wider text-[#111315]/75 transition-colors hover:text-[#D94E1F] md:inline-flex"
          >
            Tiendas
          </Link>
          <Link
            href="/servicios-industriales"
            className="hidden min-h-[44px] items-center whitespace-nowrap font-mono text-xs uppercase tracking-wider text-[#111315]/75 transition-colors hover:text-[#D94E1F] md:inline-flex"
          >
            Empresas
          </Link>
          <Link
            href="/#demos"
            className="hidden min-h-[44px] items-center whitespace-nowrap font-mono text-xs uppercase tracking-wider text-[#111315]/75 transition-colors hover:text-[#D94E1F] lg:inline-flex"
          >
            Demos
          </Link>
          <Link
            href={ctaHref}
            className="inline-flex min-h-[44px] items-center whitespace-nowrap border border-[#111315] bg-[#111315] px-4 font-mono text-xs font-medium uppercase tracking-wider text-[#F4F2ED] transition-colors hover:border-[#D94E1F] hover:bg-[#D94E1F]"
          >
            {ctaLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}
