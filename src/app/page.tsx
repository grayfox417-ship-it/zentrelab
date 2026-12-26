import type { Metadata } from "next";
import { HubClient } from "@/components/HubClient";
import { buildHubJsonLd, safeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Zentrelab · Páginas web listas para vender en Chile",
    description:
      "Tranquilidad para operar y todo conectado para vender: Mercado Pago integrado, avisos automáticos y panel propio.",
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
