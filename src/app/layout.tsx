import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { getSiteUrl } from "@/lib/seo";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Z-MEDIA · Estudio web de conversión directa en Chile",
    template: "%s · Z-MEDIA",
  },
  description:
    "Sitios web rápidos con pasarela Mercado Pago embebida, correos automáticos y panel propio para pymes y negocios en Chile. Hosting inicial $0/mes.",
  keywords: [
    "diseño web Chile",
    "diseño web Antofagasta",
    "embudos de conversión",
    "alternativa a Shopify Chile",
    "Mercado Pago embebido",
    "landing page Next.js",
    "marcas DTC Chile",
    "sitios web servicios industriales B2B",
    "Z-MEDIA",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: "Z-MEDIA",
    title: "Z-MEDIA · Estudio web de conversión directa en Chile",
    description:
      "Embudos Next.js de carga rápida, checkout embebido Mercado Pago Modo B y panel /admin propio sin mensualidades de plataforma.",
    url: "/",
    locale: "es_CL",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Z-MEDIA · Estudio web de conversión directa en Chile",
    description:
      "Sitios rápidos Next.js con Mercado Pago embebido y hosting inicial $0/mes para pymes, marcas DTC y B2B en Chile.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es-CL"
      className={`${bricolage.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315] antialiased selection:bg-[#111315] selection:text-[#F4F2ED]">
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
