import type { Metadata } from "next";
import { LEGAL_DISCLOSURES, SITE_CONFIG } from "@/config/oferta";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Tratamiento de datos personales y política de cookies bajo la Ley N° 21.719 de Chile en Zentrelab.",
  alternates: {
    canonical: "/privacidad",
  },
};

export default function PrivacidadPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F4F2ED] text-[#111315]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
        <span className="font-mono text-xs uppercase tracking-wider text-[#D94E1F]">
          Legal · Ley N° 21.719 (Chile)
        </span>
        <h1 className="mt-2 font-bricolage text-3xl font-bold sm:text-5xl">
          Política de privacidad y cookies
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#111315]/80">
          <section className="border-t border-[#CFC9BC] pt-5">
            <h2 className="font-bricolage text-xl font-bold text-[#111315]">
              1. Responsable y finalidad
            </h2>
            <p className="mt-2">
              {SITE_CONFIG.brand} ({SITE_CONFIG.location}) trata los datos ingresados voluntariamente en formularios de reserva o cotización (nombre, correo, teléfono, empresa y resumen del proyecto) únicamente para responder solicitudes comerciales, emitir reservas y enviar comprobantes transaccionales.
            </p>
          </section>
          <section className="border-t border-[#CFC9BC] pt-5">
            <h2 className="font-bricolage text-xl font-bold text-[#111315]">
              2. Cookies y analítica propia (sin terceros publicitarios)
            </h2>
            <p className="mt-2">{LEGAL_DISCLOSURES.cookiesPolicy}</p>
            <p className="mt-2">
              Si en el futuro se activan píxeles publicitarios externos (Meta Pixel, Google Ads o TikTok), se habilitará previamente un banner de consentimiento explícito compatible con Consent Mode v2.
            </p>
          </section>
          <section className="border-t border-[#CFC9BC] pt-5">
            <h2 className="font-bricolage text-xl font-bold text-[#111315]">
              3. Pasarela de pagos y correos
            </h2>
            <p className="mt-2">
              Los datos de tarjeta se procesan exclusivamente mediante los campos seguros PCI (SDK v2) de Mercado Pago; {SITE_CONFIG.brand} no almacena números de tarjeta ni códigos CVV. Los correos transaccionales se envían vía Resend API sobre HTTPS.
            </p>
          </section>
          <section className="border-t border-[#CFC9BC] pt-5">
            <h2 className="font-bricolage text-xl font-bold text-[#111315]">
              4. Derechos del titular
            </h2>
            <p className="mt-2">
              Puedes solicitar acceso, rectificación o eliminación de tus datos de contacto escribiendo a{" "}
              <strong className="font-mono">{SITE_CONFIG.publicContactEmail}</strong>.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
