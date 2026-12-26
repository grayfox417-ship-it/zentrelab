"use client";

import { useState } from "react";
import { SAVINGS_SCENARIOS, formatClp } from "@/config/oferta";

export type ProposalTheme = "mineral" | "obsidiana" | "boutique";

interface ShopifySavingsCalcProps {
  theme: ProposalTheme;
}

const THEME_STYLES: Record<
  ProposalTheme,
  {
    wrapper: string;
    tabActive: string;
    tabIdle: string;
    cardAlt: string;
    border: string;
    accentText: string;
    barAlt: string;
    muted: string;
  }
> = {
  mineral: {
    wrapper: "bg-[#EAE6DC] border border-[#D4CFC3] text-[#111315]",
    tabActive: "bg-[#111315] text-[#F4F2ED] border-[#111315]",
    tabIdle: "bg-[#F4F2ED] text-[#111315] border-[#CFC9BC] hover:border-[#111315]",
    cardAlt: "bg-[#F4F2ED] border border-[#CFC9BC] text-[#111315]",
    border: "border-[#D4CFC3]",
    accentText: "text-[#D94E1F]",
    barAlt: "bg-[#111315]/25",
    muted: "text-[#111315]/70",
  },
  obsidiana: {
    wrapper: "bg-[#12161C] border border-[#242C38] text-[#F5F7FA]",
    tabActive: "bg-[#C6F432] text-[#090B0E] border-[#C6F432]",
    tabIdle: "bg-[#181E26] text-[#F5F7FA] border-[#2A3342] hover:border-[#C6F432]/60",
    cardAlt: "bg-[#0D1015] border border-[#242C38] text-[#F5F7FA]",
    border: "border-[#242C38]",
    accentText: "text-[#C6F432]",
    barAlt: "bg-[#38BDF8]/30",
    muted: "text-[#F5F7FA]/70",
  },
  boutique: {
    wrapper: "bg-[#F3EFE6] border border-[#E0D9CA] text-[#141D1A]",
    tabActive: "bg-[#122620] text-[#FAF8F4] border-[#122620]",
    tabIdle: "bg-[#FAF8F4] text-[#141D1A] border-[#D8D0C0] hover:border-[#122620]",
    cardAlt: "bg-[#FAF8F4] border border-[#E0D9CA] text-[#141D1A]",
    border: "border-[#E0D9CA]",
    accentText: "text-[#1B4332]",
    barAlt: "bg-[#C58B3B]/35",
    muted: "text-[#141D1A]/70",
  },
};

