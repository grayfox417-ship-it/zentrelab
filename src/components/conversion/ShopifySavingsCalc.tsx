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

const SHORT_COMPETITOR_ROWS = [
  { id: "jumpseller-shopify", label: "Shopify / Jumpseller", hint: "Arriendo mensual" },
  { id: "wordpress-agencia", label: "WordPress + agencia", hint: "Diseño + mantención" },
  { id: "plataformas-usd", label: "Plataformas en dólares", hint: "Embudos y cobro mensual" },
] as const;

export function ShopifySavingsCalc({ theme }: ShopifySavingsCalcProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<"base" | "pro">("pro");
  const [horizon, setHorizon] = useState<"1y" | "2y">("2y");

  const orderedPlans = [...ZENTRELAB_COMPARE_PLANS].sort((a, b) =>
    a.id === "pro" ? -1 : b.id === "pro" ? 1 : 0
  );
  const selectedPlan =
    orderedPlans.find((p) => p.id === selectedPlanId) ?? orderedPlans[0];

  const isTwoYears = horizon === "2y";
  const competitors = SHORT_COMPETITOR_ROWS.map((row) => {
    const src = SAVINGS_COMPETITORS.find((c) => c.id === row.id);
    const total = src
      ? isTwoYears
        ? src.year1Clp + src.year2ExtraClp
        : src.year1Clp
      : 0;
    return { ...row, total };
  }).filter((r) => r.total > 0);

  const maxCost = Math.max(
    selectedPlan.oneTimeClp,
    ...competitors.map((c) => c.total),
    1
  );
  const maxSaving = Math.max(
    0,
    Math.max(...competitors.map((c) => c.total)) - selectedPlan.oneTimeClp
  );
  const zentrelabBarPct = Math.max(
    12,
    Math.round((selectedPlan.oneTimeClp / maxCost) * 100)
  );

  const accentBg =
    theme === "obsidiana"
      ? "bg-[#C6F432] text-[#090B0E]"
      : theme === "boutique"
      ? "bg-[#C58B3B] text-[#111315]"
      : "bg-[#D94E1F] text-white";
  const accentText =
    theme === "obsidiana"
      ? "text-[#C6F432]"
      : theme === "boutique"
      ? "text-[#E5B869]"
      : "text-[#FF8A5C]";
  const accentBar =
    theme === "obsidiana"
      ? "bg-[#C6F432]"
      : theme === "boutique"
      ? "bg-[#C58B3B]"
      : "bg-[#D94E1F]";

  return (
    <div className="rounded-2xl border border-[#111315] bg-[#111315] p-6 text-[#F4F2ED] sm:p-8">
      {/* Cabecera compacta: Plan (Embudo Pro primero) + Horizonte */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Plan a comparar"
          className="inline-flex w-fit items-center gap-1 rounded-full bg-white/10 p-1"
        >
          {orderedPlans.map((plan) => {
            const active = plan.id === selectedPlan.id;
            return (
              <button
                key={plan.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-calc-plan={plan.id}
                onClick={() => setSelectedPlanId(plan.id)}
                className={`min-h-[40px] whitespace-nowrap rounded-full px-4 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? accentBg
                    : "text-white/75 hover:text-white"
                }`}
              >
                {plan.name}
              </button>
            );
          })}
        </div>

        <div
          role="tablist"
          aria-label="Horizonte de comparación"
          className="inline-flex w-fit items-center gap-1 rounded-full bg-white/10 p-1"
        >
          {(
            [
              { id: "2y", label: "En 2 años" },
              { id: "1y", label: "En 1 año" },
            ] as const
          ).map((opt) => {
            const active = horizon === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setHorizon(opt.id)}
                className={`min-h-[40px] whitespace-nowrap rounded-full px-4 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[#F4F2ED] text-[#111315]"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cifra protagonista */}
      <div className="mt-7 border-b border-white/15 pb-6">
        <p className="font-bricolage text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
          Ahorras hasta <span className={accentText}>{formatClp(maxSaving)}</span> en{" "}
          {isTwoYears ? "2 años" : "1 año"}.
        </p>
        <p className="mt-2 text-sm text-white/75 sm:text-base">
          Con <strong className="text-white">{selectedPlan.name}</strong> pagas una sola vez (
          <strong className="font-mono text-white">
            {formatClp(selectedPlan.oneTimeClp)}
          </strong>
          ), sin arriendos de plataforma.
        </p>
      </div>

      {/* 4 barras limpias */}
      <div className="mt-6 space-y-4">
        <div>
          <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-bricolage text-base font-bold text-white sm:text-lg">
              Zentrelab · {selectedPlan.name}{" "}
              <span className="ml-1 font-mono text-[11px] font-normal uppercase tracking-wider text-white/60">
                Pago único
              </span>
            </span>
            <strong className={`font-mono text-lg font-bold sm:text-xl ${accentText}`}>
              {formatClp(selectedPlan.oneTimeClp)}
            </strong>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-white/15">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-editorial ${accentBar}`}
              style={{ width: `${zentrelabBarPct}%` }}
            />
          </div>
        </div>

        {competitors.map((comp) => {
          const pct = Math.max(12, Math.round((comp.total / maxCost) * 100));
          return (
            <div key={comp.id}>
              <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-white/85 sm:text-base">
                  {comp.label}{" "}
                  <span className="ml-1 font-mono text-[11px] text-white/50">
                    {comp.hint}
                  </span>
                </span>
                <span className="font-mono text-sm font-semibold text-white/85 sm:text-base">
                  {formatClp(comp.total)}
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-white/35 transition-all duration-500 ease-editorial"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Nota al pie de 1 línea */}
      <p className="mt-6 border-t border-white/15 pt-4 font-mono text-[11px] leading-relaxed text-white/55">
        Valores referenciales en CLP. Dominio, pasarela e infraestructura externa corren directo a tu nombre.
      </p>
    </div>
  );
}
