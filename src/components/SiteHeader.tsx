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
        <div className="flex min-w-0 items-center gap-3">
          <Link
            href="/"
            className="font-bricolage text-xl font-bold tracking-tight text-[#111315]"
          >
            {SITE_CONFIG.brand}
          </Link>
          <span className="hidden border-l border-[#CFC9BC] pl-3 font-mono text-[11px] uppercase tracking-wider text-[#111315]/65 sm:inline">
            Antofagasta · Chile
          </span>
        </div>

        <nav className="flex items-center gap-2 sm:gap-5" aria-label="Navegación principal">
          <Link
            href="/#nosotros"
            className="hidden min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-[#111315]/75 hover:text-[#D94E1F] md:inline-flex"
          >
            Nosotros
          </Link>
          <Link
            href="/#planes"
            className="hidden min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-[#111315]/75 hover:text-[#D94E1F] md:inline-flex"
          >
            Planes
          </Link>
          <Link
            href="/marcas-dtc"
            className="hidden min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-[#111315]/75 hover:text-[#D94E1F] md:inline-flex"
          >
            DTC
          </Link>
          <Link
            href="/servicios-industriales"
            className="hidden min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-[#111315]/75 hover:text-[#D94E1F] md:inline-flex"
          >
            B2B
          </Link>
          <Link
            href="/#demos"
            className="hidden min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-[#111315]/75 hover:text-[#D94E1F] lg:inline-flex"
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
