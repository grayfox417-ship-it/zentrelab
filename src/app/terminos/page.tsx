import type { Metadata } from "next";
import { LEGAL_DISCLOSURES, SCOPE_AGREEMENT_POINTS, SITE_CONFIG } from "@/config/oferta";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Términos y acuerdo de alcance",
  description:
    "Condiciones comerciales, precios finales con IVA incluido, 2 rondas cerradas de revisión y propiedad de cuentas en Zentrelab.",
  alternates: {
    canonical: "/terminos",
  },
};

export default function TerminosPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F2ED] text-[#111315]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
          Condiciones comerciales
        </span>
        <h1 className="mt-2 font-bricolage text-3xl font-bold sm:text-5xl">
          Términos y acuerdo de alcance cerrado
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#111315]/80">
          <section className="border-t border-[#CFC9BC] pt-5">
            <h2 className="font-bricolage text-xl font-bold text-[#111315]">
              1. Reglas de alcance cerrado
            </h2>
            <ul className="mt-3 space-y-2">
              {SCOPE_AGREEMENT_POINTS.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span aria-hidden="true" className="font-mono text-[#D94E1F]">
                    —
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="border-t border-[#CFC9BC] pt-5">
            <h2 className="font-bricolage text-xl font-bold text-[#111315]">
              2. Precios y suscripciones externas
            </h2>
            <p className="mt-2">
              {LEGAL_DISCLOSURES.netPrices} {LEGAL_DISCLOSURES.thirdPartySubscriptions}
            </p>
            <p className="mt-2">
              La mantención opcional mensual (${SITE_CONFIG.maintenanceMonthlyClp.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} CLP/mes, IVA incluido) incluye 2 rondas más de ajustes, no es obligatoria y no restringe la administración ni el hosting del cliente.
            </p>
          </section>
          <section className="border-t border-[#CFC9BC] pt-5">
            <h2 className="font-bricolage text-xl font-bold text-[#111315]">
              3. Alcance de resultados
            </h2>
            <p className="mt-2">{LEGAL_DISCLOSURES.noGuaranteedReturns}</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
