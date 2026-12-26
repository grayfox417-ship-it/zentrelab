import type { Metadata } from "next";
import { HubClient } from "@/components/HubClient";
import { buildHubJsonLd, safeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Z-MEDIA · Estudio web de conversión directa en Chile",
    description:
      "Sitios rápidos Next.js con pasarela Mercado Pago embebida, correos automáticos y panel /admin propio ($0/mes hosting inicial).",
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildHubJsonLd()) }}
      />
      <HubClient />
    </>
  );
}
