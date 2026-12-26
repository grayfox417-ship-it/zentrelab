import type { Metadata } from "next";
import { SpokeClient } from "@/components/SpokeClient";
import { buildSpokeJsonLd, safeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Servicios Industriales & B2B",
  description:
    "Carpetas corporativas interactivas para empresas industriales, minería y servicios B2B en Antofagasta y todo Chile.",
  alternates: {
    canonical: "/servicios-industriales",
  },
  openGraph: {
    title: "Servicios Industriales & B2B · Zentrelab",
    description:
      "Carpetas web rápidas con calificador pre-WhatsApp y copia rápida de licitaciones para empresas B2B en Chile.",
    url: "/servicios-industriales",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function ServiciosIndustrialesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(buildSpokeJsonLd("servicios-industriales")),
        }}
      />
      <SpokeClient slug="servicios-industriales" />
    </>
  );
}
