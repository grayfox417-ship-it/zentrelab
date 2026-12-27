import type { Metadata } from "next";
import { SpokeClient } from "@/components/SpokeClient";
import { buildSpokeJsonLd, safeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Marcas DTC (1–15 SKUs)",
  description:
    "Sitios de conversión directa para marcas de productos físicos en Chile con la pasarela de pagos que elijas, sin arriendos mensuales de plataforma.",
  alternates: {
    canonical: "/marcas-dtc",
  },
  openGraph: {
    title: "Marcas DTC (1–15 SKUs) · Zentrelab",
    description:
      "Deja de pagar mensualidades USD para vender 1–15 productos físicos. Pago online con tu pasarela elegida y panel propio.",
    url: "/marcas-dtc",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function MarcasDtcPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildSpokeJsonLd("marcas-dtc")) }}
      />
      <SpokeClient slug="marcas-dtc" />
    </>
  );
}
