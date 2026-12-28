import type { Metadata } from "next";
import { HubResponsiveShell } from "@/components/HubResponsiveShell";
import { buildHubJsonLd, safeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Zentrelab · Páginas web listas para vender en Chile",
    description:
      "Tranquilidad para operar y todo conectado para vender: la pasarela de pagos que elijas, avisos automáticos y panel propio.",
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
      <HubResponsiveShell />
    </>
  );
}
