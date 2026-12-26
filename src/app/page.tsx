import type { Metadata } from "next";
import { HubClient } from "@/components/HubClient";
import { buildHubJsonLd, safeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Zentrelab · Laboratorio de ingeniería web y conversión directa",
    description:
      "Zen + Central: sitios rápidos Next.js con pasarela Mercado Pago embebida, correos automáticos y panel /admin propio.",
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
