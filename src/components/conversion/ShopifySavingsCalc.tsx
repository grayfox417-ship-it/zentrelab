"use client";

import { useState } from "react";
import {
  PLANS,
  SHOPIFY_COMPARISON_PRESETS,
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
    surface: string;
    border: string;
    accentText: string;
    barPlatform: string;
    barZentrelab: string;
    muted: string;
    badge: string;
  }
> = {
  mineral: {
    wrapper: "bg-[#EAE6DC] border border-[#D4CFC3] text-[#111315]",
    tabActive: "bg-[#111315] text-[#F4F2ED] border-[#111315]",
    tabIdle: "bg-[#F4F2ED] text-[#111315] border-[#CFC9BC] hover:border-[#111315]",
    surface: "bg-[#F4F2ED] border border-[#D4CFC3]",
    border: "border-[#D4CFC3]",
    accentText: "text-[#D94E1F]",
    barPlatform: "bg-[#111315]/25",
    barZentrelab: "bg-[#D94E1F]",
    muted: "text-[#111315]/70",
    badge: "bg-[#D94E1F]/10 text-[#B43B14] border border-[#D94E1F]/25",
  },
  obsidiana: {
    wrapper: "bg-[#12161C] border border-[#242C38] text-[#F5F7FA]",
    tabActive: "bg-[#C6F432] text-[#090B0E] border-[#C6F432]",
    tabIdle: "bg-[#181E26] text-[#F5F7FA] border-[#2A3342] hover:border-[#C6F432]/60",
    surface: "bg-[#0D1015] border border-[#242C38]",
    border: "border-[#242C38]",
    accentText: "text-[#C6F432]",
    barPlatform: "bg-[#38BDF8]/30",
    barZentrelab: "bg-[#C6F432]",
    muted: "text-[#F5F7FA]/70",
    badge: "bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30",
  },
  boutique: {
    wrapper: "bg-[#F3EFE6] border border-[#E0D9CA] text-[#141D1A]",
    tabActive: "bg-[#122620] text-[#FAF8F4] border-[#122620]",
    tabIdle: "bg-[#FAF8F4] text-[#141D1A] border-[#D8D0C0] hover:border-[#122620]",
    surface: "bg-[#FAF8F4] border border-[#E0D9CA]",
    border: "border-[#E0D9CA]",
    accentText: "text-[#1B4332]",
    barPlatform: "bg-[#C58B3B]/35",
    barZentrelab: "bg-[#1B4332]",
    muted: "text-[#141D1A]/70",
    badge: "bg-[#C58B3B]/15 text-[#7A541C] border border-[#C58B3B]/35",
  },
};

export function ShopifySavingsCalc({ theme }: ShopifySavingsCalcProps) {
  const [presetId, setPresetId] = useState(SHOPIFY_COMPARISON_PRESETS[0].id);
  const styles = THEME_STYLES[theme];

  const preset =
    SHOPIFY_COMPARISON_PRESETS.find((item) => item.id === presetId) ??
    SHOPIFY_COMPARISON_PRESETS[0];

  const zentrelabOneTime = PLANS[0].founderPriceClp; // $350.000 CLP
  const monthlySubClp = (preset.shopifyMonthlyUsd + preset.appsMonthlyUsd) * preset.fxUsdClp;
  const monthlyExtraFeeClp = (preset.monthlySalesClp * preset.extraPlatformFeePct) / 100;
  const monthlyTotalPlatform = monthlySubClp + monthlyExtraFeeClp;
  const yearlyPlatformClp = monthlyTotalPlatform * 12;
  const savingsYear1 = yearlyPlatformClp - zentrelabOneTime;
  const maxVal = Math.max(yearlyPlatformClp, zentrelabOneTime, 1);
  const platformPct = Math.max(12, Math.round((yearlyPlatformClp / maxVal) * 100));
  const zentrelabPct = Math.max(12, Math.round((zentrelabOneTime / maxVal) * 100));

  return (
    <div className={`rounded-2xl p-5 sm:p-7 ${styles.wrapper}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className={`inline-block rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${styles.badge}`}>
            Comparativa anual
          </span>
          <h3 className="mt-3 text-xl font-semibold leading-tight sm:text-2xl">
            ¿Cuánto te cuesta pagar mensualidades en dólares?
          </h3>
        </div>
        <p className={`text-xs font-mono ${styles.muted}`}>
          Valores netos · Alojamiento inicial $0/mes
        </p>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {SHOPIFY_COMPARISON_PRESETS.map((item) => {
          const active = item.id === preset.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setPresetId(item.id)}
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

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className={`rounded-xl p-4 sm:p-5 ${styles.surface}`}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm font-medium">Plataforma mensual + complementos</span>
            <span className="font-mono text-base font-semibold sm:text-lg">
              {formatClp(yearlyPlatformClp)}
            </span>
          </div>
          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-black/10">
            <div
              className={`h-full rounded-full transition-transform duration-500 ease-editorial ${styles.barPlatform}`}
              style={{ width: `${platformPct}%` }}
            />
          </div>
          <p className={`mt-2.5 text-xs ${styles.muted}`}>
            ~{formatClp(monthlyTotalPlatform)} / mes ({preset.shopifyMonthlyUsd} +{" "}
            {preset.appsMonthlyUsd} USD
            {preset.extraPlatformFeePct > 0 ? ` + ${preset.extraPlatformFeePct}% comisión` : ""})
          </p>
        </div>

        <div className={`rounded-xl p-4 sm:p-5 ${styles.surface}`}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-sm font-medium">Zentrelab Pack Base (Fundador)</span>
            <span className={`font-mono text-base font-semibold sm:text-lg ${styles.accentText}`}>
              {formatClp(zentrelabOneTime)}
            </span>
          </div>
          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-black/10">
            <div
              className={`h-full rounded-full transition-transform duration-500 ease-editorial ${styles.barZentrelab}`}
              style={{ width: `${zentrelabPct}%` }}
            />
          </div>
          <p className={`mt-2.5 text-xs ${styles.muted}`}>
            Pago único · Alojamiento inicial $0/mes (sin mantención obligatoria)
          </p>
        </div>
      </div>

      <div className={`mt-5 flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between ${styles.border}`}>
        <div>
          <p className={`text-xs uppercase tracking-wider font-mono ${styles.muted}`}>
            Diferencia estimada en el primer año
          </p>
          <p className={`mt-0.5 font-mono text-2xl font-bold sm:text-3xl ${styles.accentText}`}>
            {savingsYear1 > 0
              ? `Ahorras ~${formatClp(savingsYear1)}`
              : `Diferencia ${formatClp(Math.abs(savingsYear1))}`}
          </p>
        </div>
        <p className={`max-w-sm text-xs leading-relaxed ${styles.muted}`}>
          {preset.notes} No incluye comisiones bancarias de Mercado Pago (aplica en cualquier sitio).
        </p>
      </div>
    </div>
  );
}
