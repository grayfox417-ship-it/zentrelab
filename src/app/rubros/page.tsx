import type { Metadata } from "next";
import { RubrosClient } from "@/components/RubrosClient";

export const metadata: Metadata = {
  title: "Ejemplos por rubro · Tiendas online y Empresas",
  description:
    "Explora en movimiento cómo funciona una web Zentrelab para tiendas online de venta directa y para empresas de servicios en Chile.",
  alternates: {
    canonical: "/rubros",
  },
  openGraph: {
    title: "Ejemplos por rubro · Zentrelab",
    description:
      "Soluciones web reales por rubro: tiendas online sin arriendos mensuales y sitios corporativos con filtro de cotizaciones.",
    url: "/rubros",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function RubrosPage() {
  return <RubrosClient />;
}
