import Link from "next/link";
import { LEGAL_DISCLOSURES, SITE_CONFIG } from "@/config/oferta";
import { CopyToClipboard } from "@/components/transitions/CopyToClipboard";
import { SocialIconBar, WhatsAppIcon } from "@/components/SocialIcons";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#DCD8CE] bg-[#111315] py-12 text-[#F4F2ED]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 border-b border-white/15 pb-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-bricolage text-2xl font-bold">{SITE_CONFIG.brand}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">
              {SITE_CONFIG.tagline}. {SITE_CONFIG.location}.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CopyToClipboard
                value={SITE_CONFIG.publicContactEmail}
                label="Copiar correo"
                className="border border-white/25 px-3.5 font-mono text-xs text-white hover:bg-white/10"
              />
              <Link
                href="/wa"
                prefetch={false}
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#D94E1F] bg-[#D94E1F] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#B83E16]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" accent="currentColor" />
                <span>WhatsApp directo ↗</span>
              </Link>
            </div>
            <div className="mt-5">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-white/50">
                Redes Zentrelab
              </p>
              <SocialIconBar variant="dark" waPlan="Footer Zentrelab" />
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
              Especialidades
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                <Link href="/" className="hover:text-[#D94E1F]">
                  Zentrelab (Hub)
                </Link>
              </li>
              <li>
                <Link href="/marcas-dtc" className="hover:text-[#D94E1F]">
                  Tiendas y marcas (1–15 productos)
                </Link>
              </li>
              <li>
                <Link href="/servicios-industriales" className="hover:text-[#D94E1F]">
                  Servicios para empresas
                </Link>
              </li>
              <li>
                <Link href="/#calculadora" className="hover:text-[#D94E1F]">
                  Calculadora vs. Shopify
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
              Legal y transparencia
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              <li>
                <Link href="/privacidad" className="hover:text-[#D94E1F]">
                  Política de privacidad (Ley N° 21.719)
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="hover:text-[#D94E1F]">
                  Términos y alcance cerrado
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-white/55">
              {LEGAL_DISCLOSURES.cookiesPolicy}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-1.5 font-mono text-[11px] leading-relaxed text-white/50">
          <p>{LEGAL_DISCLOSURES.netPrices} {LEGAL_DISCLOSURES.thirdPartySubscriptions}</p>
          <p>{LEGAL_DISCLOSURES.noGuaranteedReturns}</p>
        </div>
      </div>
    </footer>
  );
}
