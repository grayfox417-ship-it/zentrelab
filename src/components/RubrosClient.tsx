"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import type { PlanId } from "@/config/oferta";
import { V2SubpageHeader } from "@/components/V2SubpageHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ShowcaseSpokeV2 } from "@/components/ShowcaseSpokeV2";
import { ScrollProgress } from "@/components/transitions/ScrollProgress";

const EmbeddedCheckoutDrawer = dynamic(
  () =>
    import("@/components/checkout/EmbeddedCheckoutDrawer").then(
      (mod) => mod.EmbeddedCheckoutDrawer
    ),
  { ssr: false }
);

export function RubrosClient() {
  const [activeVertical, setActiveVertical] = useState<
    "marcas-dtc" | "servicios-industriales"
  >("marcas-dtc");
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId | null>(null);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [qualifierSummary, setQualifierSummary] = useState("");

  const openPlan = (planId: PlanId, summary = "") => {
    setDrawerMounted(true);
    setDrawerPlanId(planId);
    setQualifierSummary(summary);
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315]">
      <ScrollProgress className="bg-[#D94E1F]" />
      <V2SubpageHeader activeRoute="rubros" ctaHref="/#planes" ctaLabel="Ver planes" />

      <main className="py-[clamp(36px,5vw,64px)]">
        <div className="mx-auto max-w-[1380px] px-[clamp(20px,3.5vw,56px)]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCD8CE] pb-5">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                prefetch={true}
                className="inline-flex min-h-[36px] items-center rounded-full border border-[#CFC9BC] bg-white px-3.5 font-mono text-[11px] uppercase tracking-wider text-[#111315]/80 transition-colors hover:border-[#111315] hover:text-[#111315]"
              >
                ← Volver al inicio
              </Link>
              <span className="font-mono text-xs uppercase tracking-wider text-[#111315]/70">
                Ejemplos en movimiento por rubro
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Rubro de ejemplo"
              className="inline-flex items-center gap-1 rounded-full border border-[#111315]/20 bg-[#EAE6DC]/70 p-1"
            >
              <button
                type="button"
                role="tab"
                data-rubro-tab="marcas-dtc"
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
                data-rubro-tab="servicios-industriales"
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
            headingAs="h1"
            onSelectPlan={(planId, summary) => openPlan(planId, summary)}
          />
        </div>
      </main>

      <SiteFooter />

      {drawerMounted ? (
        <EmbeddedCheckoutDrawer
          open={Boolean(drawerPlanId)}
          planId={drawerPlanId}
          qualifierSummary={qualifierSummary}
          onClose={() => setDrawerPlanId(null)}
        />
      ) : null}
    </div>
  );
}
