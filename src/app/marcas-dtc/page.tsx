import type { Metadata } from "next";
import { SpokeClient } from "@/components/SpokeClient";

export const metadata: Metadata = {
  title: "Marcas DTC (1–15 SKUs)",
  description:
    "Sitios de conversión directa para marcas de productos físicos en Chile con Mercado Pago embebido y hosting inicial $0/mes.",
};

export default function MarcasDtcPage() {
  return <SpokeClient slug="marcas-dtc" />;
}
