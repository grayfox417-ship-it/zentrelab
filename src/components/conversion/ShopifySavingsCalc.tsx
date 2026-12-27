"use client";

import { useState } from "react";
import {
  SAVINGS_COMPETITORS,
  ZENTRELAB_COMPARE_PLANS,
  formatClp,
} from "@/config/oferta";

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
    rowSurface: string;
    border: string;
    accentText: string;
    muted: string;
  }
> = {
  mineral: {
    wrapper: "bg-[#EAE6DC] border border-[#D4CFC3] text-[#111315]",
    tabActive: "bg-[#111315] text-[#F4F2ED] border-[#111315]",
    tabIdle: "bg-[#F4F2ED] text-[#111315] border-[#CFC9BC] hover:border-[#111315]",
    rowSurface: "bg-[#F4F2ED] border border-[#CFC9BC] text-[#111315]",
    border: "border-[#D4CFC3]",
    accentText: "text-[#D94E1F]",
    muted: "text-[#111315]/70",
  },
  obsidiana: {
    wrapper: "bg-[#12161C] border border-[#242C38] text-[#F5F7FA]",
    tabActive: "bg-[#C6F432] text-[#090B0E] border-[#C6F432]",
    tabIdle: "bg-[#181E26] text-[#F5F7FA] border-[#2A3342] hover:border-[#C6F432]/60",
    rowSurface: "bg-[#0D1015] border border-[#242C38] text-[#F5F7FA]",
    border: "border-[#242C38]",
    accentText: "text-[#C6F432]",
    muted: "text-[#F5F7FA]/70",
  },
  boutique: {
    wrapper: "bg-[#F3EFE6] border border-[#E0D9CA] text-[#141D1A]",
    tabActive: "bg-[#122620] text-[#FAF8F4] border-[#122620]",
    tabIdle: "bg-[#FAF8F4] text-[#141D1A] border-[#D8D0C0] hover:border-[#122620]",
    rowSurface: "bg-[#FAF8F4] border border-[#E0D9CA] text-[#141D1A]",
    border: "border-[#E0D9CA]",
    accentText: "text-[#1B4332]",
    muted: "text-[#141D1A]/70",
  },
};

