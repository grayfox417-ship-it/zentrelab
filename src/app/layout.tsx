import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Syne,
  Cormorant_Garamond,
  Playfair_Display,
  Outfit,
  Newsreader,
  Orbitron,
  UnifrakturMaguntia,
  Press_Start_2P,
  Permanent_Marker,
  Anton,
  Pacifico,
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

const syne = Syne({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-syne",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-cormorant",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  preload: false,
  variable: "--font-orbitron",
});

const unifraktur = UnifrakturMaguntia({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
  variable: "--font-unifraktur",
});

const pressStart = Press_Start_2P({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
  variable: "--font-press-start",
});

const marker = Permanent_Marker({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
  variable: "--font-marker",
});

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
  variable: "--font-anton",
});

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false,
  variable: "--font-pacifico",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zentrelab · Páginas web listas para vender en Chile",
    template: "%s · Zentrelab",
  },
  description:
    "Páginas web rápidas para emprendedores y empresas en Chile, con la pasarela de pagos que elijas, correos automáticos y panel propio, sin arriendos mensuales de plataforma ni comisiones por venta.",
  keywords: [
    "diseño web Chile",
    "diseño web Antofagasta",
    "embudos de conversión",
    "alternativa a Shopify Chile",
    "pasarelas de pago integradas",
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
    title: "Zentrelab · Páginas web listas para vender en Chile",
    description:
      "Webs rápidas para vender directo con la pasarela de pagos que prefieras y tiendas amplias con respuestas automáticas en Chile.",
    url: "/",
    locale: "es_CL",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zentrelab · Páginas web listas para vender en Chile",
    description:
      "Tranquilidad diaria y todo conectado para vender con la pasarela de pagos que elijas, sin arriendos mensuales de plataforma ni comisiones por venta.",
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
      className={`${bricolage.variable} ${jakarta.variable} ${mono.variable} ${syne.variable} ${cormorant.variable} ${playfair.variable} ${outfit.variable} ${newsreader.variable} ${orbitron.variable} ${unifraktur.variable} ${pressStart.variable} ${marker.variable} ${anton.variable} ${pacifico.variable}`}
    >
      <body className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315] antialiased selection:bg-[#111315] selection:text-[#F4F2ED]">
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
