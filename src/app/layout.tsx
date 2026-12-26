import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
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

export const metadata: Metadata = {
  title: {
    default: "Z-MEDIA · Estudio web de conversión directa en Chile",
    template: "%s · Z-MEDIA",
  },
  description:
    "Sitios web rápidos con pasarela Mercado Pago embebida, correos automáticos y panel propio para pymes y negocios en Chile. Hosting inicial $0/mes.",
  openGraph: {
    title: "Z-MEDIA · Estudio web de conversión directa en Chile",
    description:
      "Embudos Next.js de carga rápida, checkout embebido Mercado Pago Modo B y panel /admin propio sin mensualidades de plataforma.",
    locale: "es_CL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bricolage.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-[#F4F2ED] font-jakarta text-[#111315] antialiased selection:bg-[#111315] selection:text-[#F4F2ED]">
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