export function ShopifySavingsCalc({ theme }: ShopifySavingsCalcProps) {
  const [scenarioId, setScenarioId] = useState(SAVINGS_SCENARIOS[0].id);
  const styles = THEME_STYLES[theme];

  const scenario =
    SAVINGS_SCENARIOS.find((item) => item.id === scenarioId) ?? SAVINGS_SCENARIOS[0];

  const max2Yr = Math.max(
    scenario.alternatives[0].total2YrClp,
    scenario.alternatives[1].total2YrClp,
    scenario.zentrelab.total2YrClp,
    1
  );

  const zentrelabPct = Math.max(10, Math.round((scenario.zentrelab.total2YrClp / max2Yr) * 100));

  return (
    <div className={`rounded-2xl p-5 sm:p-7 ${styles.wrapper}`}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-bricolage text-2xl font-bold leading-tight sm:text-3xl">
            Arrendar todos los meses vs. tener tu web propia.
          </h3>
          <p className={`mt-1.5 text-sm sm:text-base ${styles.muted}`}>
            Elige tu tipo de negocio y compara cuánto pagas en 2 años.
          </p>
        </div>
        <p className={`shrink-0 font-mono text-xs ${styles.muted}`}>
          Año 1 + Año 2 · CLP neto
        </p>
      </div>

      {/* Selector de tipo de negocio */}
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {SAVINGS_SCENARIOS.map((item) => {
          const active = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setScenarioId(item.id)}
              aria-pressed={active}
              className={`min-h-[44px] rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                active ? styles.tabActive : styles.tabIdle
              }`}
            >
              <span className="block text-sm font-semibold leading-snug">{item.label}</span>
              <span className="mt-0.5 block text-xs opacity-75">{item.description}</span>
            </button>
          );
        })}
      </div>

      {/* Comparativa de 3 tarjetas: 2 alternativas + Zentrelab ganador */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {scenario.alternatives.map((alt) => {
          const pct = Math.max(12, Math.round((alt.total2YrClp / max2Yr) * 100));
          return (
            <article key={alt.name} className={`flex flex-col rounded-xl p-5 ${styles.cardAlt}`}>
              <p className={`font-mono text-[11px] uppercase tracking-wider ${styles.muted}`}>
                Arriendo mensual
              </p>
              <h4 className="mt-1 font-bricolage text-xl font-bold leading-snug">
                {alt.name}
              </h4>

              <dl className={`mt-4 flex-1 space-y-2.5 border-y py-4 text-sm ${styles.border}`}>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className={styles.muted}>Al mes</dt>
                  <dd className="font-mono font-semibold">{formatClp(alt.monthlyClp)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className={styles.muted}>Año 1</dt>
                  <dd className="font-mono">{formatClp(alt.year1Clp)}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <dt className={styles.muted}>Año 2</dt>
                  <dd className="font-mono">{formatClp(alt.year2Clp)}</dd>
                </div>
                <div className={`flex items-baseline justify-between gap-2 border-t pt-2.5 ${styles.border}`}>
                  <dt className="font-semibold">Total 2 años</dt>
                  <dd className="font-mono text-base font-bold">
                    {formatClp(alt.total2YrClp)}
                  </dd>
                </div>
              </dl>

              <div className="mt-4">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/10">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ease-editorial ${styles.barAlt}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className={`mt-2 text-xs ${styles.muted}`}>{alt.monthlyNote}</p>
              </div>
            </article>
          );
        })}

        {/* Tarjeta ganadora Zentrelab */}
        <article className="flex flex-col rounded-xl border-2 border-[#D94E1F] bg-[#111315] p-5 text-[#F4F2ED]">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#F6B094]">
              Web propia
            </p>
            <span className="shrink-0 whitespace-nowrap bg-[#D94E1F] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
              {scenario.zentrelab.badge}
            </span>
          </div>
          <h4 className="mt-1 font-bricolage text-xl font-bold leading-snug text-white">
            {scenario.zentrelab.planName}
          </h4>

          <dl className="mt-4 flex-1 space-y-2.5 border-y border-white/15 py-4 text-sm">
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-white/70">Al mes</dt>
              <dd className="font-mono font-bold text-[#F6B094]">$0 CLP</dd>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-white/70">Año 1</dt>
              <dd className="font-mono text-white">
                {formatClp(scenario.zentrelab.year1Clp)}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <dt className="text-white/70">Año 2</dt>
              <dd className="font-mono font-bold text-[#D94E1F]">$0 CLP</dd>
            </div>
            <div className="flex items-baseline justify-between gap-2 border-t border-white/15 pt-2.5">
              <dt className="font-semibold text-white">Total 2 años</dt>
              <dd className="font-mono text-base font-bold text-white">
                {formatClp(scenario.zentrelab.total2YrClp)}
              </dd>
            </div>
          </dl>

          <div className="mt-4">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#D94E1F] transition-all duration-500 ease-editorial"
                style={{ width: `${zentrelabPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-white/80">{scenario.zentrelab.punchline}</p>
          </div>
        </article>
      </div>

      {/* Resultado principal */}
      <div
        className={`mt-5 flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between ${styles.border}`}
      >
        <div>
          <p className={`font-mono text-[11px] uppercase tracking-wider ${styles.muted}`}>
            Ahorro estimado frente a las alternativas
          </p>
          <p className={`mt-0.5 font-bricolage text-3xl font-bold sm:text-4xl ${styles.accentText}`}>
            Ahorras hasta {formatClp(scenario.maxSavings2YrClp)} en 2 años
          </p>
        </div>
        <p className={`max-w-xs text-xs leading-relaxed ${styles.muted}`}>
          En el Año 2 tu cuota mensual es $0. Valores referenciales netos en pesos chilenos.
        </p>
      </div>
    </div>
  );
}