export function ShopifySavingsCalc({ theme }: ShopifySavingsCalcProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<"base" | "pro">("base");
  const [horizon, setHorizon] = useState<"1y" | "2y">("2y");
  const styles = THEME_STYLES[theme];

  const selectedPlan =
    ZENTRELAB_COMPARE_PLANS.find((p) => p.id === selectedPlanId) ??
    ZENTRELAB_COMPARE_PLANS[0];

  const isTwoYears = horizon === "2y";
  const competitorTotals = SAVINGS_COMPETITORS.map((comp) =>
    isTwoYears ? comp.year1Clp + comp.year2ExtraClp : comp.year1Clp
  );
  const maxCost = Math.max(...competitorTotals, selectedPlan.oneTimeClp, 1);

  const minSaving = Math.min(...competitorTotals) - selectedPlan.oneTimeClp;
  const maxSaving = Math.max(...competitorTotals) - selectedPlan.oneTimeClp;
  const zentrelabBarPct = Math.max(
    10,
    Math.round((selectedPlan.oneTimeClp / maxCost) * 100)
  );

  return (
    <div className={`rounded-2xl p-5 sm:p-7 ${styles.wrapper}`}>
      {/* Controles simples: Plan + Horizonte */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex-1">
          <p className={`font-mono text-[11px] uppercase tracking-wider ${styles.muted}`}>
            ¿Qué plan de Zentrelab quieres comparar?
          </p>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {ZENTRELAB_COMPARE_PLANS.map((plan) => {
              const active = plan.id === selectedPlan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  aria-pressed={active}
                  className={`min-h-[48px] rounded-xl border px-4 py-2.5 text-left transition-colors ${
                    active ? styles.tabActive : styles.tabIdle
                  }`}
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold">{plan.name}</span>
                    <span className="font-mono text-xs font-semibold">
                      {formatClp(plan.oneTimeClp)}
                    </span>
                  </span>
                  <span className="mt-0.5 block text-xs opacity-75">{plan.shortHint}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="shrink-0">
          <p className={`font-mono text-[11px] uppercase tracking-wider ${styles.muted}`}>
            Horizonte
          </p>
          <div className="mt-2 inline-grid grid-cols-2 gap-1.5 rounded-xl border border-[#CFC9BC] bg-[#F4F2ED] p-1">
            {(
              [
                { id: "1y", label: "En 1 año" },
                { id: "2y", label: "En 2 años" },
              ] as const
            ).map((opt) => {
              const active = horizon === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setHorizon(opt.id)}
                  aria-pressed={active}
                  className={`min-h-[44px] whitespace-nowrap rounded-lg px-4 font-mono text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#D94E1F] text-white"
                      : "text-[#111315]/75 hover:bg-[#EAE6DC]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Leyenda visual */}
      <div
        className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-4 font-mono text-[11px] ${styles.border} ${styles.muted}`}
      >
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#D94E1F]" aria-hidden="true" />
          <span>Pago único Zentrelab · Sin arriendo en Año 2</span>
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#111315]/45" aria-hidden="true" />
          <span>Año 1 (otras opciones)</span>
        </span>
        {isTwoYears ? (
          <span className="inline-flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#D94E1F]/45" aria-hidden="true" />
            <span>Año 2 (arriendo extra)</span>
          </span>
        ) : null}
      </div>

      {/* Comparador unificado: 1 ganador + 4 alternativas con barras acumuladas */}
      <div className="mt-4 space-y-3">
        {/* Fila ganadora Zentrelab */}
        <article className="rounded-xl border-2 border-[#D94E1F] bg-[#111315] p-4 text-[#F4F2ED] sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bricolage text-xl font-bold text-white">
                  Zentrelab · {selectedPlan.name}
                </h3>
                <span className="whitespace-nowrap bg-[#D94E1F] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                  Pago único · 100% tuya
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-white/70">
                Al mes plataforma: <strong className="text-[#F6B094]">$0</strong> · Año 1:{" "}
                <strong className="text-white">{formatClp(selectedPlan.oneTimeClp)}</strong>
                {isTwoYears ? (
                  <>
                    {" "}
                    · Año 2 plataforma: <strong className="text-[#F6B094]">$0</strong>
                  </>
                ) : null}
              </p>
            </div>

            <div className="sm:text-right">
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                Total {isTwoYears ? "2 años" : "1 año"}
              </p>
              <p className="font-mono text-2xl font-bold text-white">
                {formatClp(selectedPlan.oneTimeClp)}
              </p>
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#D94E1F] transition-all duration-500 ease-editorial"
                style={{ width: `${zentrelabBarPct}%` }}
              />
            </div>
            <span className="shrink-0 whitespace-nowrap font-mono text-[11px] font-semibold text-[#F6B094]">
              {isTwoYears ? "Sin arriendo de plataforma en Año 2" : "Sin arriendo mensual"}
            </span>
          </div>
        </article>

        {/* 4 alternativas con barras Año 1 + Año 2 */}
        {SAVINGS_COMPETITORS.map((comp) => {
          const total = isTwoYears ? comp.year1Clp + comp.year2ExtraClp : comp.year1Clp;
          const extraVsZentrelab = total - selectedPlan.oneTimeClp;
          const y1Pct = Math.max(8, Math.round((comp.year1Clp / maxCost) * 100));
          const y2Pct = isTwoYears
            ? Math.max(4, Math.round((comp.year2ExtraClp / maxCost) * 100))
            : 0;

          return (
            <article key={comp.id} className={`rounded-xl p-4 sm:p-5 ${styles.rowSurface}`}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-bricolage text-lg font-bold leading-snug">
                      {comp.name}
                    </h4>
                    <span className="whitespace-nowrap rounded-full border border-[#D94E1F]/25 bg-[#D94E1F]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#B43B14]">
                      Pagas ~{formatClp(extraVsZentrelab)} más
                    </span>
                  </div>
                  <p className={`mt-0.5 text-xs sm:text-sm ${styles.muted}`}>
                    {comp.detail} · <span className="font-mono">{comp.monthlyLabel}</span>
                    {isTwoYears ? (
                      <>
                        {" "}
                        · Año 1 {formatClp(comp.year1Clp)} + Año 2{" "}
                        {formatClp(comp.year2ExtraClp)}
                      </>
                    ) : null}
                  </p>
                </div>

                <div className="shrink-0 sm:text-right">
                  <p className={`font-mono text-[10px] uppercase tracking-wider ${styles.muted}`}>
                    Total {isTwoYears ? "2 años" : "1 año"}
                  </p>
                  <p className="font-mono text-xl font-bold">{formatClp(total)}</p>
                </div>
              </div>

              <div className="mt-3 flex h-3 w-full overflow-hidden rounded-full bg-black/10">
                <div
                  className="h-full bg-[#111315]/45 transition-all duration-500 ease-editorial"
                  style={{ width: `${y1Pct}%` }}
                />
                {isTwoYears ? (
                  <div
                    className="h-full border-l border-[#F4F2ED] bg-[#D94E1F]/45 transition-all duration-500 ease-editorial"
                    style={{ width: `${y2Pct}%` }}
                  />
                ) : null}
              </div>
            </article>
          );
        })}
      </div>

      {/* Cierre claro en 1 frase */}
      <div
        className={`mt-5 flex flex-col gap-2 border-t pt-4 sm:flex-row sm:items-center sm:justify-between ${styles.border}`}
      >
        <p className={`font-bricolage text-2xl font-bold leading-tight sm:text-3xl ${styles.accentText}`}>
          Con {selectedPlan.name} ahorras entre {formatClp(minSaving)} y{" "}
          {formatClp(maxSaving)} en {isTwoYears ? "2 años" : "1 año"}.
        </p>
        <p className={`max-w-sm text-xs leading-relaxed ${styles.muted}`}>
          Valores referenciales en CLP. Dominio, pasarela e infraestructura externa según tráfico corren directo a nombre del cliente.
        </p>
      </div>
    </div>
  );
}
