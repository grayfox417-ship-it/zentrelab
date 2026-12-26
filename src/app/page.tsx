import Link from "next/link";
import { SITE_CONFIG } from "@/config/oferta";
import { Phase0Switcher } from "@/components/Phase0Switcher";

const DIRECTIONS = [
  {
    href: "/propuesta-1",
    index: "01",
    name: "Editorial Mineral & Acero",
    refs: "constructiondesourdy.com · locomotive.ca",
    fonts: "Bricolage Grotesque + Plus Jakarta Sans + JetBrains Mono",
    swatches: ["#F4F2ED", "#111315", "#D94E1F", "#DCD8CE"],
    summary:
      "Grilla arquitectónica limpia, contraste alto, numeración técnica y aire mineral. Transmite ingeniería seria para B2B y DTC directo.",
    badge: "B2B + DTC equilibrado",
  },
  {
    href: "/propuesta-2",
    index: "02",
    name: "Obsidiana & Voltaje DTC",
    refs: "drinklmnt.com · replo.app · 21st.dev",
    fonts: "Archivo + Inter + JetBrains Mono",
    swatches: ["#090B0E", "#12161C", "#C6F432", "#38BDF8"],
    summary:
      "Estética oscura de alto impacto orientada a performance, métricas claras y conversión directa sin WebGL pesado.",
    badge: "Alto impacto conversión",
  },
  {
    href: "/propuesta-3",
    index: "03",
    name: "Boutique Editorial & Tinta",
    refs: "minifundi.coffee · onepagelove · lapa.ninja",
    fonts: "Fraunces + DM Sans + JetBrains Mono",
    swatches: ["#FAF8F4", "#122620", "#C58B3B", "#E6E1D6"],
    summary:
      "Dossier sereno en marfil y verde pino profundo con serif editorial. Ideal para posicionar tickets medios/altos con calma visual.",
    badge: "Ticket medio / alto",
  },
] as const;

export default function Phase0IndexPage() {
  return (
    <div className="min-h-screen bg-[#111315] px-5 py-12 pb-24 font-jakarta text-[#F4F2ED] sm:px-8 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="border-b border-white/15 pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-[#C6F432]">
              {SITE_CONFIG.brand} · Fase 0
            </span>
            <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-white/75">
              Transiciones GPU &lt; 15 KB · enableAdPixels: false
            </span>
          </div>
          <h1 className="mt-5 font-bricolage text-3xl font-bold tracking-tight sm:text-5xl">
            Selector de Dirección Artística
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            Las 3 propuestas comparten los valores cerrados de <code>DAY0-BRIEF-ZMEDIA.md</code> ($350.000 / $550.000 / $1.250.000 CLP + $45.000/mes), calculadora vs. Shopify, calificador rápido Axis $0/mes, drawer <code>&lt;dialog&gt;</code> con acuerdo de alcance cerrado y vitrina piloto (<code>fwp-24b</code> + FORJAX).
          </p>
        </header>

        <section className="mt-10 grid gap-6 lg:grid-cols-3">
          {DIRECTIONS.map((dir) => (
            <Link
              key={dir.href}
              href={dir.href}
              className="group flex flex-col rounded-2xl border border-white/15 bg-[#171A1F] p-6 transition-transform duration-300 ease-editorial hover:-translate-y-1 hover:border-white/40"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-white/60">
                <span>Propuesta {dir.index}</span>
                <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] text-white/80">
                  {dir.badge}
                </span>
              </div>

              <h2 className="mt-4 font-bricolage text-2xl font-bold text-white">
                {dir.name}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/70">
                {dir.summary}
              </p>

              <div className="mt-5 flex items-center gap-2">
                {dir.swatches.map((hex) => (
                  <span
                    key={hex}
                    title={hex}
                    className="h-8 flex-1 rounded-md border border-white/20"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>

              <dl className="mt-5 space-y-1.5 border-t border-white/10 pt-4 font-mono text-[11px] text-white/60">
                <div>
                  <dt className="inline text-white/45">Refs: </dt>
                  <dd className="inline">{dir.refs}</dd>
                </div>
                <div>
                  <dt className="inline text-white/45">Fonts: </dt>
                  <dd className="inline">{dir.fonts}</dd>
                </div>
              </dl>

              <span className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-white px-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#111315] transition-colors group-hover:bg-[#C6F432]">
                Abrir {dir.href} →
              </span>
            </Link>
          ))}
        </section>
      </div>

      <Phase0Switcher />
    </div>
  );
}
