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
    default: "Zentrelab · Laboratorio de ingeniería web y conversión directa",
    template: "%s · Zentrelab",
  },
  description:
    "Zen + Central: sistemas digitales de alto rendimiento en Chile con Mercado Pago embebido, correos automáticos y panel propio. Hosting inicial $0/mes.",
  keywords: [
    "diseño web Chile",
    "diseño web Antofagasta",
    "embudos de conversión",
    "alternativa a Shopify Chile",
    "Mercado Pago embebido",
    "landing page Next.js",
    "marcas DTC Chile",
    "sitios web servicios industriales B2B",
    "Zentrelab",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: "Zentrelab",
    title: "Zentrelab · Laboratorio de ingeniería web y conversión directa",
    description:
      "Landings ultrarrápidas Next.js, checkout Mercado Pago Modo B y tiendas híbridas con automatización comercial en Chile.",
    url: "/",
    locale: "es_CL",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zentrelab · Laboratorio de ingeniería web y conversión directa",
    description:
      "Zen + Central: calma operativa y central de ventas con Mercado Pago embebido y hosting inicial $0/mes en Chile.",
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
